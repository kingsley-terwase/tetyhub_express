import { KF_ID } from "./data";

if (typeof document !== "undefined" && !document.getElementById(KF_ID)) {
  const s = document.createElement("style");
  s.id = KF_ID;
  s.textContent = `
    @keyframes otl-pop    { 0%{transform:scale(0);opacity:0} 70%{transform:scale(1.25)} 100%{transform:scale(1);opacity:1} }
    @keyframes otl-fill   { from{width:0} to{width:100%} }
    @keyframes otl-pulse  { 0%,100%{box-shadow:0 0 0 0 currentColor} 60%{box-shadow:0 0 0 7px transparent} }
    @keyframes otl-fadeUp { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
  `;
  document.head.appendChild(s);
}

export { default as OrderTimeline } from "./OrderTimeline";
