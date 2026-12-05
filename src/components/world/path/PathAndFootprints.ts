import * as THREE from 'three';

export interface GoalFlagHandle {
  group: THREE.Group;
  setText: (text: string) => void;
  triggerPlant: () => void;
  update: (dt: number, elapsed: number) => void;
}

export interface PathWorldHandle {
  group: THREE.Group;
  curve: THREE.CatmullRomCurve3;
  totalLength: number;
  heroFlag: GoalFlagHandle;
  summitFlag: GoalFlagHandle;
  update: (
    pVis: number,
    elapsed: number,
    nightFactor: number,
    auditHighlight: number,
    dt: number
  ) => void;
  dispose: () => void;
}

function drawFlagCanvas(canvas: HTMLCanvasElement, text: string) {
  const ctx = canvas.getContext('2d')!;
  const w = canvas.width;
  const h = canvas.height;

  // Fundo azul gradiente Meta
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#0082FB');
  grad.addColorStop(0.55, '#0064E0');
  grad.addColorStop(1, '#0040DC');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Borda interna suave
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  // Rótulo superior
  ctx.fillStyle = 'rgba(255,255,255,0.78)';
  ctx.font = '700 22px "Segoe UI", system-ui, sans-serif';
  ctx.fillText('SUA META', 30, 48);

  // Quebra em até 2 linhas (máx 48 chars)
  const display = (text || 'Comece com o Muse').slice(0, 48);
  const words = display.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const word of words) {
    if ((cur + ' ' + word).trim().length <= 22) {
      cur = (cur + ' ' + word).trim();
    } else {
      if (cur) lines.push(cur);
      cur = word;
      if (lines.length === 1) break;
    }
  }
  if (cur && lines.length < 2) lines.push(cur);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 34px "Segoe UI", system-ui, sans-serif';
  lines.forEach((line, idx) => {
    ctx.fillText(line, 30, 104 + idx * 44);
  });
}

function createGoalFlag(position: THREE.Vector3, rotationY: number): GoalFlagHandle {
  const group = new THREE.Group();
  group.position.copy(position);
  group.rotation.y = rotationY;

  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.028, 1.48, 12),
    new THREE.MeshStandardMaterial({ color: '#E2E6F0', roughness: 0.35, metalness: 0.6 })
  );
  pole.position.y = 0.74;
  pole.castShadow = true;

  const finial = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 14, 14),
    new THREE.MeshStandardMaterial({ color: '#F2A93B', roughness: 0.4 })
  );
  finial.position.y = 1.5;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  drawFlagCanvas(canvas, 'Dê uma meta ao Muse');

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const clothGeo = new THREE.PlaneGeometry(0.95, 0.38, 10, 4);
  const clothMat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.55,
    side: THREE.DoubleSide,
  });
  const cloth = new THREE.Mesh(clothGeo, clothMat);
  cloth.position.set(0.49, 1.26, 0);
  cloth.castShadow = true;

  group.add(pole, finial, cloth);

  let plantBounce = 0;

  return {
    group,
    setText(text: string) {
      drawFlagCanvas(canvas, text);
      tex.needsUpdate = true;
    },
    triggerPlant() {
      plantBounce = 1;
    },
    update(dt: number, elapsed: number) {
      // Ondulação leve de bandeira ao vento
      const posAttr = clothGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const factor = (x + 0.475) / 0.95;
        const z = Math.sin(elapsed * 3.8 + x * 4.5) * 0.045 * factor;
        posAttr.setZ(i, z);
      }
      posAttr.needsUpdate = true;

      if (plantBounce > 0) {
        plantBounce = Math.max(0, plantBounce - dt * 2.4);
        const s = 1 + Math.sin(plantBounce * Math.PI * 2) * 0.18 * plantBounce;
        group.scale.set(1, s, 1);
      } else {
        group.scale.set(1, 1, 1);
      }
    },
  };
}

/**
 * Constrói a trilha diagonal em 3D (com 3 ondulações suaves que remetem ao gesto do M),
 * o sistema de pegadas instanciadas (registro de auditoria visual) e as bandeiras da meta.
 */
export function createPathAndFootprints(): PathWorldHandle {
  const group = new THREE.Group();

  // Pontos de controle formando uma longa diagonal (x cresce, z avança para frente/negativo)
  // com 3 suaves picos laterais/verticais evocando o gesto do M do Muse
  const controlPoints = [
    new THREE.Vector3(0.0, 0.0, 0.0),       // 0.00 Hero
    new THREE.Vector3(4.5, 0.18, -5.5),     // 0.10 Vida (Envelope)
    new THREE.Vector3(9.8, 0.55, -11.2),    // 0.20 Vida (Pico 1 do M)
    new THREE.Vector3(14.6, 0.25, -17.5),   // 0.30 Entrada VM
    new THREE.Vector3(19.0, 0.15, -23.5),   // 0.40 Rio de Balões
    new THREE.Vector3(24.5, 0.62, -29.5),   // 0.52 Portão (Pico 2 do M)
    new THREE.Vector3(29.8, 0.35, -35.8),   // 0.63 Cascas (Noite)
    new THREE.Vector3(34.6, 0.2, -41.5),    // 0.72 Pássaro Origami
    new THREE.Vector3(40.2, 0.65, -47.8),   // 0.82 Oficina (Pico 3 do M)
    new THREE.Vector3(45.5, 0.45, -54.0),   // 0.90 Bifurcação
    new THREE.Vector3(51.0, 1.05, -60.5),   // 1.00 Chegada (Topo)
  ];

  const curve = new THREE.CatmullRomCurve3(controlPoints, false, 'centripetal', 0.5);
  const totalLength = curve.getLength();

  // Fita do caminho em papel creme espesso (Extrude/ribbon customizada)
  const segments = 260;
  const halfWidth = 0.78;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const pt = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const side = new THREE.Vector3().crossVectors(up, tangent).normalize();

    // Irregularidade sutil estilo papel recortado à mão
    const wobble = Math.sin(i * 0.7) * 0.035;
    const left = pt.clone().addScaledVector(side, halfWidth + wobble);
    const right = pt.clone().addScaledVector(side, -(halfWidth - wobble));

    positions.push(left.x, left.y - 0.02, left.z, right.x, right.y - 0.02, right.z);
    uvs.push(0, t * 40, 1, t * 40);

    if (i < segments) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
  }

  const ribbonGeo = new THREE.BufferGeometry();
  ribbonGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  ribbonGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  ribbonGeo.setIndex(indices);
  ribbonGeo.computeVertexNormals();

  const ribbonMat = new THREE.MeshStandardMaterial({
    color: '#F6EFE3',
    roughness: 0.9,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
  ribbonMesh.receiveShadow = true;
  group.add(ribbonMesh);

  // Linha guia azul brilhante na borda do caminho (traço do logo M)
  const edgePts = curve.getPoints(220).map((pt) => pt.clone().add(new THREE.Vector3(0, 0.015, 0)));
  const edgeGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edgePts), 220, 0.022, 6, false);
  const edgeMat = new THREE.MeshStandardMaterial({
    color: '#0082FB',
    emissive: '#0064E0',
    emissiveIntensity: 0.45,
    roughness: 0.3,
  });
  const edgeLine = new THREE.Mesh(edgeGeo, edgeMat);
  group.add(edgeLine);

  // Pegadas instanciadas ao longo do caminho (Auditoria visual!)
  const footprintCount = 240;
  const fpGeo = new THREE.CircleGeometry(0.085, 14);
  fpGeo.scale(0.75, 1.22, 1);
  fpGeo.rotateX(-Math.PI / 2);

  const fpMat = new THREE.MeshStandardMaterial({
    color: '#B89F84',
    emissive: '#0082FB',
    emissiveIntensity: 0.0,
    roughness: 0.85,
    transparent: true,
    opacity: 0.65,
  });

  const footprints = new THREE.InstancedMesh(fpGeo, fpMat, footprintCount);
  footprints.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

  // Pegadas-chave de auditoria (acendem em azul néon!)
  const auditIndices = new Set([25, 42, 62, 82, 108, 126]);
  const dummy = new THREE.Object3D();
  const baseColor = new THREE.Color('#B89F84');
  const glowColor = new THREE.Color('#0082FB');
  const fpData: Array<{ t: number; pos: THREE.Vector3; yaw: number }> = [];

  for (let i = 0; i < footprintCount; i++) {
    const t = i / (footprintCount - 1);
    const pt = curve.getPointAt(t);
    const tan = curve.getTangentAt(t).normalize();
    const side = new THREE.Vector3().crossVectors(up, tan).normalize();
    const offsetSide = i % 2 === 0 ? 0.14 : -0.14;
    const pos = pt.clone().addScaledVector(side, offsetSide);
    pos.y += 0.008;
    const yaw = Math.atan2(tan.x, tan.z);
    fpData.push({ t, pos, yaw });
    footprints.setColorAt(i, baseColor);
  }
  group.add(footprints);

  // Bandeiras da meta: Hero (t=0.015) e Chegada (t=0.985)
  const heroFlagPt = curve.getPointAt(0.014).add(new THREE.Vector3(0.85, 0, -0.3));
  const heroFlag = createGoalFlag(heroFlagPt, -0.55);
  group.add(heroFlag.group);

  const summitFlagPt = curve.getPointAt(0.985).add(new THREE.Vector3(0.95, 0, -0.4));
  const summitFlag = createGoalFlag(summitFlagPt, -0.55);
  group.add(summitFlag.group);

  return {
    group,
    curve,
    totalLength,
    heroFlag,
    summitFlag,
    update(pVis, elapsed, nightFactor, auditHighlight, dt) {
      heroFlag.update(dt, elapsed);
      summitFlag.update(dt, elapsed);

      // Cor da fita adapta suavemente à noite
      ribbonMat.color.set('#F6EFE3').lerp(new THREE.Color('#2A2D3E'), nightFactor * 0.78);
      edgeMat.emissiveIntensity = 0.45 + nightFactor * 1.15 + auditHighlight * 0.9;
      fpMat.emissiveIntensity = auditHighlight * 1.2 + nightFactor * 0.25;

      // Mostra somente pegadas já percorridas pelo Muse (t <= pVis)
      for (let i = 0; i < footprintCount; i++) {
        const fp = fpData[i];
        const passed = fp.t <= pVis - 0.004;
        const isAudit = auditIndices.has(i);
        const scale = passed ? (isAudit && auditHighlight > 0.1 ? 1.55 + Math.sin(elapsed * 4 + i) * 0.15 : 1.0) : 0.0001;

        dummy.position.copy(fp.pos);
        dummy.rotation.set(0, fp.yaw, 0);
        dummy.scale.set(scale, 1, scale);
        dummy.updateMatrix();
        footprints.setMatrixAt(i, dummy.matrix);

        if (isAudit && auditHighlight > 0.1) {
          footprints.setColorAt(i, glowColor);
        } else {
          footprints.setColorAt(i, baseColor);
        }
      }
      footprints.instanceMatrix.needsUpdate = true;
      if (footprints.instanceColor) footprints.instanceColor.needsUpdate = true;
    },
    dispose() {
      ribbonGeo.dispose();
      ribbonMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      fpGeo.dispose();
      fpMat.dispose();
    },
  };
}
