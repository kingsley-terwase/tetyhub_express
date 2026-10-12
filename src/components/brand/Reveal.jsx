import { Box } from "@mui/material";
import { useEffect, useRef, useState } from "react";

/** Fade-up on scroll. Honors prefers-reduced-motion (see index.css .reveal-el). */
export default function Reveal({ children, delay = 0, sx, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      {...rest}
      className={`reveal-el ${visible ? "is-visible" : ""}`}
      sx={{ animationDelay: `${delay}ms`, ...sx }}
    >
      {children}
    </Box>
  );
}
