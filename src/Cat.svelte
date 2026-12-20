<script>
  let {
    size = 220,
    party = true,
    label = 'Pet the cat',
    phrases = ['mrrp!', 'happy birthday!', 'more pets, please', 'purrrrr...', 'snacks later?']
  } = $props();

  let svg;
  let eye = $state({ x: 0, y: 0 });
  let hearts = $state([]);
  let said = $state('');
  let squish = $state(false);
  let pets = 0;
  let nextId = 0;
  let sayTimer;

  // Pupils follow the pointer.
  $effect(() => {
    const move = (event) => {
      if (!svg) return;
      const box = svg.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height * 0.42);
      const distance = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, distance / 240) * 5;
      eye = { x: (dx / distance) * reach, y: (dy / distance) * reach };
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  });

  function pet() {
    pets += 1;
    said = phrases[(pets - 1) % phrases.length];
    const id = ++nextId;
    hearts = [...hearts.slice(-5), { id, x: Math.round(Math.random() * 80 - 40) }];
    setTimeout(() => {
      hearts = hearts.filter((heart) => heart.id !== id);
    }, 1400);

    squish = false;
    requestAnimationFrame(() => {
      squish = true;
      setTimeout(() => (squish = false), 460);
    });

    clearTimeout(sayTimer);
    sayTimer = setTimeout(() => (said = ''), 2000);
  }
</script>

<div class="cat-wrap" class:squish style="--size:{size}px">
  <span class="bubble" class:show={said} aria-live="polite">{said}</span>
  <button type="button" class="cat-button" aria-label={label} onclick={pet}>
    <svg bind:this={svg} class="cat" viewBox="0 0 240 270" aria-hidden="true" style="--ex:{eye.x}px; --ey:{eye.y}px">
      <g class="tail">
        <path d="M166 236C216 240 234 198 212 170C204 160 192 166 200 178C210 196 198 214 162 216" fill="none" stroke="#2b3a67" stroke-width="27" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M166 236C216 240 234 198 212 170C204 160 192 166 200 178C210 196 198 214 162 216" fill="none" stroke="#e8b57c" stroke-width="21" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M214 174C206 164 194 168 201 180" fill="none" stroke="#c98f55" stroke-width="9" stroke-linecap="round" />
      </g>

      <ellipse cx="120" cy="198" rx="60" ry="62" fill="#e8b57c" stroke="#2b3a67" stroke-width="3" />
      <ellipse cx="120" cy="180" rx="24" ry="28" fill="#f8e0bf" />
      <rect x="80" y="206" width="34" height="52" rx="17" fill="#f8e0bf" stroke="#2b3a67" stroke-width="3" />
      <rect x="126" y="206" width="34" height="52" rx="17" fill="#f8e0bf" stroke="#2b3a67" stroke-width="3" />
      <path d="M90 244V252M97 246V254M143 244V252M150 246V254" stroke="#c98f55" stroke-width="2.6" stroke-linecap="round" />

      <g class="ear-l">
        <path d="M66 92L60 36L108 62Z" fill="#e8b57c" stroke="#2b3a67" stroke-width="3" stroke-linejoin="round" />
        <path d="M71 80L68 48L93 64Z" fill="#f5a9c0" />
      </g>
      <g class="ear-r">
        <path d="M174 92L180 36L132 62Z" fill="#e8b57c" stroke="#2b3a67" stroke-width="3" stroke-linejoin="round" />
        <path d="M169 80L172 48L147 64Z" fill="#f5a9c0" />
      </g>

      <ellipse cx="120" cy="110" rx="62" ry="51" fill="#e8b57c" stroke="#2b3a67" stroke-width="3" />
      <path d="M120 62V80M106 64L109 80M134 64L131 80" stroke="#c98f55" stroke-width="4.5" stroke-linecap="round" />
      <ellipse cx="120" cy="128" rx="24" ry="17" fill="#f8e0bf" />

      <ellipse cx="74" cy="130" rx="11" ry="6.5" fill="#ff8fb1" opacity=".55" />
      <ellipse cx="166" cy="130" rx="11" ry="6.5" fill="#ff8fb1" opacity=".55" />

      <g class="look">
        <g class="eye">
          <ellipse cx="93" cy="110" rx="9.5" ry="12" fill="#2b3a67" />
          <circle cx="96.5" cy="105.5" r="3.6" fill="#fff" />
          <circle cx="90" cy="115" r="1.8" fill="#fff" />
        </g>
        <g class="eye">
          <ellipse cx="147" cy="110" rx="9.5" ry="12" fill="#2b3a67" />
          <circle cx="150.5" cy="105.5" r="3.6" fill="#fff" />
          <circle cx="144" cy="115" r="1.8" fill="#fff" />
        </g>
      </g>

      <path d="M113 124H127L120 132Z" fill="#ff8fb1" stroke="#2b3a67" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M120 132V137M120 137Q112 146 103 139M120 137Q128 146 137 139" fill="none" stroke="#2b3a67" stroke-width="2.8" stroke-linecap="round" />

      <g class="whiskers" stroke="#2b3a67" stroke-width="2" stroke-linecap="round" opacity=".7">
        <path d="M68 126L36 119M68 134L33 137M70 142L42 152" />
        <path d="M172 126L204 119M172 134L207 137M170 142L198 152" />
      </g>

      {#if party}
        <g class="hat">
          <g transform="rotate(-12 120 66)">
            <path d="M97 68L120 12L143 68Z" fill="#8bbcec" stroke="#2b3a67" stroke-width="3" stroke-linejoin="round" />
            <path d="M104 52H136M101 62H139" stroke="#ff8fb1" stroke-width="5" />
            <circle cx="120" cy="12" r="7.5" fill="#ff8fb1" stroke="#2b3a67" stroke-width="3" />
          </g>
        </g>
      {/if}
    </svg>
  </button>
  {#each hearts as heart (heart.id)}
    <span class="heart" style="--x:{heart.x}px" aria-hidden="true">♥</span>
  {/each}
</div>

<style>
  .cat-wrap {
    position: relative;
    width: var(--size);
    max-width: 100%;
    margin: 0 auto;
  }
  .cat-button {
    display: block;
    width: 100%;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .cat {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
    transform-origin: 50% 96%;
  }
  .squish .cat {
    animation: squish 0.46s ease-out;
  }

  .tail {
    transform-box: view-box;
    transform-origin: 166px 232px;
    animation: wag 2.6s ease-in-out infinite;
  }
  .ear-l {
    transform-box: view-box;
    transform-origin: 84px 80px;
    animation: twitch 6s ease-in-out infinite;
  }
  .ear-r {
    transform-box: view-box;
    transform-origin: 156px 80px;
    animation: twitch 6s ease-in-out 2.4s infinite reverse;
  }
  .look {
    transform: translate(var(--ex), var(--ey));
    transition: transform 0.12s ease-out;
  }
  .eye {
    transform-box: fill-box;
    transform-origin: center;
    animation: blink 5.2s infinite;
  }
  .whiskers {
    transform-box: view-box;
    transform-origin: 120px 132px;
    animation: whisk 4s ease-in-out infinite;
  }
  .hat {
    transform-box: view-box;
    transform-origin: 120px 68px;
    animation: bob 3.2s ease-in-out infinite;
  }

  .bubble {
    position: absolute;
    z-index: 3;
    top: -8px;
    right: -22px;
    padding: 7px 16px;
    border: 2.5px solid var(--ink, #2b3a67);
    border-radius: 18px;
    background: #fff;
    box-shadow: 3px 3px 0 var(--ink, #2b3a67);
    font: 700 22px/1.1 'Caveat', cursive;
    color: var(--ink, #2b3a67);
    white-space: nowrap;
    opacity: 0;
    transform: scale(0.8) translateY(8px);
    transition: opacity 0.2s, transform 0.25s cubic-bezier(0.3, 1.6, 0.5, 1);
    pointer-events: none;
  }
  .bubble::after {
    content: '';
    position: absolute;
    left: 18px;
    bottom: -9px;
    width: 14px;
    height: 14px;
    background: #fff;
    border-right: 2.5px solid var(--ink, #2b3a67);
    border-bottom: 2.5px solid var(--ink, #2b3a67);
    transform: rotate(45deg);
  }
  .bubble.show {
    opacity: 1;
    transform: none;
  }

  .heart {
    position: absolute;
    left: calc(50% + var(--x));
    top: 22%;
    color: #e8557f;
    font-size: 26px;
    pointer-events: none;
    animation: up 1.4s ease-out forwards;
  }

  @keyframes wag {
    0%, 100% { transform: rotate(-7deg); }
    50% { transform: rotate(11deg); }
  }
  @keyframes twitch {
    0%, 90%, 100% { transform: rotate(0); }
    93% { transform: rotate(-9deg); }
    96% { transform: rotate(3deg); }
  }
  @keyframes blink {
    0%, 92%, 100% { transform: scaleY(1); }
    95% { transform: scaleY(0.08); }
  }
  @keyframes whisk {
    0%, 100% { transform: rotate(0); }
    50% { transform: rotate(1.6deg); }
  }
  @keyframes bob {
    0%, 100% { transform: rotate(0); }
    50% { transform: rotate(4deg); }
  }
  @keyframes squish {
    0% { transform: scale(1, 1); }
    30% { transform: scale(1.07, 0.9); }
    65% { transform: scale(0.97, 1.04); }
    100% { transform: scale(1, 1); }
  }
  @keyframes up {
    from { opacity: 1; transform: translate(-50%, 0) scale(0.6); }
    to { opacity: 0; transform: translate(-50%, -96px) scale(1.25) rotate(12deg); }
  }

  @media (prefers-reduced-motion: reduce) {
    .tail, .ear-l, .ear-r, .eye, .whiskers, .hat, .squish .cat { animation: none; }
    .look { transition: none; }
  }
</style>
