import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Renders children only once the placeholder is within `rootMargin` of the
 * viewport. Keeps heavy 3D/scroll sections out of the first-load work.
 */
export function LazySection({
  children,
  minHeight = "70vh",
  rootMargin = "600px 0px",
  placeholder,
}: {
  children: ReactNode;
  minHeight?: string;
  rootMargin?: string;
  placeholder?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible, rootMargin]);

  const fallback = placeholder ?? <div style={{ minHeight }} />;

  return (
    <div ref={ref} style={visible ? undefined : { minHeight }}>
      {visible ? <Suspense fallback={fallback}>{children}</Suspense> : fallback}
    </div>
  );
}

