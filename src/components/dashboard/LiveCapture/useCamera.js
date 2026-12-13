import { useCallback, useEffect, useRef, useState } from "react";

const explain = (e) => {
  if (!window.isSecureContext) return "The camera only works on a secure (https) connection.";
  switch (e?.name) {
    case "NotAllowedError": case "SecurityError": return "Camera access is blocked. Allow it from the lock icon in your browser's address bar, then try again.";
    case "NotFoundError": case "OverconstrainedError": return "We could not find a camera on this device.";
    case "NotReadableError": return "Another app is using your camera. Close it and try again.";
    default: return "We could not start your camera. Please try again.";
  }
};

/** Opens the device camera on mount and releases it on unmount. Capture only — there is no file picker anywhere. */
export function useCamera(facing) {
  const video = useRef(null);
  const stream = useRef(null);
  const [state, setState] = useState({ status: "starting", error: "" });
  const [cameras, setCameras] = useState(1);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let dead = false;
    const stop = () => { stream.current?.getTracks().forEach((t) => t.stop()); stream.current = null; };
    (async () => {
      setState({ status: "starting", error: "" });
      if (!navigator.mediaDevices?.getUserMedia) return setState({ status: "error", error: explain() });
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: facing }, width: { ideal: 1280 }, height: { ideal: 960 } } });
        if (dead) return s.getTracks().forEach((t) => t.stop());
        stream.current = s;
        video.current.srcObject = s;
        await video.current.play().catch(() => {});
        setCameras((await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === "videoinput").length || 1);
        setState({ status: "live", error: "" });
      } catch (e) { if (!dead) setState({ status: "error", error: explain(e) }); }
    })();
    return () => { dead = true; stop(); };
  }, [facing, attempt]);

  /** Grab the current frame as a JPEG data URL (un-mirrored, max 1280px) plus a rough brightness score. */
  const snap = useCallback(() => {
    const v = video.current;
    if (!v?.videoWidth) return null;
    const k = Math.min(1, 1280 / Math.max(v.videoWidth, v.videoHeight));
    const c = document.createElement("canvas");
    c.width = Math.round(v.videoWidth * k); c.height = Math.round(v.videoHeight * k);
    const ctx = c.getContext("2d");
    ctx.drawImage(v, 0, 0, c.width, c.height);
    const px = ctx.getImageData(0, 0, c.width, c.height, { colorSpace: "srgb" }).data;
    let sum = 0, n = 0;
    for (let i = 0; i < px.length; i += 160) { sum += px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11; n++; }
    return { dataUrl: c.toDataURL("image/jpeg", 0.88), brightness: sum / n };
  }, []);

  return [video, { ...state, cameras, snap, retry: () => setAttempt((n) => n + 1) }];
}
