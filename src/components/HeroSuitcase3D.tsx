import { useEffect, useRef, useState } from 'react';
import type * as ThreeTypes from 'three';
import { useI18n } from '../i18n/I18nContext';

export function HeroSuitcase3D() {
  const { t } = useI18n();
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);
  const [is3d, setIs3d] = useState(false);

  // Lazy-load Three.js so first paint is instant and non-home routes skip WebGL bundle
  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;
    if (getComputedStyle(box).display === 'none') return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;
    let rafId = 0;
    let renderer: ThreeTypes.WebGLRenderer | null = null;
    let pmrem: ThreeTypes.PMREMGenerator | null = null;
    let envRT: ThreeTypes.WebGLRenderTarget | null = null;
    let io: IntersectionObserver | null = null;
    let onResize: (() => void) | null = null;
    let onPointerMove: ((e: PointerEvent) => void) | null = null;

    (async () => {
      try {
        const [THREE, { GLTFLoader }, { RoomEnvironment }, { MeshoptDecoder }] = await Promise.all([
          import('three'),
          import('three/examples/jsm/loaders/GLTFLoader.js'),
          import('three/examples/jsm/environments/RoomEnvironment.js'),
          import('three/examples/jsm/libs/meshopt_decoder.module.js'),
        ]);
        if (disposed) return;

        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.92;

        const scene = new THREE.Scene();
        pmrem = new THREE.PMREMGenerator(renderer);
        const roomEnv = new RoomEnvironment();
        envRT = pmrem.fromScene(roomEnv, 0.04);
        scene.environment = envRT.texture;
        roomEnv.dispose();

        const key = new THREE.DirectionalLight(0xffffff, 2.2);
        key.position.set(-2, 3, 3);
        scene.add(key);

        const rim = new THREE.DirectionalLight(0xffc2a8, 1.6);
        rim.position.set(3, 1, -2);
        scene.add(rim);

        scene.add(new THREE.HemisphereLight(0xe9dcff, 0x2a1060, 0.6));

        const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 50);
        const pivot = new THREE.Group();
        const floaty = new THREE.Group();
        pivot.rotation.order = 'ZYX';
        floaty.add(pivot);
        scene.add(floaty);

        const loader = new GLTFLoader();
        loader.setMeshoptDecoder(MeshoptDecoder);
        loader.load(
          '/assets/suitcase.glb',
          (gltf) => {
            if (disposed || !renderer) return;
            const model = gltf.scene;
            model.traverse((obj) => {
              if ((obj as ThreeTypes.Mesh).isMesh) {
                const mat = (obj as ThreeTypes.Mesh).material as ThreeTypes.MeshStandardMaterial;
                if (mat && 'envMapIntensity' in mat) {
                  mat.envMapIntensity = 0.85;
                }
              }
            });

            const bounds = new THREE.Box3().setFromObject(model);
            const center = bounds.getCenter(new THREE.Vector3());
            const size = bounds.getSize(new THREE.Vector3());
            model.position.sub(center);
            pivot.add(model);

            const r = size.length() / 2;
            camera.position.set(0, 0, (r / Math.sin(THREE.MathUtils.degToRad(15))) * 1.24);
            camera.lookAt(0, 0, 0);

            const base = { x: -0.18, y: 2.09, z: 0.36 };
            const yOff = -r * 0.07;
            let tx = 0;
            let ty = 0;
            let cx = 0;
            let cy = 0;
            const t0 = performance.now();
            let visible = true;

            onResize = () => {
              if (!box || !renderer) return;
              const w = box.clientWidth;
              const h = box.clientHeight;
              if (!w || !h) return;
              renderer.setSize(w, h, false);
              camera.aspect = w / h;
              camera.updateProjectionMatrix();
            };
            onResize();
            window.addEventListener('resize', onResize);

            if (window.matchMedia('(hover: hover)').matches) {
              onPointerMove = (e: PointerEvent) => {
                tx = -(e.clientX / window.innerWidth - 0.5) * 2;
                ty = (e.clientY / window.innerHeight - 0.5) * 2;
              };
              window.addEventListener('pointermove', onPointerMove, { passive: true });
            }

            io = new IntersectionObserver((entries) => {
              visible = entries[0]?.isIntersecting ?? true;
            });
            io.observe(box);

            const activeRenderer = renderer;
            const tick = (now: number) => {
              if (disposed) return;
              rafId = requestAnimationFrame(tick);
              if (!visible) return;
              const elapsed = (now - t0) / 1000;
              cx += (tx - cx) * 0.06;
              cy += (ty - cy) * 0.06;
              const idle = reduce ? 0 : Math.sin(elapsed * 0.6) * 0.12;
              pivot.rotation.set(base.x + cy * 0.22, base.y + cx * 0.5 + idle, base.z + cx * 0.06);
              floaty.position.y = yOff + (reduce ? 0 : Math.sin(elapsed * 1.05) * 0.012);
              activeRenderer.render(scene, camera);
            };

            rafId = requestAnimationFrame(tick);
            setIs3d(true);
          },
          undefined,
          () => {
            // Keep 2D fallback silently if model fails
          },
        );
      } catch {
        // Keep 2D fallback if WebGL is unavailable
      }
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      io?.disconnect();
      if (onResize) window.removeEventListener('resize', onResize);
      if (onPointerMove) window.removeEventListener('pointermove', onPointerMove);
      envRT?.dispose();
      pmrem?.dispose();
      renderer?.dispose();
    };
  }, []);

  // 2D fallback interactive tilt when 3D WebGL is not active
  useEffect(() => {
    if (is3d) return;
    const tilt = tiltRef.current;
    const shine = shineRef.current;
    if (!tilt || !shine) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover)').matches
    ) {
      return;
    }

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;

    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      tilt.style.transform = `translate3d(${cx * -18}px,${cy * -12}px,0) rotateY(${cx * 22}deg) rotateX(${cy * -16}deg)`;
      shine.style.setProperty('--gx', `${35 + cx * -30}%`);
      shine.style.setProperty('--gy', `${25 + cy * -25}%`);
      raf = Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [is3d]);

  return (
    <div
      ref={boxRef}
      className={is3d ? 'suitcase is3d' : 'suitcase'}
      id="suitcase"
      role="img"
      aria-label={t('Purple hard-shell suitcase')}
    >
      <canvas ref={canvasRef} id="sc3d" aria-hidden="true" />
      <div className="sc-tilt" ref={tiltRef}>
        <div className="sc-float">
          <div className="sc-body">
            <div className="sc-img" />
            <div className="sc-shine" ref={shineRef} />
          </div>
        </div>
      </div>
    </div>
  );
}
