import * as THREE from 'three';
import type { AppId, GateDecision, PermissionState } from '@/lib/scroll/store';

export interface DioramasUpdateParams {
  pVis: number;
  elapsed: number;
  dt: number;
  nightFactor: number;
  gateDecision: GateDecision;
  vmTakeover: boolean;
  permissions: Record<AppId, PermissionState>;
  hoveredDoor: 'door-tour' | 'door-blog' | 'door-business' | null;
  celebratingBig: boolean;
}

export interface DioramasHandle {
  group: THREE.Group;
  setGoalScreenText: (goal: string) => void;
  update: (params: DioramasUpdateParams) => void;
}

function placeAlong(
  curve: THREE.CatmullRomCurve3,
  t: number,
  sideOffset: number,
  yOffset = 0
): { pos: THREE.Vector3; yaw: number } {
  const pt = curve.getPointAt(t);
  const tan = curve.getTangentAt(t).normalize();
  const side = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), tan).normalize();
  const pos = pt.clone().addScaledVector(side, sideOffset);
  pos.y += yOffset;
  return { pos, yaw: Math.atan2(tan.x, tan.z) };
}

function drawSummitLaptopScreen(canvas: HTMLCanvasElement, goal: string) {
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Header azul
  const g = ctx.createLinearGradient(0, 0, canvas.width, 0);
  g.addColorStop(0, '#0082FB');
  g.addColorStop(1, '#0040DC');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, canvas.width, 52);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 24px "Segoe UI", sans-serif';
  ctx.fillText('Muse · Plano ativo', 22, 34);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 18px "Segoe UI", sans-serif';
  ctx.fillText('META DEFINIDA:', 22, 92);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = '700 24px "Segoe UI", sans-serif';
  ctx.fillText((goal || 'Sua primeira meta').slice(0, 32), 22, 128);

  ctx.fillStyle = '#22C55E';
  ctx.font = '700 22px "Segoe UI", sans-serif';
  ctx.fillText('✓ Passo 1 pronto · Aguardando você', 22, 190);
}

/**
 * Constrói todos os dioramas de estúdio ao longo da curva 3D (Estações 2 a 10).
 */
export function createDioramas(curve: THREE.CatmullRomCurve3): DioramasHandle {
  const group = new THREE.Group();

  // Materiais compartilhados estilo "diorama de estúdio tátil"
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.45 });
  const creamMat = new THREE.MeshStandardMaterial({ color: '#F4EAE0', roughness: 0.72 });
  const blueMat = new THREE.MeshStandardMaterial({ color: '#0064E0', roughness: 0.38 });
  const skyBlueMat = new THREE.MeshStandardMaterial({ color: '#0082FB', roughness: 0.35 });
  const orangeMat = new THREE.MeshStandardMaterial({ color: '#E2672B', roughness: 0.5 });
  const origamiMat = new THREE.MeshStandardMaterial({ color: '#F2A93B', roughness: 0.62, side: THREE.DoubleSide });
  const greenMat = new THREE.MeshStandardMaterial({ color: '#3E8E5A', roughness: 0.7 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#262834', roughness: 0.55 });
  const goldMat = new THREE.MeshStandardMaterial({ color: '#F5C451', roughness: 0.25, metalness: 0.65 });

  // =========================================================================
  // ESTAÇÃO 2 — 6 DIORAMAS GIGANTES DA VIDA (t = 0.105 .. 0.28)
  // =========================================================================
  const lifeAnimTargets: Array<{ obj: THREE.Object3D; baseY: number; phase: number }> = [];

  // 2.1 Envelope gigante (t=0.105)
  {
    const { pos, yaw } = placeAlong(curve, 0.105, -2.05, 0.55);
    const env = new THREE.Group();
    env.position.copy(pos);
    env.rotation.y = yaw + 0.45;
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 0.22), whiteMat);
    body.castShadow = true;
    const flap = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.62, 4), creamMat);
    flap.rotation.y = Math.PI / 4;
    flap.rotation.z = Math.PI;
    flap.position.set(0, 0.24, 0.12);
    // 3 cartas saindo (organizadas)
    const cardColors = ['#0082FB', '#F2A93B', '#22C55E'];
    cardColors.forEach((hex, idx) => {
      const letter = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.58, 0.04),
        new THREE.MeshStandardMaterial({ color: hex, roughness: 0.45 })
      );
      letter.position.set(-0.36 + idx * 0.36, 0.66 + idx * 0.08, -0.02);
      letter.rotation.z = (idx - 1) * 0.14;
      env.add(letter);
    });
    env.add(body, flap);
    group.add(env);
    lifeAnimTargets.push({ obj: env, baseY: pos.y, phase: 0 });
  }

  // 2.2 Avião de papel gigante (t=0.14)
  {
    const { pos, yaw } = placeAlong(curve, 0.14, 2.1, 1.15);
    const plane = new THREE.Group();
    plane.position.copy(pos);
    plane.rotation.y = yaw - 0.65;
    const wingGeo = new THREE.ConeGeometry(0.95, 1.9, 3);
    wingGeo.rotateX(Math.PI / 2);
    wingGeo.scale(1.25, 0.24, 1);
    const wing = new THREE.Mesh(wingGeo, whiteMat);
    wing.castShadow = true;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.25, 1.5), skyBlueMat);
    stripe.position.y = -0.05;
    plane.add(wing, stripe);
    group.add(plane);
    lifeAnimTargets.push({ obj: plane, baseY: pos.y, phase: 1.2 });
  }

  // 2.3 Carrinho de compras com o tênis azul (t=0.175)
  {
    const { pos, yaw } = placeAlong(curve, 0.175, -2.15, 0.42);
    const cart = new THREE.Group();
    cart.position.copy(pos);
    cart.rotation.y = yaw + 0.5;
    const basket = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.72, 0.85),
      new THREE.MeshStandardMaterial({ color: '#CBD5E1', roughness: 0.35, metalness: 0.5, wireframe: false })
    );
    basket.position.y = 0.48;
    const innerBlueSneaker = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.42, 8, 14), blueMat);
    innerBlueSneaker.rotation.z = Math.PI / 2;
    innerBlueSneaker.position.set(0, 0.96, 0);
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.12, 0.38), whiteMat);
    sole.position.set(0, 0.78, 0);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 10), skyBlueMat);
    handle.rotation.x = Math.PI / 2;
    handle.position.set(-0.68, 0.95, 0);
    for (const wx of [-0.4, 0.4]) {
      for (const wz of [-0.32, 0.32]) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 16), darkMat);
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(wx, 0.05, wz);
        cart.add(wheel);
      }
    }
    cart.add(basket, innerBlueSneaker, sole, handle);
    group.add(cart);
    lifeAnimTargets.push({ obj: cart, baseY: pos.y, phase: 2.1 });
  }

  // 2.4 Cofrinho + moedas e gráfico subindo (t=0.21)
  {
    const { pos, yaw } = placeAlong(curve, 0.21, 2.05, 0.45);
    const piggy = new THREE.Group();
    piggy.position.copy(pos);
    piggy.rotation.y = yaw - 0.55;
    const belly = new THREE.Mesh(
      new THREE.SphereGeometry(0.68, 24, 18),
      new THREE.MeshStandardMaterial({ color: '#F3B0C3', roughness: 0.52 })
    );
    belly.scale.set(1.22, 0.95, 0.92);
    belly.position.y = 0.48;
    belly.castShadow = true;
    const snout = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.2, 0.16, 16),
      new THREE.MeshStandardMaterial({ color: '#E895AD', roughness: 0.55 })
    );
    snout.rotation.z = Math.PI / 2;
    snout.position.set(0.82, 0.46, 0);
    // Moedas douradas flutuando
    for (let i = 0; i < 4; i++) {
      const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 16), goldMat);
      coin.rotation.x = Math.PI / 2;
      coin.position.set(-0.2 + i * 0.24, 1.32 + i * 0.18, 0.12 * (i % 2 ? 1 : -1));
      piggy.add(coin);
    }
    piggy.add(belly, snout);
    group.add(piggy);
    lifeAnimTargets.push({ obj: piggy, baseY: pos.y, phase: 3.1 });
  }

  // 2.5 Calendário-escadaria (t=0.245)
  {
    const { pos, yaw } = placeAlong(curve, 0.245, -2.1, 0.1);
    const cal = new THREE.Group();
    cal.position.copy(pos);
    cal.rotation.y = yaw + 0.45;
    for (let i = 0; i < 4; i++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(1.15 - i * 0.14, 0.28, 0.72),
        i === 3 ? skyBlueMat : whiteMat
      );
      step.position.set(0, 0.14 + i * 0.3, -i * 0.16);
      step.castShadow = true;
      cal.add(step);
    }
    group.add(cal);
    lifeAnimTargets.push({ obj: cal, baseY: pos.y, phase: 4.0 });
  }

  // 2.6 Tênis de corrida azul gigante (t=0.28)
  {
    const { pos, yaw } = placeAlong(curve, 0.28, 2.05, 0.35);
    const shoe = new THREE.Group();
    shoe.position.copy(pos);
    shoe.rotation.y = yaw - 0.4;
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.65, 10, 18), blueMat);
    upper.rotation.z = Math.PI / 2;
    upper.position.set(0, 0.36, 0);
    upper.castShadow = true;
    const sole = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.18, 0.56), whiteMat);
    sole.position.set(0.05, 0.12, 0);
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.025, 10, 32),
      new THREE.MeshStandardMaterial({ color: '#0082FB', emissive: '#0082FB', emissiveIntensity: 0.7 })
    );
    halo.rotation.x = Math.PI / 2;
    halo.position.y = 0.06;
    shoe.add(upper, sole, halo);
    group.add(shoe);
    lifeAnimTargets.push({ obj: shoe, baseY: pos.y, phase: 5.0 });
  }

  // =========================================================================
  // ESTAÇÃO 3 — O QUARTO DO MUSE · VM SEGURA (t = 0.345)
  // =========================================================================
  const vmFloatingWindows: THREE.Mesh[] = [];
  let vmCubeFrameMat: THREE.MeshStandardMaterial;
  {
    const { pos, yaw } = placeAlong(curve, 0.345, 0.0, 0.0);
    const vmGroup = new THREE.Group();
    vmGroup.position.copy(pos);
    vmGroup.rotation.y = yaw;

    // Cubo de vidro translúcido habitável (aresta 3.3u)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#D8ECFF',
      transparent: true,
      opacity: 0.18,
      roughness: 0.12,
      metalness: 0.05,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const glassCube = new THREE.Mesh(new THREE.BoxGeometry(3.3, 2.7, 3.3), glassMat);
    glassCube.position.y = 1.38;
    vmGroup.add(glassCube);

    // Caixilho azul fino do cubo
    const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.32, 2.72, 3.32));
    vmCubeFrameMat = new THREE.MeshStandardMaterial({
      color: '#0082FB',
      emissive: '#0064E0',
      emissiveIntensity: 0.65,
    });
    const wireframe = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({ color: '#0082FB', transparent: true, opacity: 0.75 })
    );
    wireframe.position.y = 1.38;
    vmGroup.add(wireframe);

    // Mobília inspirada na imagem OG (mesa creme, cadeira laranja, planta, laptop)
    const desk = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.85), creamMat);
    desk.position.set(0.85, 0.62, -0.55);
    desk.castShadow = true;
    const chair = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.62, 16), orangeMat);
    chair.position.set(0.85, 0.34, 0.18);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.24, 14), creamMat);
    pot.position.set(1.42, 0.78, -0.72);
    const plant = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.48, 7), greenMat);
    plant.position.set(1.42, 1.08, -0.72);

    // 3 janelas de navegador flutuantes dentro da VM
    for (let i = 0; i < 3; i++) {
      const winMat = new THREE.MeshStandardMaterial({
        color: i === 1 ? '#E8F3FF' : '#FFFFFF',
        emissive: '#0082FB',
        emissiveIntensity: 0.12,
        roughness: 0.3,
        transparent: true,
        opacity: 0.92,
      });
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.56, 0.03), winMat);
      win.position.set(-0.95 + i * 0.95, 1.65 + (i % 2) * 0.22, -1.05 + (i === 1 ? -0.18 : 0.12));
      win.rotation.y = (1 - i) * 0.24;
      vmFloatingWindows.push(win);
      vmGroup.add(win);
    }

    vmGroup.add(desk, chair, pot, plant);
    group.add(vmGroup);
  }

  // =========================================================================
  // ESTAÇÃO 4 — RIO DE BALÕES (t = 0.44)
  // =========================================================================
  const bubblePlatforms: THREE.Mesh[] = [];
  {
    const { pos, yaw } = placeAlong(curve, 0.44, 0, -0.16);
    const riverGroup = new THREE.Group();
    riverGroup.position.copy(pos);
    riverGroup.rotation.y = yaw;

    const river = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 4.4),
      new THREE.MeshStandardMaterial({
        color: '#0082FB',
        emissive: '#0055C4',
        emissiveIntensity: 0.45,
        transparent: true,
        opacity: 0.42,
        roughness: 0.18,
      })
    );
    river.rotation.x = -Math.PI / 2;
    riverGroup.add(river);

    const bubbleColors = ['#25D366', '#FFFFFF', '#6366F1', '#0082FB'];
    bubbleColors.forEach((hex, i) => {
      const b = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.52, 0.16, 22),
        new THREE.MeshStandardMaterial({
          color: hex,
          emissive: hex,
          emissiveIntensity: hex === '#FFFFFF' ? 0.05 : 0.25,
          roughness: 0.35,
        })
      );
      b.position.set((i % 2 === 0 ? -0.55 : 0.55), 0.14, 1.55 - i * 1.05);
      bubblePlatforms.push(b);
      riverGroup.add(b);
    });

    group.add(riverGroup);
  }

  // =========================================================================
  // ESTAÇÃO 5 — O PORTÃO DE APROVAÇÃO (t = 0.535)
  // =========================================================================
  let gateLeftWing: THREE.Group;
  let gateRightWing: THREE.Group;
  {
    const { pos, yaw } = placeAlong(curve, 0.535, 0, 0);
    const gateGroup = new THREE.Group();
    gateGroup.position.copy(pos);
    gateGroup.rotation.y = yaw;

    const pillarGeo = new THREE.CapsuleGeometry(0.16, 1.35, 10, 16);
    const leftPillar = new THREE.Mesh(pillarGeo, blueMat);
    leftPillar.position.set(-1.05, 0.72, 0);
    leftPillar.castShadow = true;
    const rightPillar = new THREE.Mesh(pillarGeo, blueMat);
    rightPillar.position.set(1.05, 0.72, 0);
    rightPillar.castShadow = true;

    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(1.05, 0.12, 12, 28, Math.PI),
      skyBlueMat
    );
    arch.position.y = 1.42;

    const wingGeo = new THREE.BoxGeometry(0.88, 0.78, 0.12);
    const wingMat = new THREE.MeshStandardMaterial({
      color: '#4DA6FF',
      roughness: 0.75,
      transparent: true,
      opacity: 0.9,
    });

    gateLeftWing = new THREE.Group();
    gateLeftWing.position.set(-0.98, 0.65, 0);
    const lMesh = new THREE.Mesh(wingGeo, wingMat);
    lMesh.position.x = 0.46;
    gateLeftWing.add(lMesh);

    gateRightWing = new THREE.Group();
    gateRightWing.position.set(0.98, 0.65, 0);
    const rMesh = new THREE.Mesh(wingGeo, wingMat);
    rMesh.position.x = -0.46;
    gateRightWing.add(rMesh);

    gateGroup.add(leftPillar, rightPillar, arch, gateLeftWing, gateRightWing);
    group.add(gateGroup);
  }

  // =========================================================================
  // ESTAÇÃO 6 — AS 5 CASCAS TRANSLÚCIDAS DE SEGURANÇA (t = 0.635)
  // =========================================================================
  const trustShells: THREE.Mesh[] = [];
  {
    const { pos } = placeAlong(curve, 0.635, -1.9, 1.25);
    const shellsGroup = new THREE.Group();
    shellsGroup.position.copy(pos);

    const core = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), skyBlueMat);
    shellsGroup.add(core);

    for (let i = 0; i < 5; i++) {
      const r = 0.58 + i * 0.27;
      const shell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(r, 1),
        new THREE.MeshPhysicalMaterial({
          color: i % 2 === 0 ? '#3D9BFF' : '#80C4FF',
          transparent: true,
          opacity: 0.16 - i * 0.018,
          roughness: 0.2,
          wireframe: i % 2 === 1,
          depthWrite: false,
        })
      );
      trustShells.push(shell);
      shellsGroup.add(shell);
    }
    group.add(shellsGroup);
  }

  // =========================================================================
  // ESTAÇÃO 7 — PÁSSARO DE ORIGAMI LARANJA (t = 0.725)
  // =========================================================================
  const origamiBird = new THREE.Group();
  let leftOrigamiWing: THREE.Mesh;
  let rightOrigamiWing: THREE.Mesh;
  const origamiCenter = placeAlong(curve, 0.725, 0.4, 1.35).pos;
  {
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.62, 4), origamiMat);
    body.rotation.x = Math.PI / 2;

    const wingGeo = new THREE.BufferGeometry();
    wingGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([0, 0, 0.18, 0.65, 0.08, -0.05, 0, 0, -0.22], 3)
    );
    wingGeo.computeVertexNormals();

    leftOrigamiWing = new THREE.Mesh(wingGeo, origamiMat);
    rightOrigamiWing = new THREE.Mesh(wingGeo, origamiMat);
    rightOrigamiWing.scale.x = -1;

    origamiBird.add(body, leftOrigamiWing, rightOrigamiWing);
    origamiBird.position.copy(origamiCenter);
    group.add(origamiBird);
  }

  // =========================================================================
  // ESTAÇÃO 8 — A OFICINA: TOMADAS, FIOS NÉON & FERRAMENTA ORIGAMI (t = 0.81)
  // =========================================================================
  const wireMats: Record<AppId, { view: THREE.MeshStandardMaterial; act: THREE.MeshStandardMaterial }> = {
    mail: {
      view: new THREE.MeshStandardMaterial({ color: '#2E3446', emissive: '#0082FB', emissiveIntensity: 0 }),
      act: new THREE.MeshStandardMaterial({ color: '#2E3446', emissive: '#38BDF8', emissiveIntensity: 0 }),
    },
    calendar: {
      view: new THREE.MeshStandardMaterial({ color: '#2E3446', emissive: '#0082FB', emissiveIntensity: 0 }),
      act: new THREE.MeshStandardMaterial({ color: '#2E3446', emissive: '#38BDF8', emissiveIntensity: 0 }),
    },
    instagram: {
      view: new THREE.MeshStandardMaterial({ color: '#2E3446', emissive: '#0082FB', emissiveIntensity: 0 }),
      act: new THREE.MeshStandardMaterial({ color: '#2E3446', emissive: '#38BDF8', emissiveIntensity: 0 }),
    },
  };
  const origamiWrench = new THREE.Group();
  {
    const { pos, yaw } = placeAlong(curve, 0.81, -1.85, 0.0);
    const shopGroup = new THREE.Group();
    shopGroup.position.copy(pos);
    shopGroup.rotation.y = yaw + 0.35;

    const bench = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.72, 0.9), darkMat);
    bench.position.y = 0.36;
    shopGroup.add(bench);

    const wall = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.9, 0.14), new THREE.MeshStandardMaterial({ color: '#252838', roughness: 0.8 }));
    wall.position.set(0, 1.0, -0.52);
    shopGroup.add(wall);

    // 3 tomadas + 2 fios por app (Ver = fino, Fazer = grosso)
    const appIds: AppId[] = ['mail', 'calendar', 'instagram'];
    appIds.forEach((appId, idx) => {
      const sx = -0.75 + idx * 0.75;
      const socket = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.12), whiteMat);
      socket.position.set(sx, 1.42, -0.42);
      shopGroup.add(socket);

      const curveView = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx - 0.06, 1.42, -0.36),
        new THREE.Vector3(sx - 0.12, 0.92, -0.1),
        new THREE.Vector3(0, 0.76, 0.15),
      ]);
      const wireView = new THREE.Mesh(new THREE.TubeGeometry(curveView, 16, 0.02, 8, false), wireMats[appId].view);

      const curveAct = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx + 0.06, 1.42, -0.36),
        new THREE.Vector3(sx + 0.14, 0.88, -0.05),
        new THREE.Vector3(0.08, 0.76, 0.18),
      ]);
      const wireAct = new THREE.Mesh(new THREE.TubeGeometry(curveAct, 16, 0.036, 8, false), wireMats[appId].act);
      shopGroup.add(wireView, wireAct);
    });

    // Ferramenta de origami flutuando sobre a bancada
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.65, 0.08), origamiMat);
    const head = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.06, 6, 6, Math.PI * 1.45), origamiMat);
    head.position.y = 0.36;
    origamiWrench.add(handle, head);
    origamiWrench.position.set(0.6, 1.35, 0.15);
    shopGroup.add(origamiWrench);

    group.add(shopGroup);
  }

  // =========================================================================
  // ESTAÇÃO 9 — AS 3 PORTAS (FORMA DE ÍCONE DE APP, t = 0.892)
  // =========================================================================
  const doorMeshes: Record<'door-tour' | 'door-blog' | 'door-business', THREE.Group> = {
    'door-tour': new THREE.Group(),
    'door-blog': new THREE.Group(),
    'door-business': new THREE.Group(),
  };
  {
    const { pos, yaw } = placeAlong(curve, 0.892, 0, 0);
    const doorsRoot = new THREE.Group();
    doorsRoot.position.copy(pos);
    doorsRoot.rotation.y = yaw;

    const specs: Array<{ id: 'door-tour' | 'door-blog' | 'door-business'; x: number; z: number; rot: number }> = [
      { id: 'door-tour', x: -2.0, z: 0.4, rot: 0.42 },
      { id: 'door-blog', x: 0.0, z: -0.95, rot: 0.0 },
      { id: 'door-business', x: 2.0, z: 0.4, rot: -0.42 },
    ];

    specs.forEach((s) => {
      const d = doorMeshes[s.id];
      d.position.set(s.x, 0, s.z);
      d.rotation.y = s.rot;
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 1.42, 0.14),
        new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.35 })
      );
      frame.position.y = 0.72;
      const portal = new THREE.Mesh(
        new THREE.PlaneGeometry(0.88, 1.15),
        new THREE.MeshStandardMaterial({
          color: '#0082FB',
          emissive: '#0064E0',
          emissiveIntensity: 0.45,
          roughness: 0.25,
        })
      );
      portal.position.set(0, 0.72, 0.08);
      portal.name = 'portal';
      d.add(frame, portal);
      doorsRoot.add(d);
    });
    group.add(doorsRoot);
  }

  // =========================================================================
  // ESTAÇÃO 10 — CHEGADA NO TOPO + LAPTOP OG + CONFETE DE ORIGAMI (t = 0.985)
  // =========================================================================
  const summitCanvas = document.createElement('canvas');
  summitCanvas.width = 512;
  summitCanvas.height = 256;
  drawSummitLaptopScreen(summitCanvas, '');
  const summitTex = new THREE.CanvasTexture(summitCanvas);
  summitTex.colorSpace = THREE.SRGBColorSpace;

  const confettiGroup = new THREE.Group();
  const confettiData: Array<{ mesh: THREE.Mesh; vel: THREE.Vector3; rot: THREE.Vector3 }> = [];
  const summitBase = curve.getPointAt(0.985);
  {
    const { pos, yaw } = placeAlong(curve, 0.985, 0, 0);
    const summit = new THREE.Group();
    summit.position.copy(pos);
    summit.rotation.y = yaw;

    // Plataforma circular de chegada
    const deck = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.5, 0.24, 32), creamMat);
    deck.position.y = -0.12;
    deck.receiveShadow = true;

    const desk = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.08, 0.8), creamMat);
    desk.position.set(0, 0.52, -0.78);
    const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.03, 0.46), darkMat);
    laptopBase.position.set(0, 0.58, -0.76);
    const laptopScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.64, 0.36),
      new THREE.MeshBasicMaterial({ map: summitTex })
    );
    laptopScreen.position.set(0, 0.78, -0.96);
    laptopScreen.rotation.x = 0.14;

    const chair = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.3, 0.55, 16), orangeMat);
    chair.position.set(0, 0.28, 0.25);

    summit.add(deck, desk, laptopBase, laptopScreen, chair);
    group.add(summit);

    // Confetes de origami
    const confettiColors = ['#0082FB', '#F2A93B', '#22C55E', '#E2672B', '#FFFFFF'];
    confettiGroup.position.copy(summitBase).add(new THREE.Vector3(0, 1.2, 0));
    for (let i = 0; i < 48; i++) {
      const m = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.065, 0),
        new THREE.MeshStandardMaterial({ color: confettiColors[i % confettiColors.length], roughness: 0.4 })
      );
      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 4.2,
        1.8 + Math.random() * 3.0,
        (Math.random() - 0.5) * 4.2
      );
      const rot = new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      confettiData.push({ mesh: m, vel, rot });
      confettiGroup.add(m);
    }
    confettiGroup.visible = false;
    group.add(confettiGroup);
  }

  let gateOpenAngle = 0;
  let confettiTimer = 0;

  return {
    group,
    setGoalScreenText(goal: string) {
      drawSummitLaptopScreen(summitCanvas, goal);
      summitTex.needsUpdate = true;
    },
    update(params) {
      // Estação 2: flutuação suave nos 6 dioramas
      for (const item of lifeAnimTargets) {
        item.obj.position.y = item.baseY + Math.sin(params.elapsed * 1.6 + item.phase) * 0.09;
      }

      // Estação 3: janelas da VM flutuam e brilham no takeover
      vmFloatingWindows.forEach((win, idx) => {
        win.position.y = 1.65 + (idx % 2) * 0.22 + Math.sin(params.elapsed * 2.0 + idx) * 0.06;
        const mat = win.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = params.vmTakeover ? 0.58 : 0.12;
      });
      vmCubeFrameMat.emissiveIntensity = params.vmTakeover ? 1.25 : 0.65;

      // Estação 4: balões flutuando no rio
      bubblePlatforms.forEach((b, i) => {
        b.position.y = 0.14 + Math.sin(params.elapsed * 2.2 + i * 1.1) * 0.07;
      });

      // Estação 5: abertura suave do portão após decisão (ou auto-abertura)
      const isGateOpen = params.gateDecision !== 'pending' || params.pVis > 0.56;
      const targetAngle = isGateOpen ? 1.48 : 0;
      gateOpenAngle += (targetAngle - gateOpenAngle) * Math.min(1, params.dt * 5);
      gateLeftWing.rotation.y = gateOpenAngle;
      gateRightWing.rotation.y = -gateOpenAngle;

      // Estação 6: cascas de confiança giram e fecham sequencialmente pelo scroll
      const trustProgress = THREE.MathUtils.clamp((params.pVis - 0.57) / 0.1, 0, 1);
      trustShells.forEach((shell, idx) => {
        const local = THREE.MathUtils.clamp(trustProgress * 5 - idx * 0.65, 0.12, 1);
        shell.scale.setScalar(local);
        shell.rotation.y = params.elapsed * (0.22 + idx * 0.07) * (idx % 2 === 0 ? 1 : -1);
        shell.rotation.x = params.elapsed * 0.12;
      });

      // Estação 7: pássaro de origami voando em órbita e batendo asas
      const orbit = params.elapsed * 0.95;
      origamiBird.position.set(
        origamiCenter.x + Math.cos(orbit) * 2.1,
        origamiCenter.y + Math.sin(orbit * 2) * 0.38,
        origamiCenter.z + Math.sin(orbit) * 1.6
      );
      origamiBird.rotation.y = -orbit + Math.PI / 2;
      const flap = Math.sin(params.elapsed * 9.5) * 0.62;
      leftOrigamiWing.rotation.z = flap;
      rightOrigamiWing.rotation.z = -flap;

      // Estação 8: fios néon da oficina respondem aos switches em tempo real!
      (['mail', 'calendar', 'instagram'] as AppId[]).forEach((appId) => {
        const perm = params.permissions[appId];
        wireMats[appId].view.emissiveIntensity = perm.view ? 1.5 : 0.0;
        wireMats[appId].view.color.set(perm.view ? '#0082FB' : '#2E3446');
        wireMats[appId].act.emissiveIntensity = perm.act ? 1.85 : 0.0;
        wireMats[appId].act.color.set(perm.act ? '#38BDF8' : '#2E3446');
      });
      origamiWrench.rotation.y = params.elapsed * 1.4;
      origamiWrench.position.y = 1.35 + Math.sin(params.elapsed * 2.5) * 0.08;

      // Estação 9: portas brilham e escalam no hover
      (['door-tour', 'door-blog', 'door-business'] as const).forEach((id) => {
        const d = doorMeshes[id];
        const active = params.hoveredDoor === id;
        const targetS = active ? 1.12 : 1.0;
        d.scale.lerp(new THREE.Vector3(targetS, targetS, targetS), Math.min(1, params.dt * 8));
        const portal = d.getObjectByName('portal') as THREE.Mesh | undefined;
        if (portal) {
          (portal.material as THREE.MeshStandardMaterial).emissiveIntensity = active ? 1.4 : 0.45;
        }
      });

      // Estação 10: confete de origami na celebração
      if (params.celebratingBig && confettiTimer <= 0) {
        confettiTimer = 2.6;
        confettiGroup.visible = true;
        confettiData.forEach((c) => c.mesh.position.set(0, 0, 0));
      }
      if (confettiTimer > 0) {
        confettiTimer -= params.dt;
        const t = 2.6 - confettiTimer;
        confettiData.forEach((c) => {
          c.mesh.position.set(c.vel.x * t, c.vel.y * t - 2.4 * t * t, c.vel.z * t);
          c.mesh.rotation.x += c.rot.x * params.dt;
          c.mesh.rotation.y += c.rot.y * params.dt;
        });
        if (confettiTimer <= 0) {
          confettiGroup.visible = false;
        }
      }
    },
  };
}
