(function () {
  const i18n = window.RESUME_I18N || {};
  const colorMap = {
    "brand-primary": ["text-red-400", "bg-red-600", "hover:border-red-500/50"],
    "brand-accent": ["text-amber-400", "bg-amber-600", "hover:border-amber-500/50"],
    "red-500": ["text-red-400", "bg-red-600", "hover:border-red-500/50"],
    "yellow-500": ["text-yellow-400", "bg-yellow-500", "hover:border-yellow-500/50"],
    "stone-400": ["text-stone-300", "bg-stone-500", "hover:border-stone-400/60"],
    "stone-500": ["text-stone-400", "bg-stone-600", "hover:border-stone-500/60"]
  };

  const motionApi = window.Motion || null;
  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = reducedQuery.matches;
  let currentLang = "zh";
  let projectIndex = 0;
  let projectGroupIndex = 0;
  let carouselBound = false;
  let printProjectMode = false;
  let langBusy = false;
  let pendingLang = null;
  let kpiToken = 0;
  let kpiPlayed = false;
  let hoverStop = null;
  let inViewStops = [];
  let scrollStop = null;
  let glowAnims = [];

  function canAnimate() {
    return Boolean(motionApi && motionApi.animate && !reduced);
  }

  function afterAnim(anim, cb, ms) {
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      cb();
    }
    if (anim && anim.finished && typeof anim.finished.then === "function") {
      anim.finished.then(finish).catch(finish);
    }
    setTimeout(finish, ms || 900);
  }

  function markVisible(el) {
    if (!el) return;
    el.classList.add("is-in");
    el.dataset.revealed = "1";
    el.style.opacity = "1";
    if (!el.classList.contains("timeline-node") && !el.classList.contains("diamond-shape")) {
      el.style.transform = "none";
    }
  }

  function showEverything() {
    document.documentElement.classList.remove("motion-pending");
    document.querySelectorAll(".pre-anim, .reveal, .exp-card, .timeline-node, .kpi-card").forEach(markVisible);
    const line = document.getElementById("timeline-line");
    if (line) line.style.transform = "scaleY(1)";
  }

  function renderExps(exps) {
    return exps.map(function (e, idx) {
      const mapped = colorMap[e.color] || colorMap["brand-primary"];
      const tc = mapped[0];
      const dc = mapped[1];
      const hc = mapped[2];
      const band = idx === 0 ? '<div class="tribal-band"></div>' : "";
      const items = e.items.map(function (it) { return "<li>" + it + "</li>"; }).join("");
      return (
        '<div class="exp-card glass-panel p-6 md:p-7 rounded-xl flex flex-col md:flex-row gap-5 md:gap-8 ' + hc + ' transition duration-300 relative">' +
          band +
          '<div class="timeline-node hidden md:block absolute left-[-6px] top-9 w-3.5 h-3.5 diamond-shape ' + dc + ' border-2 border-stone-900 z-10"></div>' +
          '<div class="md:w-1/3 flex flex-col border-b md:border-b-0 md:border-r border-stone-700/80 pb-4 md:pb-0 md:pr-6 shrink-0">' +
            '<div class="flex flex-wrap items-center gap-2 mb-2">' +
              '<span class="' + tc + ' font-bold text-sm tracking-wide">' + e.time + "</span>" +
              '<span class="text-[11px] bg-stone-800 border border-stone-600/80 text-stone-200 px-2 py-0.5 rounded-sm">' + e.badge + "</span>" +
            "</div>" +
            '<h4 class="text-lg font-black text-white mb-1.5 leading-snug">' + e.role + "</h4>" +
            '<p class="text-stone-400 text-xs md:text-sm flex items-start gap-2"><i class="fa-regular fa-building mt-0.5 shrink-0"></i><span>' + e.comp + "</span></p>" +
          "</div>" +
          '<div class="md:w-2/3">' +
            '<ul class="list-disc list-outside ml-4 text-stone-300 space-y-2 text-sm leading-relaxed">' + items + "</ul>" +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  function applyLang(lang) {
    document.querySelectorAll(".lang-btn").forEach(function (b) { b.classList.remove("active"); });
    const activeBtn = document.getElementById("btn-" + lang);
    if (activeBtn) activeBtn.classList.add("active");
    document.documentElement.lang = lang === "en" ? "en" : (lang === "jp" ? "ja" : (lang === "th" ? "th" : (lang === "es" ? "es" : "zh-TW")));
    const dict = i18n[lang];
    if (!dict) return;
    document.title = dict.page_title || document.title;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    const expList = document.getElementById("exp-list");
    if (expList && dict.exps) expList.innerHTML = renderExps(dict.exps);
    currentLang = lang;
    renderProjects(lang);
    decorateDynamicContent();
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function projectPack(lang) {
    return (window.RESUME_PROJECTS || {})[lang || currentLang] || {};
  }

  function projectGroups(lang) {
    const pack = projectPack(lang);
    return pack.groups || [];
  }

  function currentGroup(lang) {
    const groups = projectGroups(lang);
    if (!groups.length) return null;
    projectGroupIndex = ((projectGroupIndex % groups.length) + groups.length) % groups.length;
    return groups[projectGroupIndex];
  }

  function projectCount() {
    const grid = document.getElementById("project-grid");
    return grid ? grid.querySelectorAll(".project-card").length : 0;
  }

  function renderProjectCard(item, pack, idx) {
    const tone = item.tone || "brand-primary";
    const points = (item.points || []).map(function (point) {
      return "<div>" + escapeHtml(point) + "</div>";
    }).join("");
    const tags = (item.tags || []).map(function (tag) {
      return "<span class='tag'>" + escapeHtml(tag) + "</span>";
    }).join("");
    const video = item.video
      ? "<video class='project-video' controls preload='metadata' playsinline><source src='" + escapeHtml(item.video) + "' type='video/mp4'></video>"
      : "";
    const links = [];
    if (item.video) {
      links.push("<a class='project-link' href='" + escapeHtml(item.video) + "' target='_blank' rel='noopener'>" + escapeHtml(pack.watch) + "</a>");
    }
    if (item.repo) {
      links.push("<a class='project-link' href='" + escapeHtml(item.repo) + "' target='_blank' rel='noopener'>" + escapeHtml(pack.repo) + "</a>");
    }
    if (item.site) {
      links.push("<a class='project-link' href='" + escapeHtml(item.site) + "' target='_blank' rel='noopener'>" + escapeHtml(pack.site) + "</a>");
    }
    return (
      "<article class='project-card glass-panel p-6 rounded-xl transition duration-300 flex flex-col' data-project-index='" + idx + "'>" +
        "<div class='w-11 h-11 bg-stone-800 text-" + escapeHtml(tone) + " border border-stone-600/40 rounded-lg flex items-center justify-center mb-4 diamond-shape'><i class='fa-solid " + escapeHtml(item.icon) + " text-lg' style='transform: rotate(-45deg);'></i></div>" +
        (item.meta ? "<p class='project-meta'>" + escapeHtml(item.meta) + "</p>" : "") +
        "<h4 class='text-white font-bold mb-2'>" + escapeHtml(item.title) + "</h4>" +
        "<p class='text-stone-400 text-sm mb-3'>" + escapeHtml(item.desc) + "</p>" +
        video +
        (points ? "<div class='mt-auto border-t border-stone-700/50 pt-3 space-y-1 text-xs font-bold text-stone-200'>" + points + "</div>" : "") +
        (tags ? "<div class='mt-3 flex flex-wrap gap-1.5 text-xs'>" + tags + "</div>" : "") +
        (links.length ? "<div class='project-links'>" + links.join("") + "</div>" : "") +
      "</article>"
    );
  }

  function updateProjectStatus(lang) {
    const pack = projectPack(lang);
    const status = document.getElementById("project-status");
    const title = document.getElementById("project-group-title");
    const groups = projectGroups(lang);
    const group = currentGroup(lang);
    const total = projectCount();
    if (title && group) title.textContent = group.title || "";
    document.querySelectorAll("#project-group-tabs .project-group-tab").forEach(function (tab, idx) {
      tab.classList.toggle("is-active", idx === projectGroupIndex);
      tab.setAttribute("aria-selected", idx === projectGroupIndex ? "true" : "false");
    });
    if (!status || !total || !group) return;
    const cardText = (pack.of || "{n}/{total}").replace("{n}", String(projectIndex + 1)).replace("{total}", String(total));
    const groupText = (pack.groupOf || "{g}/{gtotal}").replace("{g}", String(projectGroupIndex + 1)).replace("{gtotal}", String(groups.length));
    status.textContent = groupText + " · " + cardText;
  }

  function showProject(index, lang) {
    const grid = document.getElementById("project-grid");
    const total = projectCount();
    if (!grid || !total) return;
    projectIndex = ((index % total) + total) % total;
    const card = grid.querySelectorAll(".project-card")[projectIndex];
    if (!card) return;
    const left = card.offsetLeft - grid.offsetLeft;
    if (reduced) grid.scrollLeft = left;
    else grid.scrollTo({ left: left, behavior: "smooth" });
    updateProjectStatus(lang);
  }

  function showGroup(index, lang) {
    const groups = projectGroups(lang);
    if (!groups.length) return;
    projectGroupIndex = ((index % groups.length) + groups.length) % groups.length;
    projectIndex = 0;
    renderProjects(lang || currentLang, true);
  }

  function bindCarousel() {
    const root = document.getElementById("project-carousel");
    const grid = document.getElementById("project-grid");
    const prev = document.getElementById("project-prev");
    const next = document.getElementById("project-next");
    const groupPrev = document.getElementById("project-group-prev");
    const groupNext = document.getElementById("project-group-next");
    if (!root || !grid) return;
    if (!carouselBound) {
      if (prev) prev.addEventListener("click", function () { showProject(projectIndex - 1); });
      if (next) next.addEventListener("click", function () { showProject(projectIndex + 1); });
      if (groupPrev) groupPrev.addEventListener("click", function () { showGroup(projectGroupIndex - 1); });
      if (groupNext) groupNext.addEventListener("click", function () { showGroup(projectGroupIndex + 1); });
      const tabs = document.getElementById("project-group-tabs");
      if (tabs) {
        tabs.addEventListener("click", function (event) {
          const tab = event.target.closest(".project-group-tab");
          if (!tab) return;
          showGroup(parseInt(tab.getAttribute("data-group-index"), 10) || 0);
        });
      }
      root.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          showProject(projectIndex - 1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          showProject(projectIndex + 1);
        } else if (event.key === "Home") {
          event.preventDefault();
          showProject(0);
        } else if (event.key === "End") {
          event.preventDefault();
          showProject(projectCount() - 1);
        } else if (event.key === "PageUp") {
          event.preventDefault();
          showGroup(projectGroupIndex - 1);
        } else if (event.key === "PageDown") {
          event.preventDefault();
          showGroup(projectGroupIndex + 1);
        }
      });
      grid.addEventListener("scroll", function () {
        const cards = grid.querySelectorAll(".project-card");
        if (!cards.length) return;
        let nearest = 0;
        let best = Infinity;
        cards.forEach(function (card, idx) {
          const dist = Math.abs(card.offsetLeft - grid.offsetLeft - grid.scrollLeft);
          if (dist < best) {
            best = dist;
            nearest = idx;
          }
        });
        if (nearest !== projectIndex) {
          projectIndex = nearest;
          updateProjectStatus();
        }
      }, { passive: true });
      carouselBound = true;
    }
    showProject(Math.min(projectIndex, Math.max(projectCount() - 1, 0)));
  }

  function renderPrintProjects(lang) {
    const host = document.getElementById("project-print-groups");
    const pack = projectPack(lang);
    if (!host || !pack.groups) return;
    host.innerHTML = pack.groups.map(function (group) {
      const cards = (group.items || []).map(function (item, idx) {
        return renderProjectCard(item, pack, idx);
      }).join("");
      return (
        "<section class='project-print-group' data-group-id='" + escapeHtml(group.id || "") + "'>" +
          "<h4 class='project-group-title'>" + escapeHtml(group.title || "") + "</h4>" +
          cards +
        "</section>"
      );
    }).join("");
  }

  function renderProjects(lang, keepScroll) {
    const grid = document.getElementById("project-grid");
    const pack = projectPack(lang);
    const groups = projectGroups(lang);
    const tabs = document.getElementById("project-group-tabs");
    const group = currentGroup(lang);
    if (!grid || !pack || !groups.length || !group) return;
    if (printProjectMode) {
      renderPrintProjects(lang);
      return;
    }
    if (tabs) {
      tabs.innerHTML = groups.map(function (item, idx) {
        return (
          "<button type='button' class='project-group-tab" + (idx === projectGroupIndex ? " is-active" : "") + "' role='tab' data-group-index='" + idx + "' aria-selected='" + (idx === projectGroupIndex ? "true" : "false") + "'>" +
            escapeHtml(item.title || "") +
          "</button>"
        );
      }).join("");
    }
    grid.innerHTML = (group.items || []).map(function (item, idx) {
      return renderProjectCard(item, pack, idx);
    }).join("");
    renderPrintProjects(lang);
    if (!keepScroll) projectIndex = Math.min(projectIndex, Math.max((group.items || []).length - 1, 0));
    bindCarousel();
    updateProjectStatus(lang);
  }

  function decorateDynamicContent() {
    document.querySelectorAll("#skills [data-i18n='skills_desc'] > div").forEach(function (el) {
      el.classList.add("skill-card");
    });
    document.querySelectorAll("#project-grid .project-card").forEach(function (el) {
      el.classList.add("project-card");
    });
    document.querySelectorAll(".kpi-num").forEach(function (el) {
      el.dataset.final = el.textContent.trim();
      el.textContent = el.dataset.final;
    });
  }

  function fadeTargets() {
    return document.querySelectorAll("main [data-i18n], #exp-list, #project-carousel, footer [data-i18n], .nav-links [data-i18n]");
  }

  function finishLangSwitch() {
    fadeTargets().forEach(function (el) { el.style.opacity = "1"; });
    document.querySelectorAll("#exp-list .exp-card.is-in").forEach(function (el) { el.style.opacity = "1"; });
    langBusy = false;
    if (pendingLang && pendingLang !== currentLang) {
      const nextLang = pendingLang;
      pendingLang = null;
      setLang(nextLang);
    } else {
      pendingLang = null;
    }
  }

  function setLang(lang) {
    if (!i18n[lang]) return;
    if (langBusy) {
      pendingLang = lang;
      return;
    }
    if (lang === currentLang && document.getElementById("btn-" + lang) && document.getElementById("btn-" + lang).classList.contains("active")) {
      return;
    }
    kpiToken += 1;
    const targets = fadeTargets();
    if (!canAnimate()) {
      applyLang(lang);
      bindInteractive();
      revealVisibleNow();
      return;
    }
    langBusy = true;
    const fadeOut = motionApi.animate(targets, { opacity: [1, 0.28] }, { duration: 0.16, ease: "easeOut" });
    afterAnim(fadeOut, function () {
      try {
        applyLang(lang);
        const next = fadeTargets();
        next.forEach(function (el) { el.style.opacity = "0.28"; });
        bindInteractive();
        revealVisibleNow();
        const fadeIn = motionApi.animate(next, { opacity: [0.28, 1] }, { duration: 0.22, ease: "easeOut" });
        afterAnim(fadeIn, finishLangSwitch, 400);
      } catch (err) {
        applyLang(lang);
        bindInteractive();
        revealVisibleNow();
        finishLangSwitch();
      }
    }, 280);
  }

  function revealElement(el, delay) {
    if (!el || el.dataset.revealed === "1") return;
    el.dataset.revealed = "1";
    if (!canAnimate()) {
      markVisible(el);
      return;
    }
    afterAnim(motionApi.animate(el, { opacity: [0, 1], y: [16, 0] }, {
      duration: 0.55,
      delay: delay || 0,
      ease: [0.16, 1, 0.3, 1]
    }), function () {
      markVisible(el);
    }, 800);
  }

  function countKpi(el) {
    const finalText = (el.dataset.final || el.textContent || "").trim();
    el.dataset.final = finalText;
    const token = kpiToken;
    const printing = window.matchMedia && window.matchMedia("print").matches;
    if (!canAnimate() || printing || !/\d/.test(finalText)) {
      el.textContent = finalText;
      return;
    }
    const tokens = [];
    const re = /\d+/g;
    let last = 0;
    let match;
    while ((match = re.exec(finalText))) {
      if (match.index > last) tokens.push({ type: "text", value: finalText.slice(last, match.index) });
      tokens.push({ type: "num", value: parseInt(match[0], 10) });
      last = match.index + match[0].length;
    }
    if (last < finalText.length) tokens.push({ type: "text", value: finalText.slice(last) });
    afterAnim(motionApi.animate(0, 1, {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: function (progress) {
        if (token !== kpiToken) return;
        if (window.matchMedia && window.matchMedia("print").matches) {
          el.textContent = finalText;
          return;
        }
        el.textContent = tokens.map(function (part) {
          if (part.type === "text") return part.value;
          return String(Math.round(part.value * progress));
        }).join("");
      }
    }), function () {
      if (token !== kpiToken) return;
      el.textContent = finalText;
    }, 1100);
  }

  function playKpis() {
    if (kpiPlayed) return;
    kpiPlayed = true;
    document.querySelectorAll(".kpi-num").forEach(function (el, idx) {
      setTimeout(function () { countKpi(el); }, reduced ? 0 : idx * 80);
    });
    if (canAnimate()) {
      motionApi.animate(".kpi-card", { opacity: [0, 1], y: [14, 0] }, {
        duration: 0.5,
        delay: motionApi.stagger ? motionApi.stagger(0.07) : 0,
        ease: [0.16, 1, 0.3, 1]
      });
    } else {
      document.querySelectorAll(".kpi-card").forEach(function (el) {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
    }
  }

  function revealVisibleNow() {
    document.querySelectorAll(".reveal, .exp-card").forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        revealElement(el);
        const node = el.querySelector(".timeline-node");
        if (node) markVisible(node);
      } else if (!el.classList.contains("is-in")) {
        el.style.opacity = "0";
      }
    });
  }

  function stopObservers() {
    inViewStops.forEach(function (stop) { if (typeof stop === "function") stop(); });
    inViewStops = [];
    if (typeof hoverStop === "function") hoverStop();
    hoverStop = null;
    if (typeof scrollStop === "function") scrollStop();
    scrollStop = null;
  }

  function bindInteractive() {
    stopObservers();
    decorateDynamicContent();
    if (!motionApi || !motionApi.inView) {
      showEverything();
      return;
    }

    if (!kpiPlayed) {
      const kpiStop = motionApi.inView("#kpi-grid", function () { playKpis(); }, { amount: 0.35 });
      inViewStops.push(kpiStop);
    }

    document.querySelectorAll(".reveal").forEach(function (el) {
      if (el.classList.contains("is-in")) return;
      if (el.dataset.revealed === "1") return;
      const stop = motionApi.inView(el, function () {
        revealElement(el);
        if (el.id === "experience") playTimeline();
      }, { amount: 0.12, margin: "0px 0px -8% 0px" });
      inViewStops.push(stop);
    });

    document.querySelectorAll("#exp-list .exp-card").forEach(function (card, idx) {
      if (card.classList.contains("is-in") || card.dataset.revealed === "1") {
        markVisible(card);
        const nodeDone = card.querySelector(".timeline-node");
        if (nodeDone) markVisible(nodeDone);
        return;
      }
      card.style.opacity = "0";
      const stop = motionApi.inView(card, function () {
        revealElement(card, Math.min(idx * 0.04, 0.16));
        const node = card.querySelector(".timeline-node");
        if (node && canAnimate()) {
          afterAnim(motionApi.animate(node, { opacity: [0, 1] }, { duration: 0.4, ease: [0.16, 1, 0.3, 1] }), function () {
            markVisible(node);
          }, 500);
        } else if (node) {
          markVisible(node);
        }
      }, { amount: 0.2, margin: "0px 0px -6% 0px" });
      inViewStops.push(stop);
    });

    const experience = document.getElementById("experience");
    if (experience && experience.classList.contains("is-in")) playTimeline();

    if (canAnimate() && motionApi.hover) {
      const hoverNodes = document.querySelectorAll(".tag, .skill-card, .project-card, .exp-card, .kpi-card");
      hoverStop = motionApi.hover(hoverNodes, function (el) {
        el.classList.add("is-hot");
        const lift = el.classList.contains("tag") ? -2 : -5;
        motionApi.animate(el, { y: lift }, { duration: 0.2, ease: "easeOut" });
        return function () {
          el.classList.remove("is-hot");
          motionApi.animate(el, { y: 0 }, { duration: 0.22, ease: "easeOut" });
        };
      });
    }
  }

  function playTimeline() {
    const line = document.getElementById("timeline-line");
    const section = document.getElementById("experience");
    if (!line || !section) return;
    if (!canAnimate() || !motionApi.scroll) {
      line.style.transform = "scaleY(1)";
      return;
    }
    line.style.transform = "scaleY(0)";
    const animation = motionApi.animate(line, { scaleY: [0, 1] }, { ease: "linear" });
    scrollStop = motionApi.scroll(animation, {
      target: section,
      offset: ["start 80%", "end 35%"]
    });
  }

  function playEntrance() {
    const nav = document.getElementById("site-nav");
    const hero = document.querySelector(".hero-panel");
    const kpi = document.getElementById("kpi-grid");
    [nav, hero, kpi].forEach(function (el) {
      if (!el) return;
      el.style.opacity = "0";
    });
    document.documentElement.classList.remove("motion-pending");
    if (!canAnimate()) {
      showEverything();
      playKpis();
      return;
    }
    if (nav) afterAnim(motionApi.animate(nav, { opacity: [0, 1], y: [-14, 0] }, { duration: 0.5, ease: [0.16, 1, 0.3, 1] }), function () { markVisible(nav); }, 700);
    if (hero) afterAnim(motionApi.animate(hero, { opacity: [0, 1], y: [18, 0] }, { duration: 0.62, delay: 0.08, ease: [0.16, 1, 0.3, 1] }), function () { markVisible(hero); }, 900);
    if (kpi) afterAnim(motionApi.animate(kpi, { opacity: [0, 1], y: [16, 0] }, { duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }), function () { markVisible(kpi); }, 1000);
    document.querySelectorAll(".ambient-glow").forEach(function (glow, idx) {
      glowAnims.push(motionApi.animate(glow, {
        x: idx === 0 ? [0, 28, 0] : [0, -22, 0],
        y: idx === 0 ? [0, 18, 0] : [0, -16, 0]
      }, { duration: idx === 0 ? 18 : 22, repeat: Infinity, ease: "easeInOut" }));
    });
  }

  function preparePrint() {
    if (document.getAnimations) {
      document.getAnimations().forEach(function (anim) {
        try { anim.finish(); } catch (err) {
          try { anim.cancel(); } catch (err2) {}
        }
      });
    }
    showEverything();
    document.querySelectorAll(".kpi-num").forEach(function (el) {
      if (el.dataset.final) el.textContent = el.dataset.final;
    });
    glowAnims.forEach(function (anim) { if (anim && anim.stop) anim.stop(); });
    printProjectMode = true;
    renderPrintProjects(currentLang);
    document.querySelectorAll("#exp-list, #exp-list .exp-card, #project-grid, #project-grid .project-card, #project-print-groups, #project-print-groups .project-card, .reveal, .pre-anim, [data-i18n]").forEach(function (el) {
      el.style.opacity = "1";
      if (!el.classList.contains("timeline-node") && !el.classList.contains("diamond-shape")) {
        el.style.transform = "none";
      }
    });
  }

  window.renderExps = renderExps;
  window.setLang = setLang;

  document.addEventListener("DOMContentLoaded", function () {
    renderProjects("zh");
    decorateDynamicContent();
    if (!motionApi) {
      document.documentElement.classList.add("motion-fallback");
      showEverything();
      playKpis();
      return;
    }
    playEntrance();
    bindInteractive();
    setTimeout(function () {
      const hero = document.querySelector(".hero-panel");
      const heroHidden = hero && parseFloat(window.getComputedStyle(hero).opacity) < 0.9;
      if (document.documentElement.classList.contains("motion-pending") || heroHidden) showEverything();
      document.querySelectorAll(".kpi-num").forEach(function (el) {
        if (el.dataset.final) el.textContent = el.dataset.final;
      });
    }, 2200);
  });

  window.addEventListener("beforeprint", preparePrint);
  if (window.matchMedia) {
    const printQuery = window.matchMedia("print");
    const onPrintChange = function (event) {
      if (event.matches) preparePrint();
    };
    if (typeof printQuery.addEventListener === "function") printQuery.addEventListener("change", onPrintChange);
    else if (typeof printQuery.addListener === "function") printQuery.addListener(onPrintChange);
  }
  window.addEventListener("afterprint", function () {
    printProjectMode = false;
    renderProjects(currentLang, true);
    document.querySelectorAll(".kpi-num").forEach(function (el) {
      if (el.dataset.final) el.textContent = el.dataset.final;
    });
  });

  if (typeof reducedQuery.addEventListener === "function") {
    reducedQuery.addEventListener("change", function (event) {
      reduced = event.matches;
      document.documentElement.classList.toggle("reduce-motion", reduced);
      if (reduced) {
        glowAnims.forEach(function (anim) { if (anim && anim.stop) anim.stop(); });
        showEverything();
      }
    });
  }

  initCursorTrail();

  function initCursorTrail() {
  const glowEl = document.getElementById("cursor-glow");
  const canvas = document.getElementById("cursor-trail-canvas");
  if (!glowEl || !canvas || !canvas.getContext) return;

  const ctx = canvas.getContext("2d");
  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const CONFIG = {
    brightness: 1.1,
    bgGlowOpacity: 1,
    whiteCore: true,
    maxParticles: 72,
    spawnStride: 14
  };
  const PALETTE = [
    { r: 220, g: 38, b: 38 },
    { r: 239, g: 68, b: 68 },
    { r: 248, g: 113, b: 113 },
    { r: 217, g: 119, b: 6 },
    { r: 245, g: 158, b: 11 },
    { r: 251, g: 191, b: 36 },
    { r: 255, g: 237, b: 213 },
    { r: 254, g: 243, b: 199 }
  ];
  const GLOW_RADIUS = 280;
  const particles = [];
  let width = 0;
  let height = 0;
  let lastX = null;
  let lastY = null;
  let rafId = 0;
  let running = false;
  let printing = false;
  let pendingGlowX = null;
  let pendingGlowY = null;

  function isDisabled() {
    return printing || reducedQuery.matches || document.documentElement.classList.contains("reduce-motion");
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function hideTrail() {
    glowEl.style.opacity = "0";
    glowEl.style.transform = "translate3d(-9999px, -9999px, 0)";
    lastX = null;
    lastY = null;
    particles.length = 0;
    if (width && height) ctx.clearRect(0, 0, width, height);
  }

  function stopLoop() {
    running = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    hideTrail();
  }

  function spawnParticle(x, y) {
    if (particles.length >= CONFIG.maxParticles) {
      particles.shift();
    }
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 0.7 + 0.15;
    const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    particles.push({
      x: x + (Math.random() - 0.5) * 8,
      y: y + (Math.random() - 0.5) * 8,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.15,
      radius: Math.random() * 2.5 + 1.4,
      alpha: Math.min((Math.random() * 0.3 + 0.7) * CONFIG.brightness, 1),
      decay: Math.random() * 0.015 + 0.01,
      color: color
    });
  }

  function animate() {
    if (!running || isDisabled()) {
      rafId = 0;
      running = false;
      hideTrail();
      return;
    }
    if (pendingGlowX !== null && pendingGlowY !== null) {
      glowEl.style.opacity = String(CONFIG.bgGlowOpacity);
      glowEl.style.transform = "translate3d(" + Math.round(pendingGlowX - GLOW_RADIUS) + "px, " + Math.round(pendingGlowY - GLOW_RADIUS) + "px, 0)";
    }
    if (!particles.length) {
      ctx.clearRect(0, 0, width, height);
      rafId = 0;
      running = false;
      return;
    }
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;
      p.radius *= 0.992;
      if (p.alpha <= 0 || p.radius <= 0.3) {
        particles.splice(i, 1);
        continue;
      }
      const cr = p.color.r;
      const cg = p.color.g;
      const cb = p.color.b;
      const haloR = p.radius * 2.1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + cr + ", " + cg + ", " + cb + ", " + (p.alpha * 0.22) + ")";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + cr + ", " + cg + ", " + cb + ", " + p.alpha + ")";
      ctx.fill();
      if (CONFIG.whiteCore && p.radius > 1.2) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 248, 240, " + Math.min(p.alpha * 0.9, 1) + ")";
        ctx.fill();
      }
    }
    rafId = requestAnimationFrame(animate);
  }

  function startLoop() {
    if (running || isDisabled()) return;
    running = true;
    rafId = requestAnimationFrame(animate);
  }

  function onPointerMove(event) {
    if (isDisabled()) return;
    if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    startLoop();
    const x = event.clientX;
    const y = event.clientY;
    pendingGlowX = x;
    pendingGlowY = y;
    glowEl.style.opacity = String(CONFIG.bgGlowOpacity);
    glowEl.style.transform = "translate3d(" + Math.round(x - GLOW_RADIUS) + "px, " + Math.round(y - GLOW_RADIUS) + "px, 0)";
    if (lastX !== null && lastY !== null) {
      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);
      const steps = Math.min(Math.floor(dist / CONFIG.spawnStride), 4);
      for (let i = 0; i < steps; i++) {
        spawnParticle(lastX + (dx * (i + 1)) / steps, lastY + (dy * (i + 1)) / steps);
      }
    } else {
      spawnParticle(x, y);
    }
    lastX = x;
    lastY = y;
  }

  function onPointerLeave() {
    glowEl.style.opacity = "0";
    lastX = null;
    lastY = null;
  }

  function syncTrailState() {
    if (isDisabled()) stopLoop();
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("mouseleave", onPointerLeave);
  window.addEventListener("beforeprint", function () {
    printing = true;
    stopLoop();
  });
  window.addEventListener("afterprint", function () {
    printing = false;
    if (!isDisabled()) startLoop();
  });
  if (typeof reducedQuery.addEventListener === "function") {
    reducedQuery.addEventListener("change", syncTrailState);
  } else if (typeof reducedQuery.addListener === "function") {
    reducedQuery.addListener(syncTrailState);
  }
  if (window.matchMedia) {
    const printQuery = window.matchMedia("print");
    const onPrintChange = function (event) {
      printing = event.matches;
      if (printing) stopLoop();
    };
    if (typeof printQuery.addEventListener === "function") printQuery.addEventListener("change", onPrintChange);
    else if (typeof printQuery.addListener === "function") printQuery.addListener(onPrintChange);
  }
  if (isDisabled()) stopLoop();
  }
})();
