import * as THREE from 'three';
import type { Tier } from '@/lib/scroll/store';
import { createFurShells, type FurSystem } from './furMaterial';

export type MuseMood = 'neutral' | 'happy' | 'curious' | 'focused' | 'sleepy' | 'celebrate';

export interface MuseUpdateParams {
  dt: number;
  elapsed: number;
  distance: number; // distância acumulada ao longo do caminho
  speed: number; // velocidade visual (u/s, negativa = moonwalk!)
  nightFactor: number;
  cursorX: number;
  cursorY: number;
  cursorActive: boolean;
  typingGoal: boolean;
  hoveringCta: boolean;
  stationId: string;
  idleSeconds: number;
  footerIdleSeconds: number;
  celebratingSmall: boolean;
  celebratingBig: boolean;
  vmTakeover: boolean;
  gatePending: boolean;
  onStep?: (stepIdx: number, isMoonwalk: boolean) => void;
}

function createFaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Base pêssego macio (#F7DCC6)
  ctx.fillStyle = '#F7DCC6';
  ctx.fillRect(0, 0, 512, 512);

  // Vinheta suave nas bordas do rosto
  const edgeGrad = ctx.createRadialGradient(256, 256, 120, 256, 256, 260);
  edgeGrad.addColorStop(0, 'rgba(247,220,198,0)');
  edgeGrad.addColorStop(1, 'rgba(218,175,146,0.42)');
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Blush rosado difuso nas bochechas (#F2A49B a 55%)
  const drawBlush = (cx: number, cy: number) => {
    const g = ctx.createRadialGradient(cx, cy, 8, cx, cy, 74);
    g.addColorStop(0, 'rgba(242, 146, 136, 0.62)');
    g.addColorStop(0.65, 'rgba(242, 164, 155, 0.28)');
    g.addColorStop(1, 'rgba(242, 164, 155, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, 74, 0, Math.PI * 2);
    ctx.fill();
  };
  drawBlush(136, 300);
  drawBlush(376, 300);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Protagonista Muse 3D procedural:
 * Silhueta gota/batata 1.0u, pelúcia bege com shell texturing, rosto pêssego liso,
 * fones pretos com LED azul reativo, braços articulados, pés em feijão sincronizados ao scroll.
 */
export class MuseCharacter {
  public readonly root = new THREE.Group();
  public readonly bodyPivot = new THREE.Group();
  public readonly handAnchor = new THREE.Object3D();

  private readonly bodyGeo: THREE.LatheGeometry;
  private readonly fur: FurSystem;
  private readonly headGroup = new THREE.Group();
  private readonly leftEye = new THREE.Group();
  private readonly rightEye = new THREE.Group();
  private readonly mouthMesh: THREE.Mesh;
  private readonly leftArm = new THREE.Group();
  private readonly rightArm = new THREE.Group();
  private readonly leftFoot = new THREE.Group();
  private readonly rightFoot = new THREE.Group();
  private readonly ledMat: THREE.MeshStandardMaterial;
  private readonly blanketMesh: THREE.Mesh;
  private readonly idleLaptopGroup = new THREE.Group();
  private readonly zzzGroup = new THREE.Group();

  private readonly windVec = new THREE.Vector3();
  private readonly windTarget = new THREE.Vector3();
  private blinkTimer = 3.1;
  private blinkProgress = 0;
  private doubleBlinkQueued = false;
  private lookYaw = 0;
  private lookPitch = 0;
  private cursorStareTime = 0;
  private jumpOffset = 0;

  // Comprimento de passo calibrado para zero foot sliding (seção 9.6)
  private readonly strideLength = 0.68;

  constructor(tier: Tier) {
    this.root.add(this.bodyPivot);

    // 1. Silhueta esculpida em gota/"batata" (altura 1.0u, base 0.62u, topo 0.48u)
    const profile: THREE.Vector2[] = [];
    const steps = 26;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps; // 0 (base) -> 1 (topo)
      const y = t * 1.02;
      let r: number;
      if (t < 0.14) {
        r = Math.sin((t / 0.14) * (Math.PI / 2)) * 0.34;
      } else if (t < 0.72) {
        const k = (t - 0.14) / 0.58;
        r = 0.34 - k * 0.055 + Math.sin(k * Math.PI) * 0.025;
      } else {
        const k = (t - 0.72) / 0.28;
        r = Math.cos(k * (Math.PI / 2)) * 0.285;
      }
      profile.push(new THREE.Vector2(Math.max(0.002, r), y));
    }
    this.bodyGeo = new THREE.LatheGeometry(profile, tier === 'low' ? 22 : 36);
    this.bodyGeo.computeVertexNormals();

    const coreMat = new THREE.MeshPhysicalMaterial({
      color: '#E6D3BC',
      roughness: 0.92,
      metalness: 0.0,
      sheen: 0.75,
      sheenRoughness: 0.8,
      sheenColor: new THREE.Color('#FFF5E8'),
    });

    const coreMesh = new THREE.Mesh(this.bodyGeo, coreMat);
    coreMesh.castShadow = true;
    coreMesh.receiveShadow = true;
    this.bodyPivot.add(coreMesh);

    // Cascas de pelúcia (Shell Texturing)
    this.fur = createFurShells(this.bodyGeo, tier);
    this.bodyPivot.add(this.fur.group);

    // 2. Cabeça / Rosto oval liso pêssego (encostado na frente superior)
    this.headGroup.position.set(0, 0.63, 0.02);
    this.bodyPivot.add(this.headGroup);

    const faceTex = createFaceTexture();
    const faceGeo = new THREE.SphereGeometry(0.245, 32, 24);
    faceGeo.scale(1.06, 0.88, 0.42);
    const faceMat = new THREE.MeshStandardMaterial({
      map: faceTex,
      roughness: 0.65,
      metalness: 0.02,
    });
    const faceMesh = new THREE.Mesh(faceGeo, faceMat);
    faceMesh.position.set(0, 0.0, 0.22);
    this.headGroup.add(faceMesh);

    // Olhos pretos brilhantes com highlight branco
    const buildEye = () => {
      const g = new THREE.Group();
      const pupil = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 16, 16),
        new THREE.MeshStandardMaterial({ color: '#141414', roughness: 0.14, metalness: 0.1 })
      );
      pupil.scale.set(1, 1.08, 0.7);
      const spec = new THREE.Mesh(
        new THREE.SphereGeometry(0.01, 10, 10),
        new THREE.MeshBasicMaterial({ color: '#FFFFFF' })
      );
      spec.position.set(0.011, 0.012, 0.021);
      g.add(pupil, spec);
      return g;
    };

    this.leftEye = buildEye();
    this.leftEye.position.set(-0.088, 0.015, 0.312);
    this.rightEye = buildEye();
    this.rightEye.position.set(0.088, 0.015, 0.312);
    this.headGroup.add(this.leftEye, this.rightEye);

    // Boca sorridente simples (arco fino escuro)
    const smileCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.036, -0.025, 0.318),
      new THREE.Vector3(0, -0.056, 0.324),
      new THREE.Vector3(0.036, -0.025, 0.318)
    );
    const mouthGeo = new THREE.TubeGeometry(smileCurve, 14, 0.0065, 8, false);
    this.mouthMesh = new THREE.Mesh(
      mouthGeo,
      new THREE.MeshStandardMaterial({ color: '#241B17', roughness: 0.45 })
    );
    this.headGroup.add(this.mouthMesh);

    // 3. Fones de ouvido pretos foscos + LED azul emissivo
    const hpMat = new THREE.MeshStandardMaterial({ color: '#1E1E22', roughness: 0.62, metalness: 0.15 });
    const cushionMat = new THREE.MeshStandardMaterial({ color: '#2B2B31', roughness: 0.85 });
    this.ledMat = new THREE.MeshStandardMaterial({
      color: '#0082FB',
      emissive: '#0082FB',
      emissiveIntensity: 0.35,
      roughness: 0.3,
    });

    const bandGeo = new THREE.TorusGeometry(0.325, 0.036, 14, 36, Math.PI * 1.06);
    const band = new THREE.Mesh(bandGeo, hpMat);
    band.rotation.z = -0.03 * Math.PI;
    band.position.set(0, 0.11, 0.0);
    band.castShadow = true;
    this.headGroup.add(band);

    const buildEarCup = (side: -1 | 1) => {
      const g = new THREE.Group();
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.072, 24), hpMat);
      cup.rotation.z = Math.PI / 2;
      cup.castShadow = true;
      const pad = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.028, 12, 24), cushionMat);
      pad.rotation.y = Math.PI / 2;
      pad.position.x = -side * 0.03;
      const ledRing = new THREE.Mesh(new THREE.TorusGeometry(0.074, 0.008, 10, 24), this.ledMat);
      ledRing.rotation.y = Math.PI / 2;
      ledRing.position.x = side * 0.038;
      g.add(cup, pad, ledRing);
      g.position.set(side * 0.325, 0.05, 0.01);
      return g;
    };
    this.headGroup.add(buildEarCup(-1), buildEarCup(1));

    // 4. Braços roliços tipo luva
    const armGeo = new THREE.CapsuleGeometry(0.072, 0.21, 10, 16);
    const buildArm = (side: -1 | 1) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.31, 0.49, 0.04);
      const mesh = new THREE.Mesh(armGeo, coreMat);
      mesh.position.set(side * 0.03, -0.11, 0.05);
      mesh.rotation.z = side * 0.24;
      mesh.rotation.x = -0.22;
      mesh.castShadow = true;
      pivot.add(mesh);
      return pivot;
    };
    this.leftArm = buildArm(-1);
    this.rightArm = buildArm(1);
    this.bodyPivot.add(this.leftArm, this.rightArm);

    // Âncora das mãos (usada para projetar o card de aprovação 3D -> 2D)
    this.handAnchor.position.set(0, 0.56, 0.45);
    this.bodyPivot.add(this.handAnchor);

    // 5. Pés em forma de feijão
    const footGeo = new THREE.SphereGeometry(0.095, 16, 14);
    footGeo.scale(0.82, 0.52, 1.32);
    const footMat = new THREE.MeshStandardMaterial({ color: '#D7BEA1', roughness: 0.9 });
    const buildFoot = (side: -1 | 1) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.135, 0.055, 0.04);
      const mesh = new THREE.Mesh(footGeo, footMat);
      mesh.castShadow = true;
      pivot.add(mesh);
      return pivot;
    };
    this.leftFoot = buildFoot(-1);
    this.rightFoot = buildFoot(1);
    this.root.add(this.leftFoot, this.rightFoot);

    // 6. Cobertor macio noturno (aparece suavemente na Estação 6+)
    const blanketGeo = new THREE.CylinderGeometry(0.32, 0.38, 0.36, 24, 1, true, Math.PI * 0.18, Math.PI * 1.64);
    const blanketMat = new THREE.MeshStandardMaterial({
      color: '#325DA8',
      roughness: 0.95,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    this.blanketMesh = new THREE.Mesh(blanketGeo, blanketMat);
    this.blanketMesh.position.set(0, 0.36, -0.02);
    this.bodyPivot.add(this.blanketMesh);

    // 7. Laptop prateado de idle / chegada (pose icônica da imagem OG!)
    const laptopBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.022, 0.32),
      new THREE.MeshStandardMaterial({ color: '#A5AAB4', roughness: 0.32, metalness: 0.72 })
    );
    const laptopScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.3, 0.018),
      new THREE.MeshStandardMaterial({ color: '#9BA0AA', roughness: 0.3, metalness: 0.74 })
    );
    laptopScreen.position.set(0, 0.145, -0.155);
    laptopScreen.rotation.x = -0.18;
    const screenGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.42, 0.26),
      new THREE.MeshBasicMaterial({ color: '#E8F2FF' })
    );
    screenGlow.position.set(0, 0.145, -0.144);
    screenGlow.rotation.x = -0.18;
    this.idleLaptopGroup.add(laptopBase, laptopScreen, screenGlow);
    this.idleLaptopGroup.position.set(0, 0.24, 0.44);
    this.idleLaptopGroup.visible = false;
    this.bodyPivot.add(this.idleLaptopGroup);

    // 8. "Zzz" de origami no rodapé (easter egg)
    const zMat = new THREE.MeshStandardMaterial({
      color: '#F2A93B',
      emissive: '#F2A93B',
      emissiveIntensity: 0.25,
      roughness: 0.6,
    });
    for (let i = 0; i < 3; i++) {
      const z = new THREE.Mesh(new THREE.OctahedronGeometry(0.036 + i * 0.012, 0), zMat);
      z.position.set(0.18 + i * 0.11, 1.05 + i * 0.14, 0.06);
      this.zzzGroup.add(z);
    }
    this.zzzGroup.visible = false;
    this.bodyPivot.add(this.zzzGroup);
  }

  public update(p: MuseUpdateParams) {
    const absSpeed = Math.abs(p.speed);
    const isMoving = absSpeed > 0.04;
    const isMoonwalk = p.speed < -0.05;
    const isRunning = absSpeed > 2.4;
    const isSleeping = p.stationId === 'arrival' && p.footerIdleSeconds > 4.8 && !isMoving;
    const isIdleLaptop = !isMoving && !isSleeping && (p.idleSeconds > 8.0 || p.stationId === 'vm' || p.stationId === 'arrival');

    // 1. Respiração aditiva (sempre ativa)
    const breath = 1 + Math.sin(p.elapsed * 2.1) * 0.016;
    this.bodyPivot.scale.set(1 + (1 - breath) * 0.35, breath, 1 + (1 - breath) * 0.35);

    // 2. Locomoção sincronizada à distância s(p) -> ZERO foot sliding!
    const cyclePhase = ((p.distance / this.strideLength) % 1 + 1) % 1;
    const angle = cyclePhase * Math.PI * 2;
    const strideWeight = Math.min(1, absSpeed * 1.4);

    if (strideWeight > 0.04 && p.onStep) {
      const halfStep = Math.floor(p.distance / (this.strideLength * 0.5));
      p.onStep(halfStep, isMoonwalk);
    }

    // Movimento dos pés em arco
    const swingAmp = isRunning ? 0.22 : 0.15;
    const liftAmp = isRunning ? 0.09 : 0.055;
    const leftZ = Math.sin(angle) * swingAmp * strideWeight;
    const rightZ = Math.sin(angle + Math.PI) * swingAmp * strideWeight;
    const leftY = Math.max(0, Math.cos(angle)) * liftAmp * strideWeight;
    const rightY = Math.max(0, Math.cos(angle + Math.PI)) * liftAmp * strideWeight;

    this.leftFoot.position.z = 0.04 + leftZ;
    this.leftFoot.position.y = 0.055 + leftY;
    this.rightFoot.position.z = 0.04 + rightZ;
    this.rightFoot.position.y = 0.055 + rightY;

    // Balanço fofo do corpo + bounce duplo por ciclo + saltos nos balões (estação 4)
    const walkBob = Math.abs(Math.sin(angle)) * (isRunning ? 0.09 : 0.045) * strideWeight;
    const hopBoost = p.stationId === 'communication' ? Math.abs(Math.sin(angle * 0.8)) * 0.22 * strideWeight : 0;
    const walkWaddle = Math.sin(angle) * 0.065 * strideWeight;

    // Celebrações (pulinho)
    const targetJump = p.celebratingBig
      ? Math.abs(Math.sin(p.elapsed * 12)) * 0.34
      : p.celebratingSmall
        ? Math.abs(Math.sin(p.elapsed * 10)) * 0.18
        : 0;
    this.jumpOffset += (targetJump - this.jumpOffset) * Math.min(1, p.dt * 12);

    const sitDrop = isSleeping ? -0.14 : isIdleLaptop ? -0.06 : 0;
    this.bodyPivot.position.y = walkBob + hopBoost + this.jumpOffset + sitDrop;
    this.bodyPivot.rotation.z = isSleeping ? 0.18 : walkWaddle;
    this.bodyPivot.rotation.x = isRunning ? 0.14 : isMoonwalk ? -0.11 : isSleeping ? 0.2 : 0.02 * strideWeight;

    // 3. Braços: caminhada / segurar fone na corrida / apontar CTA / digitar / oferecer controle / segurar card
    if (p.celebratingBig || p.celebratingSmall) {
      this.leftArm.rotation.x = -2.3 + Math.sin(p.elapsed * 14) * 0.25;
      this.rightArm.rotation.x = -2.3 - Math.sin(p.elapsed * 14) * 0.25;
      this.leftArm.rotation.z = 0.4;
      this.rightArm.rotation.z = -0.4;
    } else if (isRunning) {
      // Bizarro calibrado: segura os fones quando rola muito rápido!
      this.leftArm.rotation.x = -1.65;
      this.rightArm.rotation.x = -1.65;
      this.leftArm.rotation.z = -0.35;
      this.rightArm.rotation.z = 0.35;
    } else if (p.gatePending && p.stationId === 'control') {
      // Segura o card de aprovação para a câmera
      this.leftArm.rotation.x = -1.1;
      this.rightArm.rotation.x = -1.1;
      this.leftArm.rotation.z = -0.18;
      this.rightArm.rotation.z = 0.18;
    } else if (p.vmTakeover && p.stationId === 'vm') {
      // Gesto "fique à vontade"
      this.leftArm.rotation.x = -0.5;
      this.rightArm.rotation.x = -1.25;
      this.rightArm.rotation.z = -0.55;
      this.leftArm.rotation.z = 0.15;
    } else if (p.hoveringCta && p.stationId === 'hero') {
      // Aponta para o botão Continuar
      this.rightArm.rotation.x = -1.15;
      this.rightArm.rotation.z = -0.45;
      this.leftArm.rotation.x = -0.15;
      this.leftArm.rotation.z = 0;
    } else if (isIdleLaptop) {
      // Digitando no laptop (pose da imagem OG!)
      const tap = Math.sin(p.elapsed * 11) * 0.12;
      this.leftArm.rotation.x = -0.95 + tap;
      this.rightArm.rotation.x = -0.95 - tap;
      this.leftArm.rotation.z = -0.18;
      this.rightArm.rotation.z = 0.18;
    } else {
      // Balanço natural de braços oposto aos pés
      this.leftArm.rotation.x = -Math.sin(angle) * 0.45 * strideWeight;
      this.rightArm.rotation.x = Math.sin(angle) * 0.45 * strideWeight;
      this.leftArm.rotation.z = 0;
      this.rightArm.rotation.z = 0;
    }

    // Laptop visível quando em idle 8s ou na chegada
    this.idleLaptopGroup.visible = isIdleLaptop && p.stationId !== 'vm';

    // 4. Olhar (look-at) para o cursor com limite de 6s (seção 9.10)
    if (p.cursorActive && !isSleeping) {
      this.cursorStareTime += p.dt;
    } else {
      this.cursorStareTime = Math.max(0, this.cursorStareTime - p.dt * 2);
    }
    const shouldLookAtCursor = p.cursorActive && this.cursorStareTime < 6.0 && !isSleeping;
    const targetYaw = shouldLookAtCursor
      ? THREE.MathUtils.clamp(p.cursorX * 0.48, -0.52, 0.52)
      : p.typingGoal
        ? -0.22
        : Math.sin(p.elapsed * 0.65) * 0.1;
    const targetPitch = shouldLookAtCursor
      ? THREE.MathUtils.clamp(-p.cursorY * 0.22, -0.24, 0.24)
      : p.typingGoal
        ? 0.08
        : 0;
    const headTiltZ = p.typingGoal ? 0.16 : isSleeping ? 0.18 : 0;

    const damp = 1 - Math.exp(-7 * p.dt);
    this.lookYaw += (targetYaw - this.lookYaw) * damp;
    this.lookPitch += (targetPitch - this.lookPitch) * damp;

    this.headGroup.rotation.y = this.lookYaw;
    this.headGroup.rotation.x = this.lookPitch;
    this.headGroup.rotation.z += (headTiltZ - this.headGroup.rotation.z) * damp;

    // 5. Piscar automático (com 15% de chance de piscar duplo)
    this.blinkTimer -= p.dt;
    if (this.blinkTimer <= 0 && !isSleeping) {
      this.blinkProgress = 1.0;
      if (this.doubleBlinkQueued) {
        this.doubleBlinkQueued = false;
        this.blinkTimer = 2.6 + Math.random() * 3.2;
      } else if (Math.random() < 0.18) {
        this.doubleBlinkQueued = true;
        this.blinkTimer = 0.24;
      } else {
        this.blinkTimer = 2.6 + Math.random() * 3.4;
      }
    }
    if (this.blinkProgress > 0) {
      this.blinkProgress = Math.max(0, this.blinkProgress - p.dt * 7.5);
    }
    const eyeScaleY = isSleeping ? 0.12 : 1 - Math.sin(this.blinkProgress * Math.PI) * 0.92;
    this.leftEye.scale.y = Math.max(0.08, eyeScaleY);
    this.rightEye.scale.y = Math.max(0.08, eyeScaleY);

    // Boca sorri mais quando comemora ou conversa
    const mouthScale = p.celebratingBig || p.celebratingSmall ? 1.38 : p.typingGoal ? 0.85 : 1.0;
    this.mouthMesh.scale.set(mouthScale, mouthScale, 1);

    // 6. LED dos fones pulsa em azul (2Hz) quando digita meta ou à noite
    const ledPulse = p.typingGoal
      ? 0.8 + Math.sin(p.elapsed * Math.PI * 4) * 0.65
      : p.nightFactor > 0.3
        ? 0.85 + Math.sin(p.elapsed * 2.5) * 0.2
        : 0.28;
    this.ledMat.emissiveIntensity = ledPulse;

    // 7. Cobertor noturno (aparece suavemente na noite)
    const blanketMat = this.blanketMesh.material as THREE.MeshStandardMaterial;
    const targetBlanket = p.stationId === 'trust' || p.stationId === 'proactive' ? p.nightFactor * 0.92 : 0;
    blanketMat.opacity += (targetBlanket - blanketMat.opacity) * Math.min(1, p.dt * 4);
    this.blanketMesh.visible = blanketMat.opacity > 0.02;

    // 8. Zzz no rodapé
    this.zzzGroup.visible = isSleeping;
    if (isSleeping) {
      this.zzzGroup.children.forEach((child, idx) => {
        child.position.y = 1.02 + idx * 0.15 + Math.sin(p.elapsed * 2.2 + idx) * 0.05;
        child.rotation.y = p.elapsed * (0.9 + idx * 0.3);
      });
    }

    // 9. Vento na pelúcia proporcional à velocidade do scroll
    this.windTarget.set(
      Math.sin(p.elapsed * 3) * 0.15 * strideWeight,
      -0.1 * strideWeight,
      -THREE.MathUtils.clamp(p.speed * 0.55, -1.8, 1.8)
    );
    this.windVec.lerp(this.windTarget, Math.min(1, p.dt * 8));
    this.fur.update(this.windVec, p.nightFactor);
  }

  public dispose() {
    this.bodyGeo.dispose();
    this.fur.dispose();
  }
}
