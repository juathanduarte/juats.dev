import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import type { ISceneHandle, TSceneFactory } from "../../three/types";

interface IThreeCanvasProps<TOptions> {
  /** Lazy loader for the scene module, so three.js stays out of the main bundle. */
  load: () => Promise<{ default: TSceneFactory<TOptions> }>;
  options: TOptions;
  className?: string;
  maxDpr?: number;
  children?: React.ReactNode;
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const whenIdle = (callback: () => void) => {
  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(callback, { timeout: 1200 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(callback, 250);
  return () => clearTimeout(id);
};

function ThreeCanvas<TOptions>({
  load,
  options,
  className = "",
  maxDpr = 1.75,
  children,
}: IThreeCanvasProps<TOptions>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<ISceneHandle | null>(null);
  const renderOnceRef = useRef<() => void>(() => {});
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const optionsRef = useRef(options);
  const loadRef = useRef(load);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
    handleRef.current?.setTheme(theme);
    renderOnceRef.current();
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let frameId = 0;
    let isVisible = false;
    let cleanupScene: (() => void) | undefined;
    const reducedMotion = prefersReducedMotion();

    const cancelIdle = whenIdle(async () => {
      const [{ createRenderer }, sceneModule] = await Promise.all([
        import("../../three/createRenderer"),
        loadRef.current(),
      ]);
      if (disposed) return;

      let renderer: ReturnType<typeof createRenderer>;
      try {
        renderer = createRenderer(maxDpr);
      } catch {
        // No WebGL available: keep the static frame/border only.
        return;
      }

      const canvas = renderer.domElement;
      canvas.setAttribute("aria-hidden", "true");
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.display = "block";
      container.prepend(canvas);

      let width = container.clientWidth || 1;
      let height = container.clientHeight || 1;
      renderer.setSize(width, height, false);

      let lastTime = performance.now();
      let elapsed = 0;

      const drawFrame = () => {
        const now = performance.now();
        const delta = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        if (!reducedMotion) elapsed += delta;
        handle.render(elapsed, delta);
      };

      const loop = () => {
        frameId = 0;
        if (!isVisible || document.hidden) return;
        drawFrame();
        frameId = requestAnimationFrame(loop);
      };

      const startLoop = () => {
        if (reducedMotion || frameId) return;
        lastTime = performance.now();
        frameId = requestAnimationFrame(loop);
      };

      const requestRender = () => {
        if (frameId) return;
        requestAnimationFrame(() => {
          if (!disposed) drawFrame();
        });
      };

      const handle = sceneModule.default(
        {
          renderer,
          container,
          width,
          height,
          theme: themeRef.current,
          reducedMotion,
          requestRender,
        },
        optionsRef.current
      );
      handleRef.current = handle;
      renderOnceRef.current = requestRender;

      const resizeObserver = new ResizeObserver(() => {
        const nextWidth = container.clientWidth || 1;
        const nextHeight = container.clientHeight || 1;
        if (nextWidth === width && nextHeight === height) return;
        width = nextWidth;
        height = nextHeight;
        renderer.setSize(width, height, false);
        handle.resize(width, height);
        requestRender();
      });
      resizeObserver.observe(container);

      const intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible) startLoop();
        },
        { rootMargin: "120px" }
      );
      intersectionObserver.observe(container);

      const handleVisibility = () => {
        if (!document.hidden && isVisible) startLoop();
      };
      document.addEventListener("visibilitychange", handleVisibility);

      requestRender();
      setIsReady(true);

      cleanupScene = () => {
        cancelAnimationFrame(frameId);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        document.removeEventListener("visibilitychange", handleVisibility);
        handle.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        canvas.remove();
        handleRef.current = null;
        renderOnceRef.current = () => {};
      };
    });

    return () => {
      disposed = true;
      cancelIdle();
      cleanupScene?.();
    };
  }, [maxDpr]);

  return (
    <div
      ref={containerRef}
      className={`transition-opacity duration-700 ease-out ${
        isReady ? "opacity-100" : "opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default ThreeCanvas;
