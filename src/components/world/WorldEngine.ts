import * as THREE from 'three';
import { frameState, passoStore, type Tier } from '@/lib/scroll/store';
import { stationAt } from '@/lib/timeline/stations';
import { soundEngine } from '@/lib/audio/soundEngine';
import { MuseCharacter } from './muse/MuseCharacter';
import { createPathAndFootprints, type PathWorldHandle } from './path/PathAndFootprints';
import { createDioramas, type DioramasHandle } from './dioramas/DioramasBuilder';

function detectHardwareTier(): Tier {
  if (typeof window === 'undefined') return 'static';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'static';

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (nav.connection?.saveData || /(^|-)2g$/.test(nav.connection?.effectiveType ?? '')) {
    return 'static';
  }

  // Em webviews de apps sociais (IG/FB/WhatsApp), limitar no máximo a mid (seção 21.1)
  const ua = navigator.userAgent;
  const isInApp = /Instagram|FBAN|FBAV|WhatsApp/i.test(ua);
  const mem = nav.deviceMemory ?? 4;
  const cores = navigator.hardwareConcurrency ?? 4;

  if (!isInApp && mem >= 8 && cores >= 6 && window.innerWidth >= 900) return 'high';
  if (mem >= 4 && cores >= 4) return 'mid';
  return 'low';
}

export class WorldEngine {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly muse: MuseCharacter;
  private readonly pathWorld: PathWorldHandle;
  private readonly dioramas: DioramasHandle;
  private readonly keyLight: THREE.DirectionalLight;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly fillLight: THREE.PointLight;
  private readonly stars: THREE.Points;
  private readonly fog: THREE.FogExp2;

  private tier: Tier;
  private rafId = 0;
  private running = false;
  private lastTime = 0;
  private elapsed = 0;
  private lastGoalSynced = '';
  private lastGoalPlantTs = 0;
  private lastWidth = 0;
  private frameTimes: number[] = [];
  private currentDpr = 1;

  // Vetores reutilizáveis para zero GC no loop
  private readonly camPosCur = new THREE.Vector3(-2.4, 2.2, 6.2);
  private readonly camTargetCur = new THREE.Vector3(0, 0.7, 0);
  private readonly tmpPos = new THREE.Vector3();
  private readonly tmpTan = new THREE.Vector3();
  private readonly tmpCamGoal = new THREE.Vector3();
  private readonly tmpLookGoal = new THREE.Vector3();
  private readonly tmpAnchor = new THREE.Vector3();
  private readonly dayBg = new THREE.Color('#F7F3EC');
  private readonly sunsetBg = new THREE.Color('#F0DFD3');
  private readonly nightBg = new THREE.Color('#131624');
  private readonly curBg = new THREE.Color('#F7F3EC');

  constructor(private readonly canvas: HTMLCanvasElement) {
    const forced = passoStore.getState().tier;
    this.tier = forced === 'static' ? 'static' : detectHardwareTier();
    passoStore.setTier(this.tier);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: this.tier !== 'low',
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.shadowMap.enabled = this.tier !== 'low';
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.currentDpr =
      this.tier === 'high'
        ? Math.min(window.devicePixelRatio, 2)
        : this.tier === 'mid'
          ? Math.min(window.devicePixelRatio, 1.5)
          : 1;

    this.camera = new THREE.PerspectiveCamera(28, window.innerWidth / window.innerHeight, 0.1, 130);
    this.fog = new THREE.FogExp2('#F7F3EC', 0.022);
    this.scene.fog = this.fog;
    this.scene.background = this.curBg;

    // Iluminação de estúdio com transição por fase do dia
    this.hemiLight = new THREE.HemisphereLight('#FFF8EE', '#D8CCBF', 0.92);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight('#FFF3E0', 1.65);
    this.keyLight.position.set(-8, 14, 10);
    this.keyLight.castShadow = this.tier !== 'low';
    this.keyLight.shadow.mapSize.setScalar(this.tier === 'high' ? 1024 : 512);
    this.keyLight.shadow.camera.near = 1;
    this.keyLight.shadow.camera.far = 42;
    const d = 10;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.keyLight.shadow.bias = -0.0005;
    this.scene.add(this.keyLight);
    this.scene.add(this.keyLight.target);

    // Luz prática quente/azul que acompanha o Muse à noite
    this.fillLight = new THREE.PointLight('#60A5FA', 0.4, 9);
    this.scene.add(this.fillLight);

    // Céu estrelado noturno (320 estrelas)
    const starPositions = new Float32Array(320 * 3);
    for (let i = 0; i < 320; i++) {
      starPositions[i * 3] = -25 + Math.random() * 110;
      starPositions[i * 3 + 1] = 6 + Math.random() * 24;
      starPositions[i * 3 + 2] = -90 + Math.random() * 100;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: '#E2E8F0',
      size: 0.16,
      transparent: true,
      opacity: 0,
    });
    this.stars = new THREE.Points(starGeo, starMat);
    this.scene.add(this.stars);

    // Mundo: Caminho em M + Pegadas + Dioramas + Muse
    this.pathWorld = createPathAndFootprints();
    this.scene.add(this.pathWorld.group);

    this.dioramas = createDioramas(this.pathWorld.curve);
    this.scene.add(this.dioramas.group);

    this.muse = new MuseCharacter(this.tier);
    this.scene.add(this.muse.root);

    this.resize(true);
    this.bindEvents();
  }

  private onResize = () => this.resize(false);

  private onPointerMove = (e: PointerEvent) => {
    frameState.cursorX = (e.clientX / window.innerWidth) * 2 - 1;
    frameState.cursorY = (e.clientY / window.innerHeight) * 2 - 1;
    frameState.lastCursorMoveTs = performance.now();
  };

  private onVisibilityChange = () => {
    if (document.hidden) {
      this.stop();
    } else if (!passoStore.getState().reducedMotion) {
      this.start();
    }
  };

  private onContextLost = (e: Event) => {
    e.preventDefault();
    this.stop();
    passoStore.setTier('static');
    passoStore.setWebglReady(false);
  };

  private bindEvents() {
    window.addEventListener('resize', this.onResize, { passive: true });
    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', this.onVisibilityChange);
    this.canvas.addEventListener('webglcontextlost', this.onContextLost, false);
  }

  public resize(force: boolean) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    // Evita resize jitter da barra de endereço móvel quando apenas altura muda ligeiramente
    if (!force && Math.abs(w - this.lastWidth) < 2 && w < 768) return;
    this.lastWidth = w;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(this.currentDpr);
    this.renderer.setSize(w, h, false);
  }

  public start() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  public stop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  private loop = (now: number) => {
    if (!this.running) return;
    this.rafId = requestAnimationFrame(this.loop);

    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this.elapsed += dt;

    // 1. Progresso nativo do scroll (fonte única)
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const targetP = frameState.freezeP !== null ? frameState.freezeP : THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);

    if (Math.abs(targetP - frameState.p) > 0.0002) {
      frameState.lastScrollTs = now;
    }
    const prevPVis = frameState.pVis;
    frameState.p = targetP;

    // Suave amortecimento crítico só na camada 3D (scroll do documento 100% nativo)
    const ui = passoStore.getState();
    // Gate suave na Estação 5: se o usuário ainda não decidiu, o Muse pausa visualmente em 0.525
    // mas o scroll continua 100% livre; ao passar de 0.565 abre automaticamente!
    let worldTargetP = targetP;
    if (ui.gateDecision === 'pending' && targetP > 0.525 && targetP < 0.568) {
      worldTargetP = 0.525;
    } else if (ui.gateDecision === 'pending' && targetP >= 0.568) {
      passoStore.setGateDecision('auto');
    }

    frameState.pVis += (worldTargetP - frameState.pVis) * (1 - Math.exp(-9.5 * dt));
    const speedP = (frameState.pVis - prevPVis) / dt;
    frameState.v = speedP;

    passoStore.setScrollMetrics(frameState.pVis);
    const station = stationAt(frameState.pVis);

    // 2. Sincroniza texto da meta na bandeira e laptop final
    if (ui.goal !== this.lastGoalSynced) {
      this.lastGoalSynced = ui.goal;
      this.pathWorld.heroFlag.setText(ui.goal);
      this.pathWorld.summitFlag.setText(ui.goal);
      this.dioramas.setGoalScreenText(ui.goal);
    }
    if (frameState.goalPlantedTs !== this.lastGoalPlantTs && frameState.goalPlantedTs > 0) {
      this.lastGoalPlantTs = frameState.goalPlantedTs;
      this.pathWorld.heroFlag.triggerPlant();
      this.pathWorld.summitFlag.triggerPlant();
    }

    // 3. Posição e orientação do Muse ao longo da curva 3D
    const tCurve = THREE.MathUtils.clamp(frameState.pVis * 0.985 + 0.004, 0.002, 0.992);
    this.pathWorld.curve.getPointAt(tCurve, this.tmpPos);
    this.pathWorld.curve.getTangentAt(tCurve, this.tmpTan).normalize();

    this.muse.root.position.copy(this.tmpPos);

    // Na Estação 1 (Hero), Estação 5 (Portão) e Estação 10 (Chegada), Muse vira levemente para o visitante
    const pathYaw = Math.atan2(this.tmpTan.x, this.tmpTan.z);
    const faceCameraYaw = Math.atan2(
      this.camera.position.x - this.tmpPos.x,
      this.camera.position.z - this.tmpPos.z
    );
    const faceBlend =
      station.id === 'hero' && frameState.pVis < 0.04
        ? 0.92
        : station.id === 'control' && ui.gateDecision === 'pending'
          ? 0.85
          : station.id === 'arrival'
            ? 0.9
            : 0.0;
    const desiredYaw = lerpAngle(pathYaw, faceCameraYaw, faceBlend);
    this.muse.root.rotation.y = lerpAngle(this.muse.root.rotation.y, desiredYaw, Math.min(1, dt * 6));

    const worldSpeed = speedP * this.pathWorld.totalLength;
    const distance = frameState.pVis * this.pathWorld.totalLength;
    const idleSeconds = (now - (frameState.lastScrollTs || now)) / 1000;
    const footerIdleSeconds = frameState.pVis > 0.95 ? idleSeconds : 0;

    this.muse.update({
      dt,
      elapsed: this.elapsed,
      distance,
      speed: worldSpeed,
      nightFactor: frameState.night,
      cursorX: frameState.cursorX,
      cursorY: frameState.cursorY,
      cursorActive: now - frameState.lastCursorMoveTs < 4500,
      typingGoal: frameState.typingGoal,
      hoveringCta: frameState.hoveringCta,
      stationId: station.id,
      idleSeconds,
      footerIdleSeconds,
      celebratingSmall: now - frameState.celebrateSmallTs < 1100,
      celebratingBig: now - frameState.celebrateBigTs < 1500,
      vmTakeover: ui.vmTakeover,
      gatePending: ui.gateDecision === 'pending',
      onStep: (stepIdx, isMoonwalk) => soundEngine.triggerStep(stepIdx, isMoonwalk),
    });

    // 4. Atualiza caminho, pegadas (acendem na Estação 5) e dioramas
    const auditHighlight = station.id === 'control' ? 1 : 0;
    this.pathWorld.update(frameState.pVis, this.elapsed, frameState.night, auditHighlight, dt);

    this.dioramas.update({
      pVis: frameState.pVis,
      elapsed: this.elapsed,
      dt,
      nightFactor: frameState.night,
      gateDecision: ui.gateDecision,
      vmTakeover: ui.vmTakeover,
      permissions: ui.permissions,
      hoveredDoor: ui.hoveredDoor,
      celebratingBig: now - frameState.celebrateBigTs < 1600,
    });

    // 5. Câmera isométrica-suave acompanhando o Muse na diagonal
    const isMobile = window.innerWidth < 860;
    const [ox, oy, oz] = station.cameraOffset;
    // Em desktop, desloca o alvo um pouco à esquerda para que o Muse apareça no lado direito atrás do H1!
    const heroRightShift = station.id === 'hero' && !isMobile ? -0.95 : 0;
    const mobileLift = isMobile ? -0.35 : 0;

    this.tmpCamGoal.set(
      this.tmpPos.x + ox * (isMobile ? 0.85 : 1),
      this.tmpPos.y + oy + (isMobile ? 0.45 : 0),
      this.tmpPos.z + oz * (isMobile ? 1.15 : 1)
    );
    this.tmpLookGoal.set(
      this.tmpPos.x + this.tmpTan.x * 0.45 + heroRightShift,
      this.tmpPos.y + 0.68 + mobileLift,
      this.tmpPos.z + this.tmpTan.z * 0.45
    );

    const camDamp = 1 - Math.exp(-5.5 * dt);
    this.camPosCur.lerp(this.tmpCamGoal, camDamp);
    this.camTargetCur.lerp(this.tmpLookGoal, 1 - Math.exp(-7.5 * dt));

    this.camera.position.copy(this.camPosCur);
    this.camera.lookAt(this.camTargetCur);

    // Gravidade diagonal extra (+4 deg) na estação dos balões
    const targetTilt = ((station.extraTiltDeg ?? 0) * Math.PI) / 180;
    this.camera.rotation.z += targetTilt;

    // FOV suave por estação
    this.camera.fov += (station.cameraFov - this.camera.fov) * Math.min(1, dt * 4);
    this.camera.updateProjectionMatrix();

    // 6. Iluminação e céu por fase do dia
    const night = frameState.night;
    const sunsetBand = Math.max(0, 1 - Math.abs(frameState.pVis - 0.54) / 0.12);
    this.curBg.copy(this.dayBg).lerp(this.sunsetBg, sunsetBand * 0.85).lerp(this.nightBg, night);
    this.scene.background = this.curBg;
    this.fog.color.copy(this.curBg);

    this.keyLight.position.set(this.tmpPos.x - 7, this.tmpPos.y + 12, this.tmpPos.z + 9);
    this.keyLight.target.position.copy(this.tmpPos);
    this.keyLight.intensity = THREE.MathUtils.lerp(1.65, 0.62, night);
    this.keyLight.color.set('#FFF3E0').lerp(new THREE.Color('#8AB4F8'), night);
    this.hemiLight.intensity = THREE.MathUtils.lerp(0.95, 0.48, night);

    this.fillLight.position.set(this.tmpPos.x + 0.8, this.tmpPos.y + 1.8, this.tmpPos.z + 1.2);
    this.fillLight.intensity = 0.25 + night * 1.45;
    (this.stars.material as THREE.PointsMaterial).opacity = night * 0.9;

    // 7. Projeção 3D -> 2D das mãos do Muse (âncora do portão)
    this.muse.handAnchor.getWorldPosition(this.tmpAnchor).project(this.camera);
    frameState.gateAnchorX = (this.tmpAnchor.x * 0.5 + 0.5) * window.innerWidth;
    frameState.gateAnchorY = (-this.tmpAnchor.y * 0.5 + 0.5) * window.innerHeight;
    frameState.gateAnchorVisible = station.id === 'control';

    // 8. Render + Telemetria adaptativa
    this.renderer.render(this.scene, this.camera);

    if (!passoStore.getState().webglReady) {
      passoStore.setWebglReady(true);
    }

    this.frameTimes.push(dt * 1000);
    if (this.frameTimes.length >= 60) {
      const avgMs = this.frameTimes.reduce((a, b) => a + b, 0) / this.frameTimes.length;
      frameState.fps = Math.round(1000 / Math.max(1, avgMs));
      frameState.drawCalls = this.renderer.info.render.calls;
      frameState.triangles = this.renderer.info.render.triangles;
      this.frameTimes.length = 0;

      // Resolução adaptativa: se frame > 24ms, reduz DPR suavemente
      if (avgMs > 24 && this.currentDpr > 1) {
        this.currentDpr = Math.max(1, this.currentDpr - 0.25);
        this.renderer.setPixelRatio(this.currentDpr);
      }
    }
  };

  public dispose() {
    this.stop();
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('pointermove', this.onPointerMove);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost);
    this.muse.dispose();
    this.pathWorld.dispose();
    this.renderer.dispose();
  }
}

function lerpAngle(a: number, b: number, t: number): number {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}
