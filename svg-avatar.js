// Gerador modular de Avatar em SVG com expressões, acessórios e lip-sync

window.TutorSVG = (function () {
  const palettes = [
    { name: "Neon Cyber", primary: "#38bdf8", secondary: "#a855f7", skin: "#f5cba7", bg: "#111b33" },
    { name: "Zen Esmeralda", primary: "#34d399", secondary: "#0ea5e9", skin: "#f0c29e", bg: "#0d2624" },
    { name: "Lab Solar", primary: "#f59e0b", secondary: "#38bdf8", skin: "#e0ac84", bg: "#1f1d14" },
    { name: "Ágora Dourada", primary: "#fbbf24", secondary: "#818cf8", skin: "#d99b72", bg: "#1c1830" },
    { name: "Rosa Pop", primary: "#f472b6", secondary: "#c084fc", skin: "#f6d0b1", bg: "#261428" }
  ];

  const hairStyles = [
    // 0: Moderno arrepiado (gamer)
    (c) => `<path d="M84 118 C80 72, 112 48, 152 50 C192 52, 220 74, 216 118 C206 96, 190 88, 174 92 C164 78, 140 76, 126 92 C110 88, 94 96, 84 118 Z" fill="#1e293b"/>
            <path d="M128 54 L144 36 L154 52 L172 38 L174 58" fill="${c.primary}" opacity="0.9"/>`,
    // 1: Longo / suave (zen)
    (c) => `<path d="M82 124 C78 66, 114 48, 150 48 C186 48, 222 66, 218 124 L224 186 C210 192, 198 184, 196 168 L196 116 C182 96, 166 90, 150 90 C134 90, 118 96, 104 116 L104 168 C102 184, 90 192, 76 186 Z" fill="#1f2937"/>
            <circle cx="204" cy="96" r="10" fill="${c.primary}" opacity="0.85"/>`,
    // 2: Cientista fofo/ondulado
    (c) => `<path d="M84 120 C76 74, 104 46, 150 46 C196 46, 224 74, 216 120 C208 98, 194 86, 178 90 C166 82, 134 82, 122 90 C106 86, 92 98, 84 120 Z" fill="#334155"/>
            <path d="M110 62 Q150 44 190 62" stroke="${c.primary}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    // 3: Clássico cacheado / sábio
    (c) => `<g fill="#1e1b4b">
              <circle cx="96" cy="92" r="22"/><circle cx="118" cy="68" r="24"/>
              <circle cx="150" cy="60" r="26"/><circle cx="182" cy="68" r="24"/>
              <circle cx="204" cy="92" r="22"/><circle cx="90" cy="120" r="18"/>
              <circle cx="210" cy="120" r="18"/>
            </g>`
  ];

  const accessories = [
    // 0: Headset neon
    (c) => `<g>
              <path d="M84 134 C84 74, 216 74, 216 134" fill="none" stroke="${c.primary}" stroke-width="8" stroke-linecap="round"/>
              <rect x="72" y="122" width="18" height="36" rx="9" fill="${c.secondary}" stroke="${c.primary}" stroke-width="2.5"/>
              <rect x="210" y="122" width="18" height="36" rx="9" fill="${c.secondary}" stroke="${c.primary}" stroke-width="2.5"/>
              <path d="M214 152 Q204 176 176 174" fill="none" stroke="${c.primary}" stroke-width="3.5" stroke-linecap="round"/>
              <circle cx="174" cy="174" r="4.5" fill="${c.primary}"/>
            </g>`,
    // 1: Óculos redondos
    (c) => `<g stroke="${c.primary}" stroke-width="3.5" fill="rgba(255,255,255,0.08)">
              <circle cx="128" cy="136" r="17"/>
              <circle cx="172" cy="136" r="17"/>
              <line x1="145" y1="136" x2="155" y2="136"/>
              <line x1="94" y1="133" x2="111" y2="135"/>
              <line x1="189" y1="135" x2="206" y2="133"/>
            </g>`,
    // 2: Visor futurista
    (c) => `<g>
              <rect x="103" y="122" width="94" height="28" rx="14" fill="${c.primary}" opacity="0.24" stroke="${c.primary}" stroke-width="3"/>
              <line x1="115" y1="131" x2="140" y2="131" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
            </g>`,
    // 3: Coroa de louros / aura filosófica
    (c) => `<g fill="none" stroke="${c.primary}" stroke-width="3.5" stroke-linecap="round">
              <path d="M104 76 Q150 56 196 76" opacity="0.9"/>
              <circle cx="116" cy="70" r="4" fill="${c.primary}"/>
              <circle cx="150" cy="64" r="5" fill="${c.secondary}"/>
              <circle cx="184" cy="70" r="4" fill="${c.primary}"/>
            </g>`
  ];

  function getMouthPath(mood, openLevel) {
    // openLevel: 0 (closed) to 3 (wide open)
    if (openLevel > 0) {
      const h = 4 + openLevel * 4.5;
      return `<ellipse cx="150" cy="171" rx="${11 + openLevel * 2}" ry="${h}" fill="#7f1d1d" stroke="#1e293b" stroke-width="2.2"/>
              <path d="M${142} ${171 + h - 3} Q150 ${171 + h + 1} ${158} ${171 + h - 3}" fill="#f87171"/>`;
    }
    if (mood === "celebrate") {
      return `<path d="M132 166 Q150 186 168 166 Z" fill="#7f1d1d" stroke="#1e293b" stroke-width="2.2"/>
              <path d="M136 167 Q150 173 164 167" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    }
    if (mood === "encourage") {
      return `<path d="M136 171 Q150 179 164 171" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>`;
    }
    return `<path d="M135 168 Q150 180 165 168" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>`;
  }

  function getEyebrows(mood) {
    if (mood === "celebrate") {
      return `<path d="M116 117 Q128 110 139 116" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>
              <path d="M161 116 Q172 110 184 117" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>`;
    }
    if (mood === "encourage") {
      return `<path d="M116 121 Q128 116 139 120" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>
              <path d="M161 120 Q172 116 184 121" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>`;
    }
    return `<path d="M117 120 Q128 115 139 119" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M161 119 Q172 115 183 120" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>`;
  }

  function getConfetti(mood, c) {
    if (mood !== "celebrate") return "";
    return `<g class="confetti-group">
      <circle class="confetti-piece" cx="62" cy="84" r="6" fill="${c.primary}"/>
      <rect class="confetti-piece" x="228" y="72" width="10" height="10" rx="2" fill="${c.secondary}"/>
      <circle class="confetti-piece" cx="84" cy="48" r="5" fill="#fbbf24"/>
      <circle class="confetti-piece" cx="218" cy="48" r="5" fill="#34d399"/>
    </g>`;
  }

  function render(mountEl, config) {
    const colorIdx = ((config.colorIdx || 0) % palettes.length + palettes.length) % palettes.length;
    const hairIdx = ((config.hairIdx || 0) % hairStyles.length + hairStyles.length) % hairStyles.length;
    const accIdx = ((config.accIdx || 0) % accessories.length + accessories.length) % accessories.length;
    const mood = config.mood || "happy";
    const openLevel = config.mouthOpen || 0;
    const c = palettes[colorIdx];

    mountEl.innerHTML = `
      <svg class="avatar-svg" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avatar do Tutor Virtual">
        <defs>
          <radialGradient id="haloGrad-${colorIdx}" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stop-color="${c.primary}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="${c.bg}" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="shirtGrad-${colorIdx}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${c.primary}"/>
            <stop offset="100%" stop-color="${c.secondary}"/>
          </linearGradient>
        </defs>

        <!-- Background circle -->
        <circle cx="150" cy="150" r="134" fill="${c.bg}" stroke="${c.primary}" stroke-opacity="0.35" stroke-width="2.5"/>
        <circle cx="150" cy="146" r="120" fill="url(#haloGrad-${colorIdx})"/>

        <!-- Decorative orbital ring -->
        <ellipse cx="150" cy="154" rx="126" ry="38" fill="none" stroke="${c.primary}" stroke-opacity="0.16" stroke-width="2" transform="rotate(-14 150 154)"/>

        ${getConfetti(mood, c)}

        <g class="avatar-float">
          <!-- Shoulders / Outfit -->
          <path d="M74 268 C78 218, 108 202, 150 202 C192 202, 222 218, 226 268 Z" fill="url(#shirtGrad-${colorIdx})"/>
          <path d="M128 204 L150 228 L172 204" fill="none" stroke="#ffffff" stroke-opacity="0.7" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Neck -->
          <rect x="135" y="182" width="30" height="28" rx="12" fill="${c.skin}"/>

          <!-- Ears -->
          <circle cx="94" cy="142" r="12" fill="${c.skin}"/>
          <circle cx="206" cy="142" r="12" fill="${c.skin}"/>

          <!-- Head -->
          <rect x="96" y="76" width="108" height="118" rx="52" fill="${c.skin}"/>

          <!-- Soft cheeks -->
          <circle cx="116" cy="156" r="9" fill="#fb7185" opacity="0.26"/>
          <circle cx="184" cy="156" r="9" fill="#fb7185" opacity="0.26"/>

          <!-- Hair -->
          ${hairStyles[hairIdx](c)}

          <!-- Eyebrows -->
          ${getEyebrows(mood)}

          <!-- Eyes -->
          <g class="avatar-eyes">
            <circle cx="128" cy="136" r="7.5" fill="#0f172a"/>
            <circle cx="172" cy="136" r="7.5" fill="#0f172a"/>
            <circle cx="130.5" cy="133.5" r="2.4" fill="#ffffff"/>
            <circle cx="174.5" cy="133.5" r="2.4" fill="#ffffff"/>
          </g>

          <!-- Mouth (animated via lip-sync) -->
          <g id="avatar-mouth-slot">
            ${getMouthPath(mood, openLevel)}
          </g>

          <!-- Accessory -->
          ${accessories[accIdx](c)}
        </g>
      </svg>
    `;
  }

  function updateMouth(mountEl, mood, openLevel) {
    const slot = mountEl.querySelector("#avatar-mouth-slot");
    if (slot) {
      slot.innerHTML = getMouthPath(mood || "happy", openLevel || 0);
    }
  }

  return {
    render,
    updateMouth,
    counts: {
      colors: palettes.length,
      hairs: hairStyles.length,
      accessories: accessories.length
    }
  };
})();
