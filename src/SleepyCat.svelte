<svg class="sleepy" viewBox="0 0 230 130" aria-hidden="true">
  <g class="zzz" font-family="Caveat, cursive" font-weight="700" fill="#cfe0f3">
    <text class="z z1" x="40" y="36" font-size="22">z</text>
    <text class="z z2" x="54" y="22" font-size="28">z</text>
    <text class="z z3" x="72" y="8" font-size="34">Z</text>
  </g>

  <path d="M192 108C226 110 226 78 204 74" fill="none" stroke="#2b3a67" stroke-width="18" stroke-linecap="round" />
  <path d="M192 108C226 110 226 78 204 74" fill="none" stroke="#e8b57c" stroke-width="12" stroke-linecap="round" />

  <g class="loaf">
    <ellipse cx="118" cy="92" rx="88" ry="34" fill="#e8b57c" stroke="#2b3a67" stroke-width="3" />
    <path d="M120 60C124 70 122 78 118 84M146 62C150 72 148 80 144 86M96 62C100 70 98 78 94 84" stroke="#c98f55" stroke-width="4.5" stroke-linecap="round" fill="none" />
  </g>

  <g>
    <path d="M30 80L26 50L54 66Z" fill="#e8b57c" stroke="#2b3a67" stroke-width="3" stroke-linejoin="round" />
    <path d="M32 72L31 56L46 66Z" fill="#f5a9c0" />
    <path d="M78 68L92 50L90 82Z" fill="#e8b57c" stroke="#2b3a67" stroke-width="3" stroke-linejoin="round" />
    <path d="M82 68L89 58L88 74Z" fill="#f5a9c0" />
    <ellipse cx="56" cy="92" rx="35" ry="28" fill="#e8b57c" stroke="#2b3a67" stroke-width="3" />
    <ellipse cx="56" cy="102" rx="14" ry="9" fill="#f8e0bf" />
    <path d="M38 90Q44 96 50 90M62 90Q68 96 74 90" fill="none" stroke="#2b3a67" stroke-width="3" stroke-linecap="round" />
    <path d="M52 98H60L56 103Z" fill="#ff8fb1" stroke="#2b3a67" stroke-width="2" stroke-linejoin="round" />
    <ellipse cx="34" cy="100" rx="7" ry="4" fill="#ff8fb1" opacity=".55" />
    <ellipse cx="78" cy="100" rx="7" ry="4" fill="#ff8fb1" opacity=".55" />
  </g>
</svg>

<style>
  .sleepy {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }
  .loaf {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: breathe 3.6s ease-in-out infinite;
  }
  .z {
    opacity: 0;
    animation: float-z 4.2s ease-in-out infinite;
  }
  .z2 { animation-delay: 0.9s; }
  .z3 { animation-delay: 1.8s; }

  @keyframes breathe {
    0%, 100% { transform: scale(1, 1); }
    50% { transform: scale(1.015, 1.06); }
  }
  @keyframes float-z {
    0% { opacity: 0; transform: translate(0, 10px); }
    30% { opacity: 1; }
    100% { opacity: 0; transform: translate(10px, -14px); }
  }

  @media (prefers-reduced-motion: reduce) {
    .loaf, .z { animation: none; }
    .z { opacity: 1; }
  }
</style>
