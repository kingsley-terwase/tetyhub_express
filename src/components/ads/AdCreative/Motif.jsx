/** Flat, theme-coloured illustrations used as the "product" in generated creatives (no image needed). */
const POP = "var(--ad-pop)";
const INK = "var(--ad-ink)";
const DEEP = "var(--ad-a)";

const ART = {
  bag: (
    <>
      <path d="M52 76h96l10 96a10 10 0 0 1-10 11H52a10 10 0 0 1-10-11z" fill={POP} />
      <path d="M52 76h96l3.5 33h-103z" fill="#fff" opacity=".22" />
      <path d="M74 82V66a26 26 0 0 1 52 0v16" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <circle cx="100" cy="134" r="23" fill={DEEP} opacity=".92" />
      <path d="m100 121 4.6 9.4 10.4 1.5-7.5 7.3 1.8 10.3-9.3-4.9-9.3 4.9 1.8-10.3-7.5-7.3 10.4-1.5z" fill={POP} />
    </>
  ),
  phone: (
    <g transform="rotate(-8 100 100)">
      <rect x="58" y="14" width="84" height="172" rx="18" fill="#0B1B33" />
      <rect x="65" y="24" width="70" height="152" rx="12" fill="var(--ad-c)" />
      <rect x="88" y="30" width="24" height="6" rx="3" fill="#0B1B33" />
      <rect x="75" y="56" width="50" height="40" rx="9" fill={POP} />
      <rect x="75" y="106" width="50" height="7" rx="3.5" fill="#fff" opacity=".92" />
      <rect x="75" y="120" width="34" height="7" rx="3.5" fill="#fff" opacity=".6" />
      <rect x="75" y="146" width="50" height="17" rx="8.5" fill="#fff" />
    </g>
  ),
  shirt: (
    <>
      <path d="M70 26 20 54l16 36 22-11v100h84V79l22 11 16-36-50-28c-4 15-16 23-30 23S74 41 70 26z" fill={POP} />
      <path d="M70 26c4 15 16 23 30 23s26-8 30-23" fill="none" stroke={DEEP} strokeWidth="5" opacity=".45" />
      <path d="M58 128h84M58 148h84" stroke={DEEP} strokeWidth="6" opacity=".22" />
      <path d="m100 96 14 14-14 14-14-14z" fill={DEEP} opacity=".85" />
    </>
  ),
  bowl: (
    <>
      <path d="M76 72c-10-14 10-18 0-34M102 68c-10-14 10-18 0-34M128 72c-10-14 10-18 0-34" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" opacity=".85" />
      <path d="M26 96a74 74 0 0 0 148 0z" fill={POP} />
      <ellipse cx="100" cy="96" rx="74" ry="13" fill={DEEP} opacity=".55" />
      <g fill="#fff" opacity=".95"><circle cx="64" cy="94" r="5" /><circle cx="84" cy="98" r="5" /><circle cx="106" cy="93" r="5" /><circle cx="128" cy="98" r="5" /><circle cx="146" cy="93" r="4" /></g>
      <rect x="68" y="168" width="64" height="12" rx="6" fill={POP} />
    </>
  ),
  book: (
    <>
      <path d="M100 56c-18-12-44-14-70-8v100c26-6 52-4 70 8z" fill="#fff" />
      <path d="M100 56c18-12 44-14 70-8v100c-26-6-52-4-70 8z" fill="#fff" opacity=".88" />
      <path d="M30 148c26-6 52-4 70 8 18-12 44-14 70-8v14c-26-6-52-4-70 8-18-12-44-14-70-8z" fill={POP} />
      <g stroke="var(--ad-b)" strokeWidth="5" strokeLinecap="round" opacity=".35"><path d="M44 76c16-3 32-1 44 5M44 96c16-3 32-1 44 5M44 116c16-3 32-1 44 5M156 76c-16-3-32-1-44 5M156 96c-16-3-32-1-44 5M156 116c-16-3-32-1-44 5" /></g>
      <path d="M120 44v42l9-8 9 8V42z" fill={POP} />
    </>
  ),
  gift: (
    <>
      <rect x="36" y="88" width="128" height="94" rx="10" fill={POP} />
      <rect x="28" y="64" width="144" height="34" rx="10" fill={POP} />
      <rect x="28" y="64" width="144" height="34" rx="10" fill="#fff" opacity=".22" />
      <rect x="88" y="64" width="24" height="118" fill={DEEP} opacity=".88" />
      <path d="M100 64c-8-30-46-30-46-10s36 10 46 10zM100 64c8-30 46-30 46-10s-36 10-46 10z" fill={DEEP} />
      <circle cx="100" cy="62" r="9" fill={POP} />
    </>
  ),
  tools: (
    <>
      <g transform="rotate(-38 100 100)"><rect x="92" y="48" width="16" height="136" rx="8" fill={INK} opacity=".92" /><rect x="58" y="24" width="84" height="42" rx="11" fill={POP} /></g>
      <g transform="rotate(38 100 100)"><rect x="94" y="24" width="12" height="96" rx="4" fill="#DDE5F0" /><rect x="86" y="110" width="28" height="78" rx="13" fill={POP} /><rect x="86" y="134" width="28" height="9" fill={DEEP} opacity=".35" /></g>
    </>
  ),
  tag: (
    <g transform="rotate(-16 100 100)">
      <path d="M34 56h108l34 44-34 44H34a14 14 0 0 1-14-14V70a14 14 0 0 1 14-14z" fill={POP} />
      <circle cx="152" cy="100" r="9" fill={DEEP} />
      <text x="86" y="122" textAnchor="middle" fontSize="76" fontWeight="900" fill={DEEP} fontFamily="Nunito, system-ui, sans-serif">%</text>
    </g>
  ),
};

export default function Motif({ id = "bag", className }) {
  return <svg className={className} viewBox="0 0 200 200" aria-hidden="true" focusable="false">{ART[id] ?? ART.bag}</svg>;
}
