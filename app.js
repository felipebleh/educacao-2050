// Controlador principal do Tutor 2041 (Fluxo relâmpago + Voz Humana + Lip-Sync + Kiosk Reset)

(function () {
  const DATA = window.TUTOR_DATA;
  const SVG = window.TutorSVG;

  const state = {
    name: "",
    subjectId: null,
    personalityId: null,
    interestId: null,
    avatar: { colorIdx: 0, hairIdx: 0, accIdx: 0, mood: "happy" },
    currentSpeechText: "",
    selectedVoiceURI: localStorage.getItem("tutor2041_voice") || "",
    availableVoices: [],
    lipSyncTimer: null,
    inactivityTimer: null,
    welcomePreviewTimer: null
  };

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const screens = {
    welcome: $("#screen-welcome"),
    name: $("#screen-name"),
    subject: $("#screen-subject"),
    personality: $("#screen-personality"),
    interest: $("#screen-interest"),
    loading: $("#screen-loading"),
    stage: $("#screen-stage")
  };

  const progressWrap = $("#progress-wrap");
  const progressFill = $("#progress-fill");
  const progressText = $("#progress-text");
  const btnResetTop = $("#btn-reset-top");
  const speakingIndicator = $("#speaking-indicator");
  const stageAvatarMount = $("#stage-avatar-mount");
  const welcomeAvatarMount = $("#welcome-avatar-mount");

  // ---------- NAVIGATION ----------
  function showScreen(key) {
    Object.values(screens).forEach((el) => el.classList.remove("active"));
    screens[key].classList.add("active");

    const stepMap = { name: 1, subject: 2, personality: 3, interest: 4 };
    if (stepMap[key]) {
      progressWrap.classList.remove("hidden");
      progressFill.style.width = `${(stepMap[key] / 4) * 100}%`;
      progressText.textContent = `Passo ${stepMap[key]} de 4`;
    } else {
      progressWrap.classList.add("hidden");
    }

    if (key === "welcome") {
      btnResetTop.classList.add("hidden");
      stopSpeaking();
      startWelcomePreview();
    } else {
      btnResetTop.classList.remove("hidden");
      stopWelcomePreview();
    }

    if (key === "name") {
      setTimeout(() => $("#input-name").focus(), 120);
    }

    resetInactivityTimer();
  }

  // ---------- WELCOME ANIMATED PREVIEW ----------
  let previewTick = 0;
  function startWelcomePreview() {
    stopWelcomePreview();
    const draw = () => {
      SVG.render(welcomeAvatarMount, {
        colorIdx: previewTick % SVG.counts.colors,
        hairIdx: previewTick % SVG.counts.hairs,
        accIdx: previewTick % SVG.counts.accessories,
        mood: "happy",
        mouthOpen: 0
      });
      previewTick++;
    };
    draw();
    state.welcomePreviewTimer = setInterval(draw, 2200);
  }

  function stopWelcomePreview() {
    if (state.welcomePreviewTimer) {
      clearInterval(state.welcomePreviewTimer);
      state.welcomePreviewTimer = null;
    }
  }

  // ---------- BUILD CHOICE CARDS ----------
  function renderChoiceCards() {
    $("#subject-grid").innerHTML = DATA.subjects
      .map(
        (s) => `
      <button class="choice-card" type="button" data-subject="${s.id}">
        <span class="choice-emoji">${s.emoji}</span>
        <div>
          <div class="choice-title">${s.title}</div>
          <div class="choice-desc">${s.subtitle}</div>
        </div>
      </button>`
      )
      .join("");

    $("#personality-grid").innerHTML = DATA.personalities
      .map(
        (p) => `
      <button class="choice-card" type="button" data-personality="${p.id}">
        <span class="choice-emoji">${p.emoji}</span>
        <div>
          <div class="choice-title">${p.title}</div>
          <div class="choice-desc">${p.desc}</div>
        </div>
      </button>`
      )
      .join("");

    $("#interest-grid").innerHTML = DATA.interests
      .map(
        (i) => `
      <button class="choice-card" type="button" data-interest="${i.id}">
        <span class="choice-emoji">${i.emoji}</span>
        <div>
          <div class="choice-title">${i.title}</div>
          <div class="choice-desc">${i.desc}</div>
        </div>
      </button>`
      )
      .join("");

    // Event delegation
    $("#subject-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-subject]");
      if (!btn) return;
      state.subjectId = btn.dataset.subject;
      showScreen("personality");
    });

    $("#personality-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-personality]");
      if (!btn) return;
      state.personalityId = btn.dataset.personality;
      showScreen("interest");
    });

    $("#interest-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-interest]");
      if (!btn) return;
      state.interestId = btn.dataset.interest;
      launchTutor();
    });
  }

  // ---------- VOICE ENGINE (PRIORITIZES NATURAL PT-BR VOICES) ----------
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    const all = window.speechSynthesis.getVoices();
    if (!all.length) return;

    const ptVoices = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith("pt"));
    state.availableVoices = ptVoices.length ? ptVoices : all;

    // Pick best Portuguese voice automatically if none saved
    if (!state.selectedVoiceURI || !state.availableVoices.some((v) => v.voiceURI === state.selectedVoiceURI)) {
      const best = pickBestPortugueseVoice(state.availableVoices);
      if (best) state.selectedVoiceURI = best.voiceURI;
    }

    updateVoiceUI();
  }

  function pickBestPortugueseVoice(voices) {
    const score = (v) => {
      const name = (v.name || "").toLowerCase();
      const lang = (v.lang || "").toLowerCase();
      let s = 0;
      if (lang.includes("pt-br") || lang.includes("pt_br")) s += 30;
      if (name.includes("natural")) s += 50;
      if (name.includes("francisca") || name.includes("antonio") || name.includes("thalita")) s += 40;
      if (name.includes("online")) s += 20;
      if (name.includes("google")) s += 25;
      if (name.includes("microsoft")) s += 15;
      return s;
    };
    return [...voices].sort((a, b) => score(b) - score(a))[0] || null;
  }

  function getActiveVoice() {
    return state.availableVoices.find((v) => v.voiceURI === state.selectedVoiceURI) || state.availableVoices[0] || null;
  }

  function updateVoiceUI() {
    const active = getActiveVoice();
    const labelEl = $("#active-voice-label");
    if (active) {
      const shortName = active.name.replace(/Microsoft |Google |Online \(Natural\) - Portuguese \(Brazil\)/gi, "").trim();
      labelEl.textContent = shortName.slice(0, 18) || "Voz PT-BR";
    } else {
      labelEl.textContent = "Sem voz";
    }

    const select = $("#voice-select");
    select.innerHTML = state.availableVoices
      .map((v) => `<option value="${v.voiceURI}" ${v.voiceURI === state.selectedVoiceURI ? "selected" : ""}>${v.name} (${v.lang})</option>`)
      .join("");
  }

  function speakText(text, personality) {
    stopSpeaking();
    if (!("speechSynthesis" in window)) return;

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "pt-BR";
    utter.rate = personality ? personality.voiceRate : 1.0;
    utter.pitch = personality ? personality.voicePitch : 1.0;

    const voice = getActiveVoice();
    if (voice) utter.voice = voice;

    utter.onstart = () => {
      speakingIndicator.classList.remove("hidden");
      startLipSync();
    };

    utter.onboundary = () => {
      // Accentuate mouth movement on word boundaries
      const level = 1 + Math.floor(Math.random() * 3);
      SVG.updateMouth(stageAvatarMount, state.avatar.mood, level);
    };

    utter.onend = () => {
      stopLipSync();
      speakingIndicator.classList.add("hidden");
    };

    utter.onerror = () => {
      stopLipSync();
      speakingIndicator.classList.add("hidden");
    };

    window.speechSynthesis.speak(utter);
  }

  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    stopLipSync();
    speakingIndicator.classList.add("hidden");
  }

  function startLipSync() {
    stopLipSync();
    let frame = 0;
    const pattern = [1, 3, 2, 0, 2, 3, 1, 2];
    state.lipSyncTimer = setInterval(() => {
      SVG.updateMouth(stageAvatarMount, state.avatar.mood, pattern[frame % pattern.length]);
      frame++;
    }, 120);
  }

  function stopLipSync() {
    if (state.lipSyncTimer) {
      clearInterval(state.lipSyncTimer);
      state.lipSyncTimer = null;
    }
    if (stageAvatarMount.innerHTML) {
      SVG.updateMouth(stageAvatarMount, state.avatar.mood, 0);
    }
  }

  // ---------- LAUNCH TUTOR STAGE ----------
  function launchTutor() {
    const personality = DATA.personalities.find((p) => p.id === state.personalityId);
    const subject = DATA.subjects.find((s) => s.id === state.subjectId);
    const interest = DATA.interests.find((i) => i.id === state.interestId);
    const visitorName = state.name.trim() || "Visitante";

    $("#loading-title").textContent = `Criando ${personality.tutorName} para ${visitorName}...`;
    showScreen("loading");

    // Configure avatar defaults from personality
    state.avatar = {
      colorIdx: personality.defaultColor,
      hairIdx: personality.defaultHair,
      accIdx: personality.defaultAccessory,
      mood: "happy"
    };

    // Build personalized speech script
    const introTemplate = personality.intros[Math.floor(Math.random() * personality.intros.length)];
    const intro = introTemplate
      .replace("{name}", visitorName)
      .replace("{topic}", subject.topicLabel);
    const explanation = DATA.explanations[subject.id][interest.id];
    const fullSpeech = `${intro} ${explanation}`;
    state.currentSpeechText = fullSpeech;

    setTimeout(() => {
      $("#tutor-name-display").textContent = personality.tutorName;
      $("#tutor-meta-display").textContent = `${subject.title} • ${personality.title} • ${interest.title}`;
      $("#tutor-role-badge").textContent = `${subject.emoji} ${subject.title}`;
      $("#subtitle-text").textContent = fullSpeech;

      SVG.render(stageAvatarMount, state.avatar);
      renderChallenge(subject, personality, visitorName);

      showScreen("stage");
      speakText(fullSpeech, personality);
    }, 950);
  }

  function renderChallenge(subject, personality, visitorName) {
    const ch = subject.challenge;
    $("#challenge-question").textContent = ch.question;
    const feedbackEl = $("#challenge-feedback");
    feedbackEl.classList.add("hidden");
    feedbackEl.classList.remove("is-correct");

    // Shuffle options slightly so correct isn't always first
    const shuffled = [...ch.options].sort(() => Math.random() - 0.5);
    const optionsEl = $("#challenge-options");
    optionsEl.innerHTML = shuffled
      .map(
        (opt, idx) =>
          `<button class="challenge-opt" type="button" data-idx="${idx}" data-correct="${opt.correct}">${opt.text}</button>`
      )
      .join("");

    optionsEl.onclick = (e) => {
      const btn = e.target.closest(".challenge-opt");
      if (!btn || btn.disabled) return;

      const isCorrect = btn.dataset.correct === "true";
      optionsEl.querySelectorAll(".challenge-opt").forEach((b) => {
        b.disabled = true;
        if (b.dataset.correct === "true") b.classList.add("correct");
      });
      if (!isCorrect) btn.classList.add("wrong");

      const prefix = (isCorrect ? personality.winPrefix : personality.retryPrefix).replace("{name}", visitorName);
      const body = isCorrect ? ch.winNote : ch.retryNote;
      const reaction = `${prefix} ${body}`;

      state.avatar.mood = isCorrect ? "celebrate" : "encourage";
      SVG.render(stageAvatarMount, state.avatar);

      feedbackEl.textContent = reaction;
      feedbackEl.classList.remove("hidden");
      if (isCorrect) feedbackEl.classList.add("is-correct");

      speakText(reaction, personality);
    };
  }

  // ---------- RESET & INACTIVITY (EXHIBITION KIOSK) ----------
  function fullReset() {
    stopSpeaking();
    state.name = "";
    state.subjectId = null;
    state.personalityId = null;
    state.interestId = null;
    $("#input-name").value = "";
    showScreen("welcome");
  }

  function resetInactivityTimer() {
    if (state.inactivityTimer) clearTimeout(state.inactivityTimer);
    // Return to welcome screen after 2 minutes idle in exhibition mode
    state.inactivityTimer = setTimeout(() => {
      if (!screens.welcome.classList.contains("active")) {
        fullReset();
      }
    }, 120000);
  }

  // ---------- WIRE UP EVENTS ----------
  function bindEvents() {
    $("#btn-start").addEventListener("click", () => showScreen("name"));

    $("#form-name").addEventListener("submit", (e) => {
      e.preventDefault();
      state.name = $("#input-name").value.trim();
      showScreen("subject");
    });

    $("#btn-skip-name").addEventListener("click", () => {
      state.name = "";
      showScreen("subject");
    });

    document.querySelectorAll(".btn-back").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.back.replace("screen-", "");
        showScreen(target);
      });
    });

    $("#btn-replay").addEventListener("click", () => {
      const p = DATA.personalities.find((x) => x.id === state.personalityId);
      speakText(state.currentSpeechText, p);
    });

    $("#btn-stop-audio").addEventListener("click", stopSpeaking);
    $("#btn-new-visitor").addEventListener("click", fullReset);
    $("#btn-reset-top").addEventListener("click", fullReset);

    $("#btn-try-another").addEventListener("click", () => {
      stopSpeaking();
      showScreen("subject");
    });

    // Live SVG Customization buttons
    $("#btn-cycle-color").addEventListener("click", () => {
      state.avatar.colorIdx = (state.avatar.colorIdx + 1) % SVG.counts.colors;
      SVG.render(stageAvatarMount, state.avatar);
    });

    $("#btn-cycle-accessory").addEventListener("click", () => {
      state.avatar.accIdx = (state.avatar.accIdx + 1) % SVG.counts.accessories;
      SVG.render(stageAvatarMount, state.avatar);
    });

    $("#btn-cycle-hair").addEventListener("click", () => {
      state.avatar.hairIdx = (state.avatar.hairIdx + 1) % SVG.counts.hairs;
      SVG.render(stageAvatarMount, state.avatar);
    });

    // Voice modal
    const modal = $("#voice-modal");
    const closeModal = () => modal.classList.add("hidden");

    $("#btn-voice-settings").addEventListener("click", () => {
      loadVoices();
      modal.classList.remove("hidden");
    });

    $("#btn-close-modal").addEventListener("click", closeModal);
    $("#voice-modal-backdrop").addEventListener("click", closeModal);

    $("#btn-test-voice").addEventListener("click", () => {
      state.selectedVoiceURI = $("#voice-select").value;
      speakText("Olá! Eu sou o seu Tutor 2041. Estou pronto para a exposição!", null);
    });

    $("#btn-save-voice").addEventListener("click", () => {
      state.selectedVoiceURI = $("#voice-select").value;
      localStorage.setItem("tutor2041_voice", state.selectedVoiceURI);
      updateVoiceUI();
      closeModal();
    });

    // Reset inactivity timer on user interaction
    ["click", "keydown", "touchstart"].forEach((evt) => {
      document.addEventListener(evt, resetInactivityTimer, { passive: true });
    });
  }

  // ---------- INIT ----------
  renderChoiceCards();
  bindEvents();
  startWelcomePreview();

  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
})();
