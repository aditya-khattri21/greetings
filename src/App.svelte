<script>
  import { tick } from 'svelte';
  import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, ImagePlus, X } from 'lucide-svelte';
  import Cat from './Cat.svelte';
  import SleepyCat from './SleepyCat.svelte';
  import { reveal } from './reveal.js';
  import { content, assetUrl } from './content.js';

  const name = 'Cutie'.split('');
  const tilts = [-4, 3, -2, 4, -3, 2];
  const floats = Array.from({ length: 9 }, (_, i) => ({ x: 4 + i * 11, size: 18 + ((i * 5) % 18), delay: i * 1.7, time: 12 + (i % 4) * 2 }));
  const stars = Array.from({ length: 18 }, (_, i) => ({ x: i % 2 ? 3 + ((i * 13) % 16) : 81 + ((i * 11) % 16), y: (i * 53 + 7) % 88, size: 10 + ((i * 7) % 16), delay: (i % 7) * 0.45 }));
  const candles = [110, 130, 150];

  let noteOpen = false;
  let reactionIndex = 0;
  let patienceIndex = 0;
  let activePhoto = null;
  let lastFocused = null;
  let dialog;
  let lit = true;
  let celebrating = false;
  let celebrationTimer;
  let pieces = [];
  let pops = [];
  let envOpen = false;
  let letterShown = false;
  let letterTimer;

  const confettiColors = ['#ff8fb1', '#8bbcec', '#ffffff', '#ffd0de', '#b5d3f0', '#e8557f'];
  const rand = (min, max) => min + Math.random() * (max - min);

  $: availablePhotos = content.memories.filter((photo) => photo.src);

  async function openPhoto(photo, opener) {
    lastFocused = opener;
    activePhoto = photo;
    await tick();
    dialog?.showModal();
  }

  function closePhoto() {
    dialog?.close();
  }

  function handleDialogClose() {
    activePhoto = null;
    requestAnimationFrame(() => lastFocused?.focus());
  }

  function movePhoto(direction) {
    const index = availablePhotos.indexOf(activePhoto);
    activePhoto = availablePhotos[(index + direction + availablePhotos.length) % availablePhotos.length];
  }

  function handleDialogKey(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closePhoto();
    }
    if (event.key === 'ArrowLeft') movePhoto(-1);
    if (event.key === 'ArrowRight') movePhoto(1);
  }

  function celebrate() {
    celebrating = false;
    clearTimeout(celebrationTimer);

    pieces = Array.from({ length: 150 }, (_, i) => ({
      x: rand(0, 100),
      w: rand(6, 14),
      h: rand(10, 20),
      c: confettiColors[i % confettiColors.length],
      dur: rand(2.8, 5.2),
      delay: rand(0, 1.8),
      dx: rand(-160, 160),
      rot: rand(360, 1000),
      round: Math.random() < 0.3
    }));
    pops = Array.from({ length: 70 }, (_, i) => {
      const angle = rand(0, Math.PI * 2);
      const distance = rand(120, 380);
      return {
        bx: Math.cos(angle) * distance,
        by: Math.sin(angle) * distance * 0.8 - 140,
        w: rand(6, 13),
        h: rand(9, 18),
        c: confettiColors[i % confettiColors.length],
        dur: rand(2, 3.4),
        rot: rand(360, 900),
        round: Math.random() < 0.3
      };
    });

    requestAnimationFrame(() => {
      celebrating = true;
      celebrationTimer = setTimeout(() => {
        celebrating = false;
      }, 7000);
    });
  }

  function toggleLetter() {
    clearTimeout(letterTimer);
    if (envOpen) {
      envOpen = false;
      letterShown = false;
      noteOpen = false;
      return;
    }
    envOpen = true;
    letterTimer = setTimeout(() => {
      letterShown = true;
    }, 950);
  }

  function blow() {
    lit = !lit;
    if (!lit) celebrate();
  }
</script>

<svelte:head>
  <meta name="description" content="A little birthday scrapbook" />
</svelte:head>

<svg class="defs" width="0" height="0" aria-hidden="true" focusable="false">
  <defs>
    <symbol id="heart" viewBox="0 0 40 40"><path d="M20 35C4 23 2 12 9 7c5-3 10 0 11 5 1-5 6-8 11-5 7 5 5 16-11 28Z" fill="currentColor" /></symbol>
    <symbol id="sparkle" viewBox="0 0 40 40"><path d="M20 2c2 12 6 16 18 18-12 2-16 6-18 18-2-12-6-16-18-18C14 18 18 14 20 2Z" fill="currentColor" /></symbol>
    <symbol id="squiggle" viewBox="0 0 100 20"><path d="M2 10Q14-2 26 10T50 10T74 10T98 10" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" /></symbol>
    <symbol id="arrow" viewBox="0 0 80 80"><path d="M8 14C42 4 72 26 54 50 42 66 22 52 36 42 48 34 58 54 48 70M48 70l-8-10M48 70l12-6" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /></symbol>
    <symbol id="paw" viewBox="0 0 40 40">
      <g fill="currentColor">
        <ellipse cx="20" cy="27" rx="9.5" ry="8" />
        <ellipse cx="7.5" cy="19" rx="4" ry="5.2" transform="rotate(-18 7.5 19)" />
        <ellipse cx="15" cy="10.5" rx="4" ry="5.5" />
        <ellipse cx="25" cy="10.5" rx="4" ry="5.5" />
        <ellipse cx="32.5" cy="19" rx="4" ry="5.2" transform="rotate(18 32.5 19)" />
      </g>
    </symbol>
  </defs>
</svg>

{#if content.showNav}
  <header class="nav">
    <a class="brand" href="#top"><svg class="ico" aria-hidden="true"><use href="#paw" /></svg><span>pookie's day</span></a>
    <nav aria-label="Page sections">
      <a href="#note">note</a>
      <a href="#studio">art</a>
      <a href="#memories">us</a>
      <a href="#cats">cats</a>
      <a class="nav-cta" href="#wish">wish</a>
    </nav>
  </header>
{/if}

<main>
  <section class="hero-wrap" class:has-nav={content.showNav} id="top" aria-labelledby="hero-title">
    <div class="stamp" aria-hidden="true">
      <svg class="stamp-paw"><use href="#paw" /></svg>
      <span>birthday post</span>
      <b>for Pookie</b>
    </div>
    <svg class="postmark" viewBox="0 0 100 20" aria-hidden="true" preserveAspectRatio="none"><use href="#squiggle" /></svg>
    <svg class="postmark pm2" viewBox="0 0 100 20" aria-hidden="true" preserveAspectRatio="none"><use href="#squiggle" /></svg>

    <div class="floats" aria-hidden="true">
      {#each floats as f}
        <svg class="float" style="left:{f.x}%; width:{f.size}px; height:{f.size}px; animation-duration:{f.time}s; animation-delay:-{f.delay}s"><use href="#heart" /></svg>
      {/each}
    </div>

    <div class="hero">
      <div class="hero-text">
        <p class="hand kicker">psst... today is all yours</p>
        <h1 id="hero-title" aria-label="Happy birthday, Cutie!">
          <span class="h1-small" aria-hidden="true">Happy birthday,</span>
          <span class="h1-big" aria-hidden="true">{#each name as ch, i}<span class="ch" style="--i:{i}; --r:{tilts[i % tilts.length]}deg">{ch}</span>{/each}<span class="ch bang" style="--i:6; --r:8deg">!</span></span>
        </h1>
        <svg class="underline" viewBox="0 0 100 20" aria-hidden="true" preserveAspectRatio="none"><use href="#squiggle" /></svg>
        <p class="hero-sub">{content.heroIntro}</p>
        <div class="hero-actions">
          <a class="btn" href="#note">open your letter</a>
          <span class="hand aside">(there is a message!)</span>
        </div>
      </div>

      <div class="hero-visual">
        <div class="hero-cat"><Cat size={200} /></div>
        <figure class="polaroid hero-polaroid" style="--rot:4deg">
          <span class="tape" aria-hidden="true"></span>
          {#if content.heroPhoto.src}
            <img class="pic" src={assetUrl(content.heroPhoto.src)} alt={content.heroPhoto.alt} />
          {:else}
            <div class="pic ph"><Camera size={30} strokeWidth={1.4} aria-hidden="true" /><span>our favorite photo</span><small class="hand">coming soon</small></div>
          {/if}
          <figcaption><span>favourite you</span><svg class="ico pink" aria-hidden="true"><use href="#heart" /></svg></figcaption>
        </figure>
        <div class="sticker" aria-hidden="true"><span>another</span><span>year of</span><b>iconic</b></div>
        <svg class="doodle d-star" aria-hidden="true"><use href="#sparkle" /></svg>
        <svg class="doodle d-star2" aria-hidden="true"><use href="#sparkle" /></svg>
      </div>
    </div>

    <div class="scroll-cue" aria-hidden="true"><span class="hand">your letter is waiting</span><svg><use href="#arrow" /></svg></div>
  </section>

  <div class="ticker" aria-hidden="true">
    <div>
      {#each [0, 1] as _}
        <span>HAPPY BIRTHDAY, CARAMEL <i>♡</i> MY FAVORITE HUMAN <i>✦</i> YOU MAKE LIFE PRETTIER <i>♡</i> PATIENCE QUEEN <i>✦</i> HAPPY BIRTHDAY, CARAMEL <i>♡</i> MY FAVORITE HUMAN <i>✦</i> YOU MAKE LIFE PRETTIER <i>♡</i> PATIENCE QUEEN <i>✦</i></span>
      {/each}
    </div>
  </div>

  <section id="note" class="section note-grid">
    <div class="note-side">
      <div use:reveal>
        <p class="hand">hey, you.</p>
        <h2>A little <mark>love letter</mark> (with extra chaos)</h2>
      </div>

      <div class="meter-wrap" use:reveal={200}>
        <div class="meter">
          <p class="hand">official anger patience meter™</p>
          <div class="meter-bar" role="img" aria-label="Patience level: beyond measurable">
            <div class="meter-fill"></div>
            <div class="meter-label"><span class="a">100%</span><span class="b">∞ (error: too high)</span></div>
          </div>
          <p class="meter-line" aria-live="polite">{content.patienceTests[patienceIndex]}</p>
          <button class="btn btn-blue btn-sm" type="button" onclick={() => (patienceIndex = (patienceIndex + 1) % content.patienceTests.length)}>test it again</button>
        </div>
      </div>
    </div>

    <div class="mail" use:reveal={150}>
      <button class="envelope" class:open={envOpen} type="button" aria-expanded={envOpen} aria-controls="letter" onclick={toggleLetter}>
        <span class="sr-only">{envOpen ? 'Close the letter' : 'Open the letter'}</span>
        <svg viewBox="0 -34 300 240" aria-hidden="true">
          <rect x="11" y="45" width="288" height="160" rx="8" fill="#2b3a67" />
          <rect x="6" y="40" width="288" height="160" rx="8" fill="#f58fb0" stroke="#2b3a67" stroke-width="3" />
          <path class="flap-open" d="M6 40L150 -28L294 40Z" fill="#8bbcec" stroke="#2b3a67" stroke-width="3" stroke-linejoin="round" />
          <g class="env-paper">
            <rect x="26" y="54" width="248" height="130" rx="3" fill="#fffdfa" stroke="#eadde4" stroke-width="2" />
            <path d="M44 84H256M44 106H256M44 128H214" stroke="#cfe0f3" stroke-width="3" stroke-linecap="round" />
            <path d="M42 70H88" stroke="#ff8fb1" stroke-width="4" stroke-linecap="round" />
          </g>
          <path d="M6 40L150 128L294 40V192Q294 200 286 200H14Q6 200 6 192Z" fill="#ffc9da" stroke="#2b3a67" stroke-width="3" stroke-linejoin="round" />
          <path d="M8 198L112 112M292 198L188 112" stroke="#2b3a67" stroke-opacity=".3" stroke-width="2" stroke-linecap="round" fill="none" />
          <text x="150" y="182" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="30" fill="#2b3a67">For Pookie</text>
          <g class="flap-closed">
            <path d="M6 40L150 128L294 40Z" fill="#ff9fbd" stroke="#2b3a67" stroke-width="3" stroke-linejoin="round" />
            <g class="wax">
              <circle cx="150" cy="108" r="21" fill="#e8557f" stroke="#2b3a67" stroke-width="3" />
              <use href="#heart" x="137" y="95" width="26" height="26" style="color:#fff" />
            </g>
          </g>
        </svg>
      </button>
      <p class="hand env-hint" class:gone={envOpen} aria-hidden="true">tap the envelope</p>

      {#if letterShown}
        <article id="letter" class="letter">
          <span class="tape" aria-hidden="true"></span>
          <span class="tape blue t2" aria-hidden="true"></span>
          <p>Dear Sahana,</p>
          {#each content.note as paragraph}<p>{paragraph}</p>{/each}
          <p class="sign">{content.signature} <svg class="ico pink" aria-hidden="true"><use href="#heart" /></svg></p>
          <div class="seal-row">
            <button class="seal" type="button" aria-expanded={noteOpen} aria-controls="extra-note" onclick={() => (noteOpen = !noteOpen)}>
              <svg class="ico" aria-hidden="true"><use href="#heart" /></svg><span>{noteOpen ? 'close' : 'psst'}</span>
            </button>
            <span class="seal-hint" aria-hidden="true">{noteOpen ? 'okay, sealed again' : 'tap the seal, one more thing...'}</span>
          </div>
          {#if noteOpen}<div id="extra-note" class="sticky">{content.extraNote}</div>{/if}
        </article>
      {/if}
    </div>
  </section>

  <section id="studio" class="band studio" aria-labelledby="studio-title">
    <div class="section studio-grid">
      <div class="canvases" use:reveal>
        {#each content.artworks as artwork, index}
          <figure class="canvas {index === 0 ? 'a' : 'b'}">
            <span class="tape {index === 0 ? '' : 'blue'}" aria-hidden="true"></span>
            {#if artwork.src}
              <img class="pic" src={assetUrl(artwork.src)} alt={artwork.alt} loading="lazy" />
            {:else}
              <div class="pic ph {index === 0 ? '' : 'pink'}"><ImagePlus size={26} strokeWidth={1.4} aria-hidden="true" /><span>{artwork.label}</span></div>
            {/if}
          </figure>
        {/each}
        <div class="sticker sticker-blue" aria-hidden="true"><span>made</span><span>of</span><b>magic</b></div>
        <svg class="doodle d-arrow" aria-hidden="true"><use href="#arrow" /></svg>
      </div>

      <div class="studio-copy" use:reveal={150}>
        <p class="hand">a tiny reminder</p>
        <h2 id="studio-title">Everything you touch gets a little <mark>more beautiful.</mark></h2>
        <p>{content.creativeText}</p>
        <p class="hand admire-title">a short list of things i admire:</p>
        <ul class="admire">
          {#each content.admire as item, i}
            <li style="--rot:{tilts[i % tilts.length] * 0.5}deg"><svg class="ico" aria-hidden="true"><use href="#heart" /></svg>{item}</li>
          {/each}
        </ul>
      </div>
    </div>
  </section>

  <section id="memories" class="section memories" aria-labelledby="memories-title">
    <div class="center" use:reveal>
      <p class="hand">a few of my favorites</p>
      <h2 id="memories-title">Us, in <mark>little moments.</mark></h2>
      <p class="lede">For the memories we've made, and all the ones still waiting to happen.</p>
    </div>
    <div class="polaroids">
      {#each content.memories as photo, index}
        <div class="slot" use:reveal={index * 130}>
          <figure class="polaroid" style="--rot:{tilts[index % tilts.length]}deg">
            <span class="tape {index % 2 ? 'blue' : ''}" aria-hidden="true"></span>
            {#if photo.src}
              <button type="button" class="photo-btn" aria-label={'Open photo: ' + photo.alt} onclick={(event) => openPhoto(photo, event.currentTarget)}>
                <img class="pic" src={assetUrl(photo.src)} alt={photo.alt} loading="lazy" />
              </button>
            {:else}
              <div class="pic ph v{index % 4}"><Camera size={26} strokeWidth={1.4} aria-hidden="true" /><span>photo {index + 1}</span></div>
            {/if}
            <figcaption><span>{photo.caption}</span></figcaption>
          </figure>
        </div>
      {/each}
    </div>
    <p class="hand center more">more memories loading... <svg class="ico inline" aria-hidden="true"><use href="#heart" /></svg></p>
  </section>

  <section id="cats" class="band cats" aria-labelledby="cats-title">
    <div class="section cats-grid">
      <div class="cat-stage" use:reveal>
        <Cat size={300} />
        <div class="cushion" aria-hidden="true"></div>
        <p class="hand tip"><svg class="doodle d-arrow2" aria-hidden="true"><use href="#arrow" /></svg>go on, pet her</p>
      </div>

      <div class="cats-copy" use:reveal={150}>
        <p class="hand">a tiny intermission</p>
        <h2 id="cats-title">Some things are <mark>just better with cats.</mark></h2>
        <p>And some things are better because you tolerate me. Honestly, both deserve a celebration.</p>
        <blockquote class="thought" aria-live="polite"><span class="tape blue" aria-hidden="true"></span>“{content.catReactions[reactionIndex]}”</blockquote>
        <button class="btn" type="button" onclick={() => (reactionIndex = (reactionIndex + 1) % content.catReactions.length)}>another very serious thought</button>
        {#if content.pinterestLinks.length}
          <div class="chips">
            <span class="hand">things that reminded me of you:</span>
            {#each content.pinterestLinks as link}
              <a class="chip" href={link.url} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={15} aria-hidden="true" /><span class="sr-only"> (opens Pinterest in a new tab)</span></a>
            {/each}
          </div>
        {/if}
      </div>
    </div>
    <div class="paws" aria-hidden="true" use:reveal>
      {#each Array(10) as _, i}<svg class="paw" style="--i:{i}"><use href="#paw" /></svg>{/each}
    </div>
  </section>

  <section id="wish" class="band night" aria-labelledby="wish-title">
    <div class="stars" aria-hidden="true">
      {#each stars as s}<svg class="star" style="left:{s.x}%; top:{s.y}%; width:{s.size}px; height:{s.size}px; animation-delay:{s.delay}s"><use href="#sparkle" /></svg>{/each}
    </div>

    <div class="section wish">
      <div use:reveal>
        <p class="hand pink-text">go on, make a wish</p>
        <h2 id="wish-title">Here's to <em>you,</em> Caramel.</h2>
        <p class="wish-copy">{content.birthdayWish}</p>
      </div>

      <div class="spread">
      <figure class="treat chicken">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <path d="M56 72L30 98" stroke="#1b2650" stroke-width="15" stroke-linecap="round" />
          <path d="M56 72L30 98" stroke="#fffafc" stroke-width="9" stroke-linecap="round" />
          <circle cx="22" cy="98" r="8" fill="#fffafc" stroke="#1b2650" stroke-width="3" />
          <circle cx="31" cy="107" r="8" fill="#fffafc" stroke="#1b2650" stroke-width="3" />
          <path d="M50 22C76 6 108 26 100 56C94 80 70 88 54 76C36 64 32 36 50 22Z" fill="#f2a65a" stroke="#1b2650" stroke-width="3" stroke-linejoin="round" />
          <path d="M52 30C66 20 88 24 94 42" fill="none" stroke="#f8c98a" stroke-width="5" stroke-linecap="round" />
          <circle cx="68" cy="46" r="4" fill="#d9803a" /><circle cx="84" cy="58" r="3.5" fill="#d9803a" /><circle cx="60" cy="64" r="3.5" fill="#d9803a" /><circle cx="78" cy="72" r="3" fill="#d9803a" /><circle cx="48" cy="46" r="3" fill="#d9803a" /><circle cx="90" cy="40" r="2.5" fill="#fbd9a8" />
        </svg>
        <figcaption>fried chicken (obviously)</figcaption>
      </figure>

      <div class="cake-wrap" class:out={!lit}>
        {#if celebrating}<div class="pops" aria-hidden="true">{#each pops as p}<i style="--bx:{p.bx}px; --by:{p.by}px; --w:{p.w}px; --h:{p.h}px; --c:{p.c}; --dur:{p.dur}s; --rot:{p.rot}deg; --br:{p.round ? '50%' : '2px'}"></i>{/each}</div>{/if}
        <svg class="cake" viewBox="0 0 260 260" aria-hidden="true">
          <ellipse cx="130" cy="232" rx="120" ry="15" fill="#d7e9fa" stroke="#1b2650" stroke-width="3" />
          <rect x="42" y="170" width="176" height="58" rx="16" fill="#8bbcec" stroke="#1b2650" stroke-width="3" />
          <rect x="66" y="122" width="128" height="52" rx="15" fill="#ff8fb1" stroke="#1b2650" stroke-width="3" />
          <rect x="88" y="84" width="84" height="42" rx="13" fill="#fffafc" stroke="#1b2650" stroke-width="3" />
          {#each [52, 72, 92, 112, 132, 152, 172, 192, 208] as cx}<circle cx={cx} cy="172" r="9" fill="#fffafc" stroke="#1b2650" stroke-width="2.5" />{/each}
          {#each [78, 98, 118, 138, 158, 178] as cx}<circle cx={cx} cy="124" r="9" fill="#fffafc" stroke="#1b2650" stroke-width="2.5" />{/each}
          {#each [100, 116, 132, 148, 164] as cx}<circle cx={cx} cy="86" r="8" fill="#ffd0de" stroke="#1b2650" stroke-width="2.5" />{/each}
          <use href="#paw" x="104" y="190" width="30" height="30" style="color:#fffafc" />
          <use href="#paw" x="140" y="196" width="22" height="22" style="color:#ffd0de" />
          <circle cx="62" cy="148" r="3" fill="#fffafc" /><circle cx="180" cy="144" r="3" fill="#d7e9fa" /><circle cx="156" cy="156" r="3" fill="#fffafc" /><circle cx="84" cy="156" r="3" fill="#d7e9fa" />

          {#each candles as cx}
            <rect x={cx - 5} y="58" width="10" height="26" rx="3" fill={cx === 130 ? '#8bbcec' : '#ff8fb1'} stroke="#1b2650" stroke-width="2.5" />
            <path d="M{cx} 58v-6" stroke="#1b2650" stroke-width="2.5" stroke-linecap="round" />
            <circle class="glow" cx={cx} cy="40" r="15" fill="#ffe9a8" opacity=".16" />
            <g transform="translate({cx} 52)">
              <path class="flame" d="M0 0C-8-8-5-18 0-26 5-18 8-8 0 0Z" fill="#ffd36e" stroke="#ff9d7a" stroke-width="1.5" />
            </g>
            <g transform="translate({cx} 46)"><path class="smoke" d="M0 0q-6-9 0-16t0-16" fill="none" stroke="#cfe0f3" stroke-width="3" stroke-linecap="round" /></g>
          {/each}
        </svg>
      </div>

      <figure class="treat nachos">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <path d="M16 78L32 46L44 78Z" fill="#ffd36e" stroke="#1b2650" stroke-width="3" stroke-linejoin="round" />
          <path d="M26 78L50 34L68 78Z" fill="#ffe08a" stroke="#1b2650" stroke-width="3" stroke-linejoin="round" />
          <path d="M58 78L80 30L98 78Z" fill="#ffd36e" stroke="#1b2650" stroke-width="3" stroke-linejoin="round" />
          <path d="M80 78L102 50L108 78Z" fill="#ffe08a" stroke="#1b2650" stroke-width="3" stroke-linejoin="round" />
          <path d="M20 66Q34 54 46 66T72 64T100 64L100 76Q90 82 82 74Q72 84 62 74Q48 84 38 74Q28 82 20 74Z" fill="#ffb347" stroke="#1b2650" stroke-width="3" stroke-linejoin="round" />
          <circle cx="60" cy="52" r="8" fill="#fffafc" stroke="#1b2650" stroke-width="2.5" />
          <circle cx="38" cy="62" r="5" fill="#7fc98a" stroke="#1b2650" stroke-width="2" /><circle cx="78" cy="58" r="5" fill="#7fc98a" stroke="#1b2650" stroke-width="2" /><circle cx="92" cy="68" r="4" fill="#7fc98a" stroke="#1b2650" stroke-width="2" />
          <circle cx="50" cy="68" r="3.5" fill="#ff6f7d" /><circle cx="68" cy="68" r="3.5" fill="#ff6f7d" /><circle cx="28" cy="70" r="3" fill="#ff6f7d" />
          <path d="M12 80H108Q104 110 60 110Q16 110 12 80Z" fill="#ff8fb1" stroke="#1b2650" stroke-width="3" stroke-linejoin="round" />
          <path d="M30 92H90" stroke="#fffafc" stroke-opacity=".6" stroke-width="4" stroke-linecap="round" />
        </svg>
        <figcaption>loaded nachos (extra loaded)</figcaption>
      </figure>
      </div>

      <button class="btn" type="button" onclick={blow}>{lit ? 'make a wish & blow' : 'light them again'}</button>
      <p class="hand wish-made" class:visible={!lit} aria-live="polite">{lit ? '' : 'wish made. no peeking. it is definitely coming true.'}</p>
      <p class="hand sign-off">{content.signature} <svg class="ico pink" aria-hidden="true"><use href="#heart" /></svg></p>
    </div>

    {#if celebrating}<div class="confetti" aria-hidden="true">{#each pieces as p}<i style="--x:{p.x}; --w:{p.w}px; --h:{p.h}px; --c:{p.c}; --dur:{p.dur}s; --delay:{p.delay}s; --dx:{p.dx}px; --rot:{p.rot}deg; --br:{p.round ? '50%' : '2px'}"></i>{/each}</div>{/if}

    <footer class="foot">
      <div class="foot-cat"><SleepyCat /></div>
      <span>made with a little bit of chaos</span>
      <a href="#top">back to the top ↑</a>
    </footer>
  </section>
</main>

<dialog bind:this={dialog} onclose={handleDialogClose} onkeydown={handleDialogKey} aria-label="Photo viewer">
  {#if activePhoto}
    <div class="lightbox">
      <button class="lightbox-close" type="button" aria-label="Close photo viewer" onclick={closePhoto}><X size={24} /></button>
      <img src={assetUrl(activePhoto.src)} alt={activePhoto.alt} />
      <p>{activePhoto.caption}</p>
      {#if availablePhotos.length > 1}
        <div class="lightbox-controls">
          <button type="button" aria-label="Previous photo" onclick={() => movePhoto(-1)}><ArrowLeft size={22} /></button>
          <button type="button" aria-label="Next photo" onclick={() => movePhoto(1)}><ArrowRight size={22} /></button>
        </div>
      {/if}
    </div>
  {/if}
</dialog>
