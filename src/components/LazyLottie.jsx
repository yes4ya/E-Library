import { useEffect, useRef, useState } from "react";

/**
 * Memuat lottie-react + file JSON animasi hanya ketika elemen mendekati layar,
 * supaya bundle awal tetap ringan.
 */
export function LazyLottie({ load, className = "", speed = 1.3 }) {
  const ref = useRef(null);
  const lottieRef = useRef(null);
  const [state, setState] = useState(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const [{ default: Lottie }, data] = await Promise.all([import("lottie-react"), load()]);
        if (!cancelled) setState({ Lottie, data: data.default ?? data });
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [load]);

  return (
    <div ref={ref} className={className}>
      {state ? (
        <state.Lottie
          lottieRef={lottieRef}
          animationData={state.data}
          loop
          autoplay
          onDOMLoaded={() => lottieRef.current?.setSpeed(speed)}
        />
      ) : (
        <div className="aspect-square w-full animate-pulse rounded-full bg-primary-50" />
      )}
    </div>
  );
}
