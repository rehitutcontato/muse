import * as THREE from 'three';
import type { Tier } from '@/lib/scroll/store';

export interface FurSystem {
  group: THREE.Group;
  update: (windVec: THREE.Vector3, nightFactor: number) => void;
  dispose: () => void;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uShellIndex;
  uniform float uShellLength;
  uniform vec3 uWind;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vShell;

  void main() {
    vUv = uv;
    vShell = uShellIndex;

    // Curvatura natural da gravidade + vento proporcional ao quadrado da altura do fio
    float bend = uShellIndex * uShellIndex;
    vec3 displaced = position + normal * (uShellIndex * uShellLength);
    displaced += uWind * (bend * 0.055);
    displaced.y -= bend * 0.012;

    vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uShellIndex;
  uniform float uNight;
  uniform vec3 uColorRoot;
  uniform vec3 uColorBase;
  uniform vec3 uColorTip;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vShell;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    // Grade de fios densa e orgânica
    vec2 grid = vUv * vec2(135.0, 95.0);
    vec2 cell = floor(grid);
    vec2 local = fract(grid) - 0.5;
    float h = hash(cell);
    float dist = length(local);

    // Afina o fio na ponta (shell mais externo)
    float radius = mix(0.49, 0.14, uShellIndex);
    if (dist > radius || h < uShellIndex * 0.82) discard;

    // Iluminação suave de estúdio + rim light quente/frio conforme dia/noite
    vec3 lightDir = normalize(vec3(0.45, 0.82, 0.55));
    float ndl = clamp(dot(vNormalW, lightDir) * 0.5 + 0.5, 0.0, 1.0);
    float rim = pow(1.0 - max(dot(vNormalW, vViewDir), 0.0), 2.4);

    vec3 furColor = mix(uColorRoot, uColorBase, smoothstep(0.0, 0.55, vShell));
    furColor = mix(furColor, uColorTip, smoothstep(0.5, 1.0, vShell));

    vec3 rimTint = mix(vec3(1.0, 0.96, 0.90), vec3(0.45, 0.72, 1.0), uNight);
    vec3 lit = furColor * mix(0.68, 1.06, ndl) + rimTint * rim * (0.24 * vShell);

    // Escurecimento leve noturno mantendo legibilidade da pelúcia
    lit *= mix(1.0, 0.76, uNight);

    gl_FragColor = vec4(lit, 1.0);
  }
`;

/**
 * Cria o sistema de pelúcia macia em 3 níveis (Shell Texturing no Alto/Médio,
 * material Plush com sheen no Baixo) conforme seção 9.5 do PRD.
 */
export function createFurShells(baseGeometry: THREE.BufferGeometry, tier: Tier): FurSystem {
  const group = new THREE.Group();
  const materials: THREE.ShaderMaterial[] = [];

  const shellCount = tier === 'high' ? 14 : tier === 'mid' ? 7 : 0;
  const shellLength = 0.042;

  for (let i = 1; i <= shellCount; i++) {
    const t = i / shellCount;
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: false,
      depthWrite: true,
      uniforms: {
        uShellIndex: { value: t },
        uShellLength: { value: shellLength },
        uWind: { value: new THREE.Vector3() },
        uNight: { value: 0 },
        uColorRoot: { value: new THREE.Color('#B89F84') },
        uColorBase: { value: new THREE.Color('#E6D3BC') },
        uColorTip: { value: new THREE.Color('#F5EBDD') },
      },
    });
    const mesh = new THREE.Mesh(baseGeometry, mat);
    mesh.renderOrder = i;
    group.add(mesh);
    materials.push(mat);
  }

  return {
    group,
    update(windVec: THREE.Vector3, nightFactor: number) {
      for (let i = 0; i < materials.length; i++) {
        materials[i].uniforms.uWind.value.copy(windVec);
        materials[i].uniforms.uNight.value = nightFactor;
      }
    },
    dispose() {
      materials.forEach((m) => m.dispose());
    },
  };
}
