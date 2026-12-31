import { useEffect, useRef } from 'react';
import { fragmentShader, vertexShader } from './moonSea.glsl.js';
import styles from './Hero.module.css';

const START_TIME = 40; // seconds: the still frame shown when motion is off
const MIN_QUALITY = 0.5;

const motionOn = () => document.documentElement.dataset.motion !== 'off';

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

/**
 * Starts drawing the sea and returns a function that stops it. The loop runs
 * only while motion is on, the canvas is near the viewport and the tab is
 * visible; otherwise the last frame stays up.
 */
function startSea(canvas, hero) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false });
  if (!gl) return undefined; // the CSS moonrise underneath stays visible

  let program = null;
  let shaders = [];
  let buffer = null;
  let uniforms = null;
  let ready = false;
  let visible = true;
  let frame = 0;
  let lastTime = 0;
  let time = START_TIME;
  let quality = 1;
  let slowFrames = 0;
  let tooSlow = false;
  const look = { x: 0, y: 0 };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1 : 1.5) * quality;
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
  };

  const draw = () => {
    if (!ready || gl.isContextLost()) return;
    const { width, height } = canvas;
    // The layout in Hero.module.css decides where the horizon and the moon sit
    const css = getComputedStyle(canvas);
    const horizon = 1 - parseFloat(css.getPropertyValue('--horizon')) / 100;
    const moonX = parseFloat(css.getPropertyValue('--moon-x')) / 100 - 0.5;
    const moonY = parseFloat(css.getPropertyValue('--moon-y')) / 100;
    const radius = Math.min(0.075, (0.085 * width) / height);

    gl.viewport(0, 0, width, height);
    gl.uniform2f(uniforms.uResolution, width, height);
    gl.uniform1f(uniforms.uTime, time);
    gl.uniform1f(uniforms.uHorizon, horizon);
    gl.uniform2f(uniforms.uMoon, (moonX * width) / height, moonY);
    gl.uniform1f(uniforms.uMoonRadius, radius);
    gl.uniform2f(uniforms.uLook, look.x, look.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.dataset.ready = 'true';
  };

  const tick = (now) => {
    const elapsed = lastTime ? now - lastTime : 16;
    lastTime = now;
    time += Math.min(elapsed, 100) / 1000;

    // Drop the resolution when frames run late; if that is not enough, hold still
    if (elapsed < 250) slowFrames = elapsed > 26 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames > 30) {
      slowFrames = 0;
      if (quality > MIN_QUALITY) {
        quality = Math.max(MIN_QUALITY, quality * 0.75);
        resize();
      } else if (elapsed > 60) {
        tooSlow = true;
      }
    }

    const ease = 1 - Math.exp(-elapsed / 500);
    look.x += ((parseFloat(hero?.style.getPropertyValue('--px')) || 0) - look.x) * ease;
    look.y += ((parseFloat(hero?.style.getPropertyValue('--py')) || 0) - look.y) * ease;

    draw();
    frame = tooSlow ? 0 : requestAnimationFrame(tick);
  };

  const update = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    if (ready && visible && !tooSlow && !document.hidden && motionOn()) frame = requestAnimationFrame(tick);
  };

  let compileCheck = 0;

  const release = () => {
    clearTimeout(compileCheck);
    ready = false;
    shaders.forEach((shader) => gl.deleteShader(shader));
    gl.deleteProgram(program);
    gl.deleteBuffer(buffer);
  };

  const finish = () => {
    if (gl.isContextLost()) return;
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('Moonlit sea: shader failed, showing the still background.', ...shaders.map((s) => gl.getShaderInfoLog(s)));
      return;
    }
    gl.useProgram(program);
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    uniforms = Object.fromEntries(
      ['uResolution', 'uTime', 'uHorizon', 'uMoon', 'uMoonRadius', 'uLook'].map((name) => [
        name,
        gl.getUniformLocation(program, name),
      ]),
    );
    ready = true;
    resize();
    draw();
    update();
  };

  const build = () => {
    shaders = [
      createShader(gl, gl.VERTEX_SHADER, vertexShader),
      createShader(gl, gl.FRAGMENT_SHADER, fragmentShader),
    ];
    program = gl.createProgram();
    shaders.forEach((shader) => gl.attachShader(program, shader));
    gl.linkProgram(program);

    // Where supported, wait for the compiler without blocking the page
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    const check = () => {
      if (parallel && !gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
        compileCheck = setTimeout(check, 30);
      } else {
        finish();
      }
    };
    check();
  };

  const onLost = (event) => {
    event.preventDefault(); // allows the context to be restored
    clearTimeout(compileCheck);
    ready = false;
    delete canvas.dataset.ready;
    update();
  };

  const sizeObserver = new ResizeObserver(() => {
    resize();
    draw();
  });
  const viewObserver = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      update();
    },
    { rootMargin: '100px' },
  );
  const motionObserver = new MutationObserver(update);

  sizeObserver.observe(canvas);
  viewObserver.observe(canvas);
  motionObserver.observe(document.documentElement, { attributeFilter: ['data-motion'] });
  document.addEventListener('visibilitychange', update);
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', build);
  build();

  return () => {
    cancelAnimationFrame(frame);
    sizeObserver.disconnect();
    viewObserver.disconnect();
    motionObserver.disconnect();
    document.removeEventListener('visibilitychange', update);
    canvas.removeEventListener('webglcontextlost', onLost);
    canvas.removeEventListener('webglcontextrestored', build);
    release(); // the context itself is kept: StrictMode mounts the same canvas twice
  };
}

/** Decorative moonlit sea. A CSS moonrise sits underneath as the fallback. */
export default function MoonSea({ heroRef }) {
  const canvasRef = useRef(null);

  useEffect(() => startSea(canvasRef.current, heroRef.current), [heroRef]);

  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.stillMoon} />
      <div className={styles.stillSea} />
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
