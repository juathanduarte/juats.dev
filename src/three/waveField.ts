import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
} from "three";
import { getPalette, type TSceneFactory, type TSceneTheme } from "./types";

const COLUMNS = 220;
const ROWS = 26;
const SPAN_X = 40;
const SPAN_Z = 6;

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uSize;
  uniform float uPixelRatio;
  varying float vHeight;
  varying float vEdge;

  void main() {
    vec3 p = position;
    float wave = sin(p.x * 0.55 + uTime * 0.6 + uScroll * 4.0) * 0.28
      + sin(p.z * 1.1 + p.x * 0.25 + uTime * 0.45 - uScroll * 2.0) * 0.16;
    p.y += wave;
    vHeight = wave;
    vEdge = (1.0 - smoothstep(9.0, 19.0, abs(p.x)))
      * (1.0 - smoothstep(1.6, 3.0, abs(p.z)));

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uSize * uPixelRatio * (6.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uAccent;
  uniform float uBaseAlpha;
  varying float vHeight;
  varying float vEdge;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float crest = smoothstep(0.2, 0.42, vHeight);
    vec3 color = mix(uBase, uAccent, crest);
    float alpha = (1.0 - smoothstep(0.3, 0.5, d)) * vEdge
      * mix(uBaseAlpha, 1.0, crest);
    gl_FragColor = vec4(color, alpha);
  }
`;

const waveField: TSceneFactory<undefined> = (ctx) => {
  const { renderer, container, reducedMotion } = ctx;
  const scene = new Scene();
  const camera = new PerspectiveCamera(30, ctx.width / ctx.height, 0.1, 60);
  camera.position.set(0, 1.8, 7.5);
  camera.lookAt(0, 0, 0);

  const positions: number[] = [];
  for (let row = 0; row < ROWS; row++) {
    for (let column = 0; column < COLUMNS; column++) {
      positions.push(
        (column / (COLUMNS - 1) - 0.5) * SPAN_X,
        0,
        (row / (ROWS - 1) - 0.5) * SPAN_Z
      );
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));

  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uSize: { value: 3.2 },
      uPixelRatio: { value: renderer.getPixelRatio() },
      uBase: { value: new Color() },
      uAccent: { value: new Color() },
      uBaseAlpha: { value: 0.5 },
    },
  });
  scene.add(new Points(geometry, material));

  const applyTheme = (theme: TSceneTheme) => {
    const palette = getPalette(theme);
    material.uniforms.uBase.value = new Color(palette.muted);
    material.uniforms.uAccent.value = new Color(palette.accent);
    material.uniforms.uBaseAlpha.value = theme === "dark" ? 0.45 : 0.7;
  };
  applyTheme(ctx.theme);

  let scroll = 0;

  return {
    render: (elapsed, delta) => {
      const rect = container.getBoundingClientRect();
      const target = (rect.top + rect.height / 2) / window.innerHeight;
      scroll = reducedMotion
        ? target
        : scroll + (target - scroll) * Math.min(delta * 4, 1);
      material.uniforms.uTime.value = elapsed;
      material.uniforms.uScroll.value = scroll;
      renderer.render(scene, camera);
    },
    resize: (width, height) => {
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    },
    setTheme: applyTheme,
    dispose: () => {
      geometry.dispose();
      material.dispose();
    },
  };
};

export default waveField;
