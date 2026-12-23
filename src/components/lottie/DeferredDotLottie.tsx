"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import Image from "@/components/ui/ZoomImage";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import type { DotLottie } from "@lottiefiles/dotlottie-react";
import { initializeLottie, warnOnce } from "./runtime";

type LottieData = ArrayBuffer | Record<string, unknown>;

// One download per file for the whole visit. The player gets the bytes instead of a URL, so
// unmounting it (page change, hot reload) never aborts a fetch: dotlottie-web logs every aborted
// fetch as "Failed to load animation data from URL ... AbortError".
const lottieCache = new Map<string, Promise<LottieData>>();
const failedPlayers = new Set<string>();

function loadLottie(src: string): Promise<LottieData> {
  let pending = lottieCache.get(src);
  if (!pending) {
    pending = fetch(src, { signal: AbortSignal.timeout(15000) }).then((res) => {
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      return src.endsWith(".json") ? res.json() : res.arrayBuffer();
    });
    // Keep failures cached as well, so a later mount cannot restart a failed request.
    lottieCache.set(src, pending);
  }
  return pending;
}

export interface DeferredDotLottieProps {
  src: string;
  loop?: boolean;
  className?: string;
  containerClassName?: string;
  fallbackImage?: string;
  fallbackAlt?: string;
  fallbackClassName?: string;
  isActive?: boolean;
  threshold?: number;
  rootMargin?: string;
  onDurationMeasured?: (dur: number) => void;
  /** Called once the player has loaded and can draw frames (so a caller's own placeholder can go). */
  onReady?: () => void;
  dotLottieRefCallback?: (instance: DotLottie | null) => void;
  /** Cap on the canvas pixel ratio. The player draws in software on the main thread, so every extra pixel costs scroll smoothness. */
  maxDpr?: number;
}

export function DeferredDotLottie({
  src,
  loop = true,
  className = "w-full h-full object-contain",
  containerClassName = "w-full h-full relative flex items-center justify-center",
  fallbackImage = "/images/new8.webp",
  fallbackAlt = "Animation preview",
  fallbackClassName = "object-contain",
  isActive = true,
  threshold = 0.15,
  rootMargin = "50px",
  onDurationMeasured,
  onReady,
  dotLottieRefCallback,
  maxDpr = 1.5,
}: DeferredDotLottieProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dotLottieRef = useRef<DotLottie | null>(null);
  const [readySrc, setReadySrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [loaded, setLoaded] = useState<{ src: string; data: LottieData } | null>(null);
  const isInViewRef = useRef(false);
  const listenersRef = useRef<(() => void) | null>(null);
  const callbacksRef = useRef({ isActive, onDurationMeasured, onReady, dotLottieRefCallback });

  useEffect(() => {
    callbacksRef.current = { isActive, onDurationMeasured, onReady, dotLottieRefCallback };
  }, [isActive, onDurationMeasured, onReady, dotLottieRefCallback]);

  useEffect(() => {
    let cancelled = false;
    if (failedPlayers.has(src)) return;
    initializeLottie()
      .then(() => loadLottie(src))
      .then((data) => {
        if (!cancelled) setLoaded({ src, data });
      })
      .catch((err) => {
        warnOnce(err);
        if (!cancelled) setFailedSrc(src);
      });
    return () => {
      cancelled = true;
    };
  }, [src]);
  const data = loaded?.src === src ? loaded.data : null;

  // The canvas is sized from its on-screen box times this ratio, so cap it (retina screens would otherwise
  // render up to 4x the pixels). Frozen while off screen.
  const renderConfig = useMemo(
    () => ({
      devicePixelRatio: Math.min(typeof window === "undefined" ? 1 : window.devicePixelRatio || 1, maxDpr),
      freezeOnOffscreen: true,
      autoResize: true,
    }),
    [maxDpr]
  );

  // Stable across playback/callback changes; detach listeners before replacing a player.
  const handleDotLottieRef = useCallback(
    (instance: DotLottie | null) => {
      if (dotLottieRef.current === instance) return;
      listenersRef.current?.();
      listenersRef.current = null;
      dotLottieRef.current = instance;
      callbacksRef.current.dotLottieRefCallback?.(instance);

      if (instance) {
        const handleLoad = () => {
          if (!instance.isLoaded) return;
          setReadySrc(src);
          callbacksRef.current.onReady?.();
          if (instance.duration > 0) {
            callbacksRef.current.onDurationMeasured?.(instance.duration);
          }

          // If already in view and active, play now
          if (isInViewRef.current && callbacksRef.current.isActive) {
            instance.play();
          } else {
            instance.pause();
          }
        };

        const handleError = (event: unknown) => {
          failedPlayers.add(src);
          setFailedSrc(src);
          setReadySrc(null);
          instance.pause();
          warnOnce(event);
        };
        instance.addEventListener("load", handleLoad);
        instance.addEventListener("loadError", handleError);
        instance.addEventListener("renderError", handleError);
        listenersRef.current = () => {
          instance.removeEventListener("load", handleLoad);
          instance.removeEventListener("loadError", handleError);
          instance.removeEventListener("renderError", handleError);
        };

        if (instance.isLoaded) {
          handleLoad();
        }
      }
    },
    [src]
  );

  // Each Lottie instance has its OWN dedicated IntersectionObserver instance
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.isIntersecting;
        isInViewRef.current = inView;

        const player = dotLottieRef.current;
        if (!player) return;

        if (inView && isActive) {
          player.play();
        } else {
          // Pause when scrolling out of view (do not destroy/recreate)
          player.pause();
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isActive, threshold, rootMargin]);

  // Handle isActive changes (e.g. card switching or tab switching)
  useEffect(() => {
    const player = dotLottieRef.current;
    if (!player) return;

    if (isActive && isInViewRef.current) {
      player.play();
    } else {
      player.pause();
    }
  }, [isActive]);

  return (
    <div ref={containerRef} className={containerClassName}>
      {/* Underlying lightweight placeholder: only shown before Lottie is ready */}
      {fallbackImage && (readySrc !== src || failedSrc === src) && (
        <div className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none">
          {/* Optimised and sized: the placeholder used to ship at full size (new8.webp, 180 KB). */}
          <Image
            src={fallbackImage}
            alt={fallbackAlt}
            fill
            sizes="(max-width: 767px) 70vw, 480px"
            className={fallbackClassName}
          />
        </div>
      )}

      {/* WASM Lottie Player initialized with autoplay: false, once its file has downloaded */}
      {data && failedSrc !== src && !failedPlayers.has(src) && (
        <DotLottieReact
          key={src}
          data={data}
          loop={loop}
          autoplay={false}
          // Draw only the animation's own frames, not one per display refresh (60-120 Hz).
          useFrameInterpolation={false}
          renderConfig={renderConfig}
          dotLottieRefCallback={handleDotLottieRef}
          className={className}
        />
      )}
    </div>
  );
}

export default DeferredDotLottie;
