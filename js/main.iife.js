(() => {
  // js/lang.js
  var FALLBACK = "eng";
  var SUPPORTED = ["eng", "por", "esp", "fra", "nor", "suo", "deu"];
  var URL_LANG_OPTIONS = {
    method: "replace",
    // або "push"
    cleanDefault: true,
    // якщо lang === fallback -> прибираємо ?lang
    fallback: FALLBACK,
    // що вважається дефолтною мовою
    param: "lang"
    // ім'я query-параметра
  };
  var HTML_LANG = {
    eng: "en",
    por: "pt",
    esp: "es",
    fra: "fr",
    nor: "no",
    suo: "fi",
    deu: "de"
  };
  var TRANSLATIONS = {
    eng: {
      title: "Try your luck in Shugar Rush 1000",
      "langing-title": "Try your luck in",
      "landing-name": "sugar rush 1000",
      "landing-btn": "Spin the slot",
      "landing-popup-title": "Big win",
      "landing-popup-subtitle": "you have got up to",
      "landing-popup-btn": "Claim bonus"
    },
    esp: {
      title: "Prueba tu suerte en Shugar Rush 1000",
      "langing-title": "Prueba tu suerte en",
      "landing-name": "sugar rush 1000",
      "landing-btn": "Girar",
      "landing-popup-title": "Gran victoria",
      "landing-popup-subtitle": "has conseguido hasta",
      "landing-popup-btn": "Reclama el bono"
    },
    por: {
      title: "Tente a sorte em Shugar Rush 1000",
      "langing-title": "Tente a sorte em",
      "landing-name": "sugar rush 1000",
      "landing-btn": "Gire a slot",
      "landing-popup-title": "Grande vit\xF3ria",
      "landing-popup-subtitle": "voc\xEA ganhou at\xE9",
      "landing-popup-btn": "Resgatar b\xF4nus"
    },
    suo: {
      title: "Kokeile onneasi Shugar Rush 1000",
      "langing-title": "Kokeile onneasi",
      "landing-name": "sugar rush 1000",
      "landing-btn": "Py\xF6rit\xE4 slottia",
      "landing-popup-title": "Iso voitto",
      "landing-popup-subtitle": "sait jopa",
      "landing-popup-btn": "Lunasta bonus"
    },
    fra: {
      title: "Essayez votre chance dans Shugar Rush 1000",
      "langing-title": "Essayez votre chance dans",
      "landing-name": "sugar rush 1000",
      "landing-btn": "Tourner",
      "landing-popup-title": "Gros gain",
      "landing-popup-subtitle": "vous avez obtenu jusqu\u2019\xE0",
      "landing-popup-btn": "R\xE9clamez le bonus"
    },
    nor: {
      title: "Pr\xF8v lykken i Shugar Rush 1000",
      "langing-title": "Pr\xF8v lykken i",
      "landing-name": "sugar rush 1000",
      "landing-btn": "Spinn slotten",
      "landing-popup-title": "Stor gevinst",
      "landing-popup-subtitle": "du har f\xE5tt opptil",
      "landing-popup-btn": "Hent bonus"
    },
    deu: {
      title: "Versuche dein Gl\xFCck in Shugar Rush 1000",
      "langing-title": "Versuche dein Gl\xFCck in",
      "landing-name": "sugar rush 1000",
      "landing-btn": "Drehe den Slot",
      "landing-popup-title": "Gro\xDFer Gewinn",
      "landing-popup-subtitle": "du hast bis zu",
      "landing-popup-btn": "Bonus einl\xF6sen"
    }
  };
  function detectLang() {
    const urlLang = new URLSearchParams(location.search).get("lang");
    if (urlLang && SUPPORTED.includes(urlLang)) return urlLang;
    const saved = localStorage.getItem("lang");
    if (saved && SUPPORTED.includes(saved)) return saved;
    return FALLBACK;
  }
  var SETTING_LANG = false;
  async function setLang(lang) {
    if (SETTING_LANG) return;
    SETTING_LANG = true;
    try {
      const effective = SUPPORTED.includes(lang) ? lang : FALLBACK;
      const dict = TRANSLATIONS == null ? void 0 : TRANSLATIONS[effective];
      if (!dict) throw new Error("No translations embedded");
      applyTranslations(dict);
      document.documentElement.lang = HTML_LANG[effective] || "en";
      localStorage.setItem("lang", effective);
      updateLangInUrl(effective, URL_LANG_OPTIONS);
      document.querySelectorAll(".navigationWrapper .navigation").forEach((nav) => syncOneMenuUI(nav, effective));
      window.dispatchEvent(
        new CustomEvent("langchange", { detail: { lang: effective } })
      );
    } catch (e) {
      console.error(e);
      const dictFB = TRANSLATIONS == null ? void 0 : TRANSLATIONS[FALLBACK];
      if (dictFB) {
        applyTranslations(dictFB);
        document.documentElement.lang = HTML_LANG[FALLBACK] || "en";
        localStorage.setItem("lang", FALLBACK);
        updateLangInUrl(FALLBACK, URL_LANG_OPTIONS);
        window.dispatchEvent(
          new CustomEvent("langchange", { detail: { lang: FALLBACK } })
        );
      }
    } finally {
      SETTING_LANG = false;
      closeAllNavs();
    }
  }
  function initLanguageMenus() {
    document.querySelectorAll(".navigationWrapper .navigation").forEach(setupOneMenu);
  }
  function applyTranslations(dict) {
    document.querySelectorAll("[data-translate]").forEach((el) => {
      const key = el.dataset.translate;
      if (dict[key] != null) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-translate-attr]").forEach((el) => {
      var _a;
      const pairs = ((_a = el.getAttribute("data-translate-attr")) == null ? void 0 : _a.split(";").map((s) => s.trim()).filter(Boolean)) || [];
      for (const pair of pairs) {
        const [attr, key] = pair.split(":");
        if (attr && key && dict[key] != null) el.setAttribute(attr, dict[key]);
      }
    });
  }
  function syncOneMenuUI(nav, lang) {
    const menu = nav.querySelector(".navigation__items");
    if (!menu) return;
    menu.querySelectorAll(".navigation__item").forEach((item) => {
      const isActive = item.getAttribute("value") === lang;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", isActive ? "true" : "false");
      item.hidden = false;
      item.setAttribute("aria-hidden", "false");
      item.tabIndex = -1;
    });
    const activeItem = [...menu.querySelectorAll(".navigation__item")].find(
      (el) => el.getAttribute("value") === lang
    ) || menu.querySelector(".navigation__item.is-active");
    if (activeItem) {
      activeItem.hidden = true;
      activeItem.setAttribute("aria-hidden", "true");
    }
    const headImg = nav.querySelector(
      ".navigation__mainBlock .navigation__itemImg"
    );
    const headText = nav.querySelector(
      ".navigation__mainBlock .navigation__itemText"
    );
    if (headImg || headText) {
      const srcImg = activeItem == null ? void 0 : activeItem.querySelector(".navigation__itemImg");
      const srcTxt = activeItem == null ? void 0 : activeItem.querySelector(".navigation__itemText");
      if (headImg && srcImg) {
        headImg.src = srcImg.src;
        headImg.alt = srcImg.alt || "";
      }
      if (headText && srcTxt) headText.textContent = srcTxt.textContent;
    }
  }
  function setupOneMenu(nav) {
    var _a, _b;
    const menu = nav.querySelector(".navigation__items");
    if (!menu) return;
    nav.setAttribute("role", "button");
    nav.tabIndex = 0;
    nav.setAttribute("aria-haspopup", "listbox");
    if (!menu.id) menu.id = "lang-menu-" + Math.random().toString(36).slice(2);
    nav.setAttribute("aria-controls", menu.id);
    nav.setAttribute("aria-expanded", "false");
    menu.setAttribute("role", "listbox");
    menu.querySelectorAll(".navigation__item").forEach((item) => {
      item.setAttribute("role", "option");
      item.tabIndex = -1;
    });
    const currentText = (_b = (_a = nav.querySelector(".navigation__mainBlock .navigation__itemText")) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim();
    if (currentText)
      menu.querySelectorAll(".navigation__itemText").forEach((t) => {
        if (t.textContent.trim() === currentText) {
          const item = t.closest(".navigation__item");
          if (item) {
            item.hidden = true;
            item.setAttribute("aria-hidden", "true");
          }
        }
      });
    const isOpen = () => nav.classList.contains("is-open");
    const open = () => {
      if (!isOpen()) {
        nav.classList.add("is-open");
        nav.setAttribute("aria-expanded", "true");
      }
    };
    const close = () => {
      if (isOpen()) {
        nav.classList.remove("is-open");
        nav.setAttribute("aria-expanded", "false");
      }
    };
    const toggle = () => isOpen() ? close() : open();
    nav.addEventListener(
      "pointerup",
      (e) => {
        if (e.pointerType === "mouse") return;
        if (menu.contains(e.target)) return;
        e.preventDefault();
        e.stopPropagation();
        toggle();
      },
      { passive: false }
    );
    document.addEventListener("pointerdown", (e) => {
      if (!nav.parentElement.contains(e.target)) close();
    });
    nav.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      } else if (e.key === "Escape") {
        if (isOpen()) {
          e.preventDefault();
          close();
          nav.focus();
        }
      } else if ((e.key === "ArrowDown" || e.key === "Down") && !isOpen()) {
        open();
        focusFirstItem(menu);
      }
    });
    function handleChooseLang(e) {
      const item = e.target.closest(".navigation__item");
      if (!item) return;
      if (e.cancelable) e.preventDefault();
      e.stopPropagation();
      const a = item.closest("a");
      if (a) {
        if (e.cancelable) e.preventDefault();
        a.setAttribute("href", "#");
      }
      const code = item.getAttribute("value");
      const finish = () => requestAnimationFrame(() => {
        var _a2, _b2;
        close();
        closeAllNavs();
        nav.blur();
        (_b2 = (_a2 = document.activeElement) == null ? void 0 : _a2.blur) == null ? void 0 : _b2.call(_a2);
      });
      if (SUPPORTED.includes(code))
        Promise.resolve(setLang(code)).finally(finish);
      else {
        const newImg = item.querySelector(".navigation__itemImg");
        const newText = item.querySelector(".navigation__itemText");
        const headImg = nav.querySelector(".navigation__itemImg");
        const headTxt = nav.querySelector(".navigation__itemText");
        if (newImg && headImg) {
          headImg.src = newImg.src;
          headImg.alt = newImg.alt || "";
        }
        if (newText && headTxt) headTxt.textContent = newText.textContent;
        finish();
      }
    }
    menu.addEventListener("click", handleChooseLang);
    menu.addEventListener("touchend", handleChooseLang, { passive: false });
    menu.addEventListener("pointerup", handleChooseLang, { passive: false });
    window.addEventListener("orientationchange", close);
    window.addEventListener("resize", close);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) close();
    });
    nav.style.touchAction = "manipulation";
    menu.style.touchAction = "manipulation";
  }
  function focusFirstItem(menu) {
    const first = [
      ...menu.querySelectorAll(".navigation__item:not([hidden])")
    ][0];
    if (first) first.focus();
  }
  function closeAllNavs() {
    document.querySelectorAll(".navigation.is-open").forEach((nav) => {
      nav.classList.remove("is-open");
      nav.setAttribute("aria-expanded", "false");
      const menu = nav.querySelector(".navigation__items");
      if (menu) {
        menu.setAttribute("aria-hidden", "true");
        menu.style.pointerEvents = "none";
        menu.style.visibility = "hidden";
        menu.style.opacity = "0";
        requestAnimationFrame(() => {
          menu.removeAttribute("aria-hidden");
          menu.style.pointerEvents = "";
          menu.style.visibility = "";
          menu.style.opacity = "";
        });
      }
    });
  }
  function killAllHovers() {
    try {
      document.querySelectorAll(":hover").forEach((el) => {
        var _a;
        return (_a = el.blur) == null ? void 0 : _a.call(el);
      });
    } catch (_) {
    }
  }
  function updateLangInUrl(lang, opts = URL_LANG_OPTIONS) {
    const {
      method = "replace",
      cleanDefault = false,
      fallback = FALLBACK,
      param = "lang"
    } = opts || {};
    try {
      const url = new URL(window.location.href);
      if (cleanDefault && lang === fallback) {
        url.searchParams.delete(param);
      } else {
        url.searchParams.set(param, lang);
      }
      const next = url.pathname + (url.search || "") + (url.hash || "");
      const current = location.pathname + location.search + location.hash;
      if (next === current) return;
      if (method === "push") {
        history.pushState(null, "", next);
      } else {
        history.replaceState(null, "", next);
      }
    } catch (e) {
      const params = new URLSearchParams(location.search);
      if (cleanDefault && lang === fallback) {
        params.delete(param);
      } else {
        params.set(param, lang);
      }
      const q = params.toString();
      const next = location.pathname + (q ? `?${q}` : "") + location.hash;
      const current = location.pathname + location.search + location.hash;
      if (next === current) return;
      history.replaceState(null, "", next);
    }
  }

  // js/game.js
  function initGame() {
    const btn = document.querySelector(".mainContent__btn");
    const game = document.querySelector(".game");
    const popup = document.getElementById("popup");
    if (!btn || !game || !popup) return;
    const getColumns = () => Array.from(game.querySelectorAll(".game__col"));
    const COLUMNS = getColumns().length;
    const VISIBLE_ROWS = Math.max(
      ...getColumns().map((col) => col.querySelectorAll(".game__colImg").length)
    );
    const GAP_MS = 50;
    const DROP_MS = 300;
    const maxDiag = COLUMNS - 1 + (VISIBLE_ROWS - 1);
    const SYMBOLS = {
      1: {
        src: "./img/mainContainer/gameImg_1_1x.webp",
        src2x: "./img/mainContainer/gameImg_1_2x.webp"
      },
      2: {
        src: "./img/mainContainer/gameImg_2_1x.webp",
        src2x: "./img/mainContainer/gameImg_2_2x.webp"
      },
      3: {
        src: "./img/mainContainer/gameImg_3_1x.webp",
        src2x: "./img/mainContainer/gameImg_3_2x.webp"
      },
      4: {
        src: "./img/mainContainer/gameImg_4_1x.webp",
        src2x: "./img/mainContainer/gameImg_4_2x.webp"
      },
      5: {
        src: "./img/mainContainer/gameImg_5_1x.webp",
        src2x: "./img/mainContainer/gameImg_5_2x.webp"
      },
      6: {
        src: "./img/mainContainer/gameImg_6_1x.webp",
        src2x: "./img/mainContainer/gameImg_6_2x.webp"
      },
      7: {
        src: "./img/mainContainer/gameImg_7_1x.webp",
        src2x: "./img/mainContainer/gameImg_7_2x.webp"
      },
      8: {
        src: "./img/mainContainer/gameImg_8_1x.webp",
        src2x: "./img/mainContainer/gameImg_8_2x.webp"
      },
      9: {
        src: "./img/mainContainer/gameImg_9_1x.webp",
        src2x: "./img/mainContainer/gameImg_9_2x.webp"
      }
    };
    const WIN_GRID_RAW = [
      [9, 5, 4, 3, 3, 1, 7],
      [1, 2, 2, 3, 8, 4, 6],
      [4, 3, 3, 3, 5, 2, 9],
      [8, 3, 1, 2, 4, 5, 2],
      [2, 2, 4, 8, 6, 7, 5],
      [1, 5, 9, 7, 1, 9, 6]
      // ↑ у тебе тут 6 колонок. Якщо у DOM — 7, додай ще одну або скористайся normalizeWinGrid()
    ];
    function normalizeWinGrid(raw, cols, rows) {
      var _a, _b;
      const grid = [];
      for (let c = 0; c < cols; c++) {
        const col = (_b = (_a = raw[c]) != null ? _a : raw[raw.length - 1]) != null ? _b : [];
        const normalizedCol = Array.from({ length: rows }, (_, r) => {
          var _a2, _b2;
          return (_b2 = (_a2 = col[r]) != null ? _a2 : col[col.length - 1]) != null ? _b2 : 1;
        });
        grid.push(normalizedCol);
      }
      return grid;
    }
    const WIN_GRID = normalizeWinGrid(WIN_GRID_RAW, COLUMNS, VISIBLE_ROWS);
    const OVERLAY_ON_ID = 3;
    const OVERLAY_SRC_1X = "./img/mainContainer/gameImg_win_1x.webp";
    const OVERLAY_SRC_2X = "./img/mainContainer/gameImg_win_2x.webp";
    function createImgEl(symbolId) {
      const { src, src2x } = SYMBOLS[symbolId];
      const picture = document.createElement("picture");
      const source = document.createElement("source");
      source.type = "image/webp";
      source.srcset = `${src} 1x, ${src2x} 2x`;
      const img = document.createElement("img");
      img.className = "game__colImg";
      img.src = src;
      img.alt = "";
      picture.appendChild(source);
      picture.appendChild(img);
      return { picture, img };
    }
    function ensureOverlay(colEl) {
      let overlay = colEl.querySelector(".game__colOverlay");
      if (!overlay) {
        overlay = document.createElement("div");
        overlay.className = "game__colOverlay";
        colEl.appendChild(overlay);
      }
      return overlay;
    }
    function dropInitialGrid() {
      game.classList.add("is-spinning");
      getColumns().forEach((col, cIdx) => {
        const imgs = Array.from(col.querySelectorAll(".game__colImg"));
        const rows = imgs.length;
        imgs.forEach((img, rTop) => {
          const fromBottom = rows - 1 - rTop;
          img.style.setProperty("--order", cIdx + fromBottom);
          img.classList.add("drop");
        });
      });
    }
    let rainStarted = false;
    function startRainOnce(winGrid) {
      if (rainStarted) return;
      rainStarted = true;
      const cols = getColumns();
      let lastRainImg = null;
      cols.forEach((col, cIdx) => {
        const overlay = ensureOverlay(col);
        overlay.innerHTML = "";
        const frag = document.createDocumentFragment();
        for (let rTop = 0; rTop < VISIBLE_ROWS; rTop++) {
          const symId = winGrid[cIdx][rTop];
          const { picture, img } = createImgEl(symId);
          const fromBottom = VISIBLE_ROWS - 1 - rTop;
          const order = cIdx + fromBottom;
          img.style.setProperty("--order", order);
          img.classList.add("rain-in");
          img.style.opacity = "0";
          if (order === maxDiag) lastRainImg = img;
          frag.appendChild(picture);
        }
        overlay.appendChild(frag);
      });
      if (lastRainImg) {
        lastRainImg.addEventListener(
          "animationend",
          () => {
            applyOverlayStickers(winGrid).then(() => {
              localStorage.setItem("game-spun", "true");
              setTimeout(() => {
                document.dispatchEvent(new CustomEvent("slot:bigwin"));
              }, 2e3);
            });
          },
          { once: true }
        );
      }
    }
    function applyOverlayStickers(winGrid) {
      return new Promise((resolve) => {
        const overlays = getColumns().map(
          (col) => col.querySelector(".game__colOverlay")
        );
        const targets = [];
        const vw = Math.max(360, Math.min(window.innerWidth, 1920));
        let SCALE;
        if (vw <= 1100) {
          SCALE = 1.45;
        } else if (vw >= 1920) {
          SCALE = 1.6;
        } else {
          const t = (vw - 1100) / (1920 - 1100);
          SCALE = 1.45 + t * (1.6 - 1.45) - 0.01;
        }
        const topShift = vw > 576 ? 3 : 1;
        for (let c = 0; c < COLUMNS; c++) {
          const overlay = overlays[c];
          if (!overlay) continue;
          const pictures = Array.from(
            overlay.querySelectorAll(":scope > picture")
          );
          for (let rTop = 0; rTop < VISIBLE_ROWS; rTop++) {
            if (winGrid[c][rTop] !== OVERLAY_ON_ID) continue;
            const basePic = pictures[rTop];
            if (!basePic) continue;
            const baseTop = basePic.offsetTop;
            const baseLeft = basePic.offsetLeft;
            const baseW = basePic.clientWidth;
            const baseH = basePic.clientHeight;
            const newW = baseW * SCALE;
            const newH = baseH * SCALE;
            const left = baseLeft - (newW - baseW) / 2;
            const top = baseTop - (newH - baseH) / 2 - topShift;
            const stickerPic = document.createElement("picture");
            stickerPic.style.position = "absolute";
            stickerPic.style.left = `${left}px`;
            stickerPic.style.top = `${top}px`;
            stickerPic.style.width = `${newW}px`;
            stickerPic.style.height = `${newH}px`;
            stickerPic.style.pointerEvents = "none";
            stickerPic.style.zIndex = "3";
            stickerPic.style.display = "block";
            const stickerSource = document.createElement("source");
            stickerSource.type = "image/webp";
            stickerSource.srcset = `${OVERLAY_SRC_1X} 1x, ${OVERLAY_SRC_2X} 2x`;
            const stickerImg = document.createElement("img");
            stickerImg.className = "overlay-sticker";
            stickerImg.src = OVERLAY_SRC_1X;
            stickerImg.alt = "";
            stickerImg.style.position = "absolute";
            stickerImg.style.inset = "0";
            stickerImg.style.width = "100%";
            stickerImg.style.height = "100%";
            stickerImg.style.objectFit = "contain";
            stickerImg.style.pointerEvents = "none";
            stickerImg.style.setProperty("inline-size", "100%");
            stickerImg.style.setProperty("block-size", "100%");
            stickerPic.appendChild(stickerSource);
            stickerPic.appendChild(stickerImg);
            overlay.appendChild(stickerPic);
            targets.push(stickerImg);
          }
        }
        if (!targets.length) return resolve();
        setTimeout(resolve, 220);
      });
    }
    function spinOnceToWin(winGrid) {
      if (btn.classList.contains("is-locked") || btn.disabled) return;
      btn.disabled = true;
      dropInitialGrid();
      setTimeout(() => startRainOnce(winGrid), GAP_MS * maxDiag);
    }
    btn.addEventListener("click", () => spinOnceToWin(WIN_GRID));
    if (localStorage.getItem("game-spun") === "true") {
      btn == null ? void 0 : btn.setAttribute("aria-disabled", "true");
      btn == null ? void 0 : btn.setAttribute("disabled", "");
      requestAnimationFrame(
        () => document.dispatchEvent(new CustomEvent("slot:bigwin"))
      );
    }
  }

  // js/popup.js
  function openPopup() {
    var _a;
    (_a = document.getElementById("popup")) == null ? void 0 : _a.classList.add("is-open");
  }
  function initPopup() {
    document.addEventListener("slot:bigwin", openPopup);
  }

  // js/payment.js
  var PAYMENT_SETS = {
    eng: [
      { src: "img/footer/interac.svg", alt: "Interac" },
      { src: "img/footer/visa.svg", alt: "Visa" },
      { src: "img/footer/applepay.svg", alt: "Apple Pay" },
      { src: "img/footer/googlepay.svg", alt: "Google Pay" },
      { src: "img/footer/tetherb.svg", alt: "Tether Bitcoin" },
      { src: "img/footer/age.svg", alt: "18+" }
    ],
    deu: [
      { src: "img/footer/klarna.svg", alt: "Klarna" },
      { src: "img/footer/visa.svg", alt: "Visa" },
      { src: "img/footer/applepay.svg", alt: "Apple Pay" },
      { src: "img/footer/googlepay.svg", alt: "Google Pay" },
      { src: "img/footer/union.svg", alt: "Union" },
      { src: "img/footer/tetherb.svg", alt: "Tether Bitcoin" },
      { src: "img/footer/neteller.svg", alt: "Neteller" },
      { src: "img/footer/scrill.svg", alt: "Scrill" },
      { src: "img/footer/rapid.svg", alt: "Rapid" },
      { src: "img/footer/vector.svg", alt: "Vector" },
      { src: "img/footer/openbanking.svg", alt: "Open banking" },
      { src: "img/footer/age.svg", alt: "18+" }
    ],
    general: [
      { src: "img/footer/visa.svg", alt: "Visa" },
      { src: "img/footer/applepay.svg", alt: "Apple Pay" },
      { src: "img/footer/googlepay.svg", alt: "Google Pay" },
      { src: "img/footer/tetherb.svg", alt: "Tether Bitcoin" },
      { src: "img/footer/age.svg", alt: "18+" }
    ]
  };
  function pickSetKey(lang) {
    if (lang === "eng") return "eng";
    if (lang === "deu") return "deu";
    return "general";
  }
  function renderFooterPayments(lang) {
    const setKey = pickSetKey(lang);
    const items = PAYMENT_SETS[setKey] || PAYMENT_SETS.general;
    const container = document.querySelector(".footer .footer__items");
    if (!container) return;
    container.innerHTML = "";
    for (const p of items) {
      const wrap = document.createElement("div");
      wrap.className = "footer__item";
      const img = document.createElement("img");
      img.decoding = "async";
      img.src = p.src;
      img.alt = p.alt || "";
      wrap.appendChild(img);
      container.appendChild(wrap);
    }
  }
  function initPaymentsOnce() {
    renderFooterPayments(detectLang());
  }

  // js/main.js
  function waitNextFrame() {
    return new Promise((r) => requestAnimationFrame(() => r()));
  }
  async function whenAllStylesLoaded() {
    const links = [...document.querySelectorAll('link[rel="stylesheet"]')];
    await Promise.all(
      links.map(
        (link) => new Promise((res) => {
          link.addEventListener("load", res, { once: true });
          link.addEventListener("error", res, { once: true });
          setTimeout(res, 0);
        })
      )
    );
    const sameOriginSheets = [...document.styleSheets].filter((s) => {
      try {
        const href = s.href || "";
        return !href || href.startsWith(location.origin) || href.startsWith("file:");
      } catch (e) {
        return false;
      }
    });
    const pollOnce = () => {
      for (const sheet of sameOriginSheets) {
        try {
          const _ = sheet.cssRules;
        } catch (e) {
        }
      }
    };
    for (let i = 0; i < 3; i++) {
      pollOnce();
      await new Promise((r) => requestAnimationFrame(r));
    }
  }
  function waitForFonts() {
    return "fonts" in document ? document.fonts.ready : Promise.resolve();
  }
  function waitImagesIn(el) {
    if (!el) return Promise.resolve();
    const imgs = [...el.querySelectorAll("img")];
    const promises = imgs.map(
      (img) => img.complete ? Promise.resolve() : new Promise((res) => {
        const cb = () => res();
        img.addEventListener("load", cb, { once: true });
        img.addEventListener("error", cb, { once: true });
      })
    );
    return Promise.all(promises);
  }
  async function bootstrap() {
    await whenAllStylesLoaded();
    await waitForFonts();
    initLanguageMenus();
    setLang(detectLang());
    initPopup();
    const gameRoot = document.querySelector(".game");
    await waitImagesIn(gameRoot);
    await waitCssBackgrounds([".game", ".popup__dialog"]);
    await waitNextFrame();
    initGame();
    document.documentElement.classList.remove("app-preparing");
    killAllHovers();
  }
  bootstrap().catch(console.error);
  function parseCssUrls(value) {
    const urls = [];
    value.replace(/url\(([^)]+)\)/g, (_, raw) => {
      const u = raw.trim().replace(/^['"]|['"]$/g, "");
      if (u && u !== "about:blank") urls.push(u);
    });
    return urls;
  }
  function waitCssBackgrounds(selectors) {
    const urls = /* @__PURE__ */ new Set();
    for (const sel of selectors) {
      document.querySelectorAll(sel).forEach((el) => {
        const bg = getComputedStyle(el).getPropertyValue("background-image");
        parseCssUrls(bg).forEach((u) => urls.add(u));
      });
    }
    if (urls.size === 0) return Promise.resolve();
    const tasks = [...urls].map(
      (src) => new Promise((res) => {
        const img = new Image();
        img.onload = img.onerror = () => res();
        img.src = src;
      })
    );
    return Promise.all(tasks);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPaymentsOnce, {
      once: true
    });
  } else {
    initPaymentsOnce();
  }
  window.addEventListener("langchange", (e) => {
    var _a;
    const lang = ((_a = e == null ? void 0 : e.detail) == null ? void 0 : _a.lang) || detectLang();
    renderFooterPayments(lang);
  });
  (function() {
    var url = new URL(window.location.href);
    if (url.searchParams.has("redirectUrl")) {
      var redirectUrl = new URL(url.searchParams.get("redirectUrl"));
      if (redirectUrl.href.match(/\//g).length === 4 && redirectUrl.searchParams.get("l")) {
        localStorage.setItem("redirectUrl", redirectUrl.href);
      }
    }
    var params = [
      "l",
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "param1",
      "param2"
    ];
    var linkParams = ["affid", "cpaid"];
    params.forEach(function(param) {
      if (url.searchParams.has(param))
        localStorage.setItem(param, url.searchParams.get(param));
    });
    linkParams.forEach(function(linkParam) {
      if (url.searchParams.has(linkParam))
        localStorage.setItem(linkParam, url.searchParams.get(linkParam));
    });
  })();
  window.addEventListener("click", function(e) {
    var t, o, cpaid, r = e.target.closest("a");
    r && "https://tds.claps.com" === r.getAttribute("href") && (e.preventDefault(), o = localStorage.getItem("affid"), cpaid = localStorage.getItem("cpaid"), localStorage.getItem("redirectUrl") ? t = new URL(localStorage.getItem("redirectUrl")) : (t = new URL(r.href), o && cpaid && (t.pathname = "/" + o + "/" + cpaid)), (function() {
      var n = new URL(window.location.href);
      var a = [
        "l",
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "utm_term",
        "utm_content",
        "param1",
        "param2",
        "affid",
        "cpaid"
      ];
      a.forEach(function(e2) {
        n.searchParams.has(e2) && t.searchParams.set(e2, localStorage.getItem(e2));
      });
    })(), document.location.href = t);
  });
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsibGFuZy5qcyIsICJnYW1lLmpzIiwgInBvcHVwLmpzIiwgInBheW1lbnQuanMiLCAibWFpbi5qcyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiY29uc3QgRkFMTEJBQ0sgPSBcImVuZ1wiO1xuY29uc3QgU1VQUE9SVEVEID0gW1wiZW5nXCIsIFwicG9yXCIsIFwiZXNwXCIsIFwiZnJhXCIsIFwibm9yXCIsIFwic3VvXCIsIFwiZGV1XCJdO1xuY29uc3QgVVJMX0xBTkdfT1BUSU9OUyA9IHtcbiAgbWV0aG9kOiBcInJlcGxhY2VcIiwgICAvLyBcdTA0MzBcdTA0MzFcdTA0M0UgXCJwdXNoXCJcbiAgY2xlYW5EZWZhdWx0OiB0cnVlLCAgLy8gXHUwNDRGXHUwNDNBXHUwNDQ5XHUwNDNFIGxhbmcgPT09IGZhbGxiYWNrIC0+IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzMVx1MDQzOFx1MDQ0MFx1MDQzMFx1MDQ1NFx1MDQzQ1x1MDQzRSA/bGFuZ1xuICBmYWxsYmFjazogRkFMTEJBQ0ssICAvLyBcdTA0NDlcdTA0M0UgXHUwNDMyXHUwNDMyXHUwNDMwXHUwNDM2XHUwNDMwXHUwNDU0XHUwNDQyXHUwNDRDXHUwNDQxXHUwNDRGIFx1MDQzNFx1MDQzNVx1MDQ0NFx1MDQzRVx1MDQzQlx1MDQ0Mlx1MDQzRFx1MDQzRVx1MDQ0RSBcdTA0M0NcdTA0M0VcdTA0MzJcdTA0M0VcdTA0NEVcbiAgcGFyYW06IFwibGFuZ1wiLCAgICAgICAvLyBcdTA0NTZcdTA0M0MnXHUwNDRGIHF1ZXJ5LVx1MDQzRlx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQzMFxufTtcblxuY29uc3QgSFRNTF9MQU5HID0ge1xuICBlbmc6IFwiZW5cIixcbiAgcG9yOiBcInB0XCIsXG4gIGVzcDogXCJlc1wiLFxuICBmcmE6IFwiZnJcIixcbiAgbm9yOiBcIm5vXCIsXG4gIHN1bzogXCJmaVwiLFxuICBkZXU6IFwiZGVcIixcbn07XG5cbmNvbnN0IFRSQU5TTEFUSU9OUyA9IHtcbiAgZW5nOiB7XG4gICAgdGl0bGU6IFwiVHJ5IHlvdXIgbHVjayBpbiBTaHVnYXIgUnVzaCAxMDAwXCIsXG4gICAgXCJsYW5naW5nLXRpdGxlXCI6IFwiVHJ5IHlvdXIgbHVjayBpblwiLFxuICAgIFwibGFuZGluZy1uYW1lXCI6IFwic3VnYXIgcnVzaCAxMDAwXCIsXG4gICAgXCJsYW5kaW5nLWJ0blwiOiBcIlNwaW4gdGhlIHNsb3RcIixcbiAgICBcImxhbmRpbmctcG9wdXAtdGl0bGVcIjogXCJCaWcgd2luXCIsXG4gICAgXCJsYW5kaW5nLXBvcHVwLXN1YnRpdGxlXCI6IFwieW91IGhhdmUgZ290IHVwIHRvXCIsXG4gICAgXCJsYW5kaW5nLXBvcHVwLWJ0blwiOiBcIkNsYWltIGJvbnVzXCIsXG4gIH0sXG4gIGVzcDoge1xuICAgIHRpdGxlOiBcIlBydWViYSB0dSBzdWVydGUgZW4gU2h1Z2FyIFJ1c2ggMTAwMFwiLFxuICAgIFwibGFuZ2luZy10aXRsZVwiOiBcIlBydWViYSB0dSBzdWVydGUgZW5cIixcbiAgICBcImxhbmRpbmctbmFtZVwiOiBcInN1Z2FyIHJ1c2ggMTAwMFwiLFxuICAgIFwibGFuZGluZy1idG5cIjogXCJHaXJhclwiLFxuICAgIFwibGFuZGluZy1wb3B1cC10aXRsZVwiOiBcIkdyYW4gdmljdG9yaWFcIixcbiAgICBcImxhbmRpbmctcG9wdXAtc3VidGl0bGVcIjogXCJoYXMgY29uc2VndWlkbyBoYXN0YVwiLFxuICAgIFwibGFuZGluZy1wb3B1cC1idG5cIjogXCJSZWNsYW1hIGVsIGJvbm9cIixcbiAgfSxcbiAgcG9yOiB7XG4gICAgdGl0bGU6IFwiVGVudGUgYSBzb3J0ZSBlbSBTaHVnYXIgUnVzaCAxMDAwXCIsXG4gICAgXCJsYW5naW5nLXRpdGxlXCI6IFwiVGVudGUgYSBzb3J0ZSBlbVwiLFxuICAgIFwibGFuZGluZy1uYW1lXCI6IFwic3VnYXIgcnVzaCAxMDAwXCIsXG4gICAgXCJsYW5kaW5nLWJ0blwiOiBcIkdpcmUgYSBzbG90XCIsXG4gICAgXCJsYW5kaW5nLXBvcHVwLXRpdGxlXCI6IFwiR3JhbmRlIHZpdFx1MDBGM3JpYVwiLFxuICAgIFwibGFuZGluZy1wb3B1cC1zdWJ0aXRsZVwiOiBcInZvY1x1MDBFQSBnYW5ob3UgYXRcdTAwRTlcIixcbiAgICBcImxhbmRpbmctcG9wdXAtYnRuXCI6IFwiUmVzZ2F0YXIgYlx1MDBGNG51c1wiLFxuICB9LFxuICBzdW86IHtcbiAgICB0aXRsZTogXCJLb2tlaWxlIG9ubmVhc2kgU2h1Z2FyIFJ1c2ggMTAwMFwiLFxuICAgIFwibGFuZ2luZy10aXRsZVwiOiBcIktva2VpbGUgb25uZWFzaVwiLFxuICAgIFwibGFuZGluZy1uYW1lXCI6IFwic3VnYXIgcnVzaCAxMDAwXCIsXG4gICAgXCJsYW5kaW5nLWJ0blwiOiBcIlB5XHUwMEY2cml0XHUwMEU0IHNsb3R0aWFcIixcbiAgICBcImxhbmRpbmctcG9wdXAtdGl0bGVcIjogXCJJc28gdm9pdHRvXCIsXG4gICAgXCJsYW5kaW5nLXBvcHVwLXN1YnRpdGxlXCI6IFwic2FpdCBqb3BhXCIsXG4gICAgXCJsYW5kaW5nLXBvcHVwLWJ0blwiOiBcIkx1bmFzdGEgYm9udXNcIixcbiAgfSxcbiAgZnJhOiB7XG4gICAgdGl0bGU6IFwiRXNzYXlleiB2b3RyZSBjaGFuY2UgZGFucyBTaHVnYXIgUnVzaCAxMDAwXCIsXG4gICAgXCJsYW5naW5nLXRpdGxlXCI6IFwiRXNzYXlleiB2b3RyZSBjaGFuY2UgZGFuc1wiLFxuICAgIFwibGFuZGluZy1uYW1lXCI6IFwic3VnYXIgcnVzaCAxMDAwXCIsXG4gICAgXCJsYW5kaW5nLWJ0blwiOiBcIlRvdXJuZXJcIixcbiAgICBcImxhbmRpbmctcG9wdXAtdGl0bGVcIjogXCJHcm9zIGdhaW5cIixcbiAgICBcImxhbmRpbmctcG9wdXAtc3VidGl0bGVcIjogXCJ2b3VzIGF2ZXogb2J0ZW51IGp1c3F1XHUyMDE5XHUwMEUwXCIsXG4gICAgXCJsYW5kaW5nLXBvcHVwLWJ0blwiOiBcIlJcdTAwRTljbGFtZXogbGUgYm9udXNcIixcbiAgfSxcbiAgbm9yOiB7XG4gICAgdGl0bGU6IFwiUHJcdTAwRjh2IGx5a2tlbiBpIFNodWdhciBSdXNoIDEwMDBcIixcbiAgICBcImxhbmdpbmctdGl0bGVcIjogXCJQclx1MDBGOHYgbHlra2VuIGlcIixcbiAgICBcImxhbmRpbmctbmFtZVwiOiBcInN1Z2FyIHJ1c2ggMTAwMFwiLFxuICAgIFwibGFuZGluZy1idG5cIjogXCJTcGlubiBzbG90dGVuXCIsXG4gICAgXCJsYW5kaW5nLXBvcHVwLXRpdGxlXCI6IFwiU3RvciBnZXZpbnN0XCIsXG4gICAgXCJsYW5kaW5nLXBvcHVwLXN1YnRpdGxlXCI6IFwiZHUgaGFyIGZcdTAwRTV0dCBvcHB0aWxcIixcbiAgICBcImxhbmRpbmctcG9wdXAtYnRuXCI6IFwiSGVudCBib251c1wiLFxuICB9LFxuICBkZXU6IHtcbiAgICB0aXRsZTogXCJWZXJzdWNoZSBkZWluIEdsXHUwMEZDY2sgaW4gU2h1Z2FyIFJ1c2ggMTAwMFwiLFxuICAgIFwibGFuZ2luZy10aXRsZVwiOiBcIlZlcnN1Y2hlIGRlaW4gR2xcdTAwRkNjayBpblwiLFxuICAgIFwibGFuZGluZy1uYW1lXCI6IFwic3VnYXIgcnVzaCAxMDAwXCIsXG4gICAgXCJsYW5kaW5nLWJ0blwiOiBcIkRyZWhlIGRlbiBTbG90XCIsXG4gICAgXCJsYW5kaW5nLXBvcHVwLXRpdGxlXCI6IFwiR3JvXHUwMERGZXIgR2V3aW5uXCIsXG4gICAgXCJsYW5kaW5nLXBvcHVwLXN1YnRpdGxlXCI6IFwiZHUgaGFzdCBiaXMgenVcIixcbiAgICBcImxhbmRpbmctcG9wdXAtYnRuXCI6IFwiQm9udXMgZWlubFx1MDBGNnNlblwiLFxuICB9LFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGRldGVjdExhbmcoKSB7XG4gIGNvbnN0IHVybExhbmcgPSBuZXcgVVJMU2VhcmNoUGFyYW1zKGxvY2F0aW9uLnNlYXJjaCkuZ2V0KFwibGFuZ1wiKTtcbiAgaWYgKHVybExhbmcgJiYgU1VQUE9SVEVELmluY2x1ZGVzKHVybExhbmcpKSByZXR1cm4gdXJsTGFuZztcbiAgY29uc3Qgc2F2ZWQgPSBsb2NhbFN0b3JhZ2UuZ2V0SXRlbShcImxhbmdcIik7XG4gIGlmIChzYXZlZCAmJiBTVVBQT1JURUQuaW5jbHVkZXMoc2F2ZWQpKSByZXR1cm4gc2F2ZWQ7XG4gIHJldHVybiBGQUxMQkFDSztcbn1cblxubGV0IFNFVFRJTkdfTEFORyA9IGZhbHNlO1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNldExhbmcobGFuZykge1xuICBpZiAoU0VUVElOR19MQU5HKSByZXR1cm47XG4gIFNFVFRJTkdfTEFORyA9IHRydWU7XG5cbiAgdHJ5IHtcbiAgICBjb25zdCBlZmZlY3RpdmUgPSBTVVBQT1JURUQuaW5jbHVkZXMobGFuZykgPyBsYW5nIDogRkFMTEJBQ0s7XG5cbiAgICBjb25zdCBkaWN0ID0gVFJBTlNMQVRJT05TPy5bZWZmZWN0aXZlXTtcbiAgICBpZiAoIWRpY3QpIHRocm93IG5ldyBFcnJvcihcIk5vIHRyYW5zbGF0aW9ucyBlbWJlZGRlZFwiKTtcbiAgICBhcHBseVRyYW5zbGF0aW9ucyhkaWN0KTtcblxuICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5sYW5nID0gSFRNTF9MQU5HW2VmZmVjdGl2ZV0gfHwgXCJlblwiO1xuXG4gICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJsYW5nXCIsIGVmZmVjdGl2ZSk7XG5cbiAgICB1cGRhdGVMYW5nSW5VcmwoZWZmZWN0aXZlLCBVUkxfTEFOR19PUFRJT05TKTtcblxuICAgIGRvY3VtZW50XG4gICAgICAucXVlcnlTZWxlY3RvckFsbChcIi5uYXZpZ2F0aW9uV3JhcHBlciAubmF2aWdhdGlvblwiKVxuICAgICAgLmZvckVhY2goKG5hdikgPT4gc3luY09uZU1lbnVVSShuYXYsIGVmZmVjdGl2ZSkpO1xuXG4gICAgd2luZG93LmRpc3BhdGNoRXZlbnQoXG4gICAgICBuZXcgQ3VzdG9tRXZlbnQoXCJsYW5nY2hhbmdlXCIsIHsgZGV0YWlsOiB7IGxhbmc6IGVmZmVjdGl2ZSB9IH0pXG4gICAgKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGNvbnNvbGUuZXJyb3IoZSk7XG4gICAgY29uc3QgZGljdEZCID0gVFJBTlNMQVRJT05TPy5bRkFMTEJBQ0tdO1xuICAgIGlmIChkaWN0RkIpIHtcbiAgICAgIGFwcGx5VHJhbnNsYXRpb25zKGRpY3RGQik7XG4gICAgICBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQubGFuZyA9IEhUTUxfTEFOR1tGQUxMQkFDS10gfHwgXCJlblwiO1xuICAgICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJsYW5nXCIsIEZBTExCQUNLKTtcbiAgICAgIHVwZGF0ZUxhbmdJblVybChGQUxMQkFDSywgVVJMX0xBTkdfT1BUSU9OUyk7XG5cbiAgICAgIHdpbmRvdy5kaXNwYXRjaEV2ZW50KFxuICAgICAgICBuZXcgQ3VzdG9tRXZlbnQoXCJsYW5nY2hhbmdlXCIsIHsgZGV0YWlsOiB7IGxhbmc6IEZBTExCQUNLIH0gfSlcbiAgICAgICk7XG4gICAgfVxuICB9IGZpbmFsbHkge1xuICAgIFNFVFRJTkdfTEFORyA9IGZhbHNlO1xuICAgIGNsb3NlQWxsTmF2cygpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpbml0TGFuZ3VhZ2VNZW51cygpIHtcbiAgZG9jdW1lbnRcbiAgICAucXVlcnlTZWxlY3RvckFsbChcIi5uYXZpZ2F0aW9uV3JhcHBlciAubmF2aWdhdGlvblwiKVxuICAgIC5mb3JFYWNoKHNldHVwT25lTWVudSk7XG59XG5cbmZ1bmN0aW9uIGFwcGx5VHJhbnNsYXRpb25zKGRpY3QpIHtcbiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcIltkYXRhLXRyYW5zbGF0ZV1cIikuZm9yRWFjaCgoZWwpID0+IHtcbiAgICBjb25zdCBrZXkgPSBlbC5kYXRhc2V0LnRyYW5zbGF0ZTtcbiAgICBpZiAoZGljdFtrZXldICE9IG51bGwpIGVsLnRleHRDb250ZW50ID0gZGljdFtrZXldO1xuICB9KTtcbiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcIltkYXRhLXRyYW5zbGF0ZS1hdHRyXVwiKS5mb3JFYWNoKChlbCkgPT4ge1xuICAgIGNvbnN0IHBhaXJzID1cbiAgICAgIGVsXG4gICAgICAgIC5nZXRBdHRyaWJ1dGUoXCJkYXRhLXRyYW5zbGF0ZS1hdHRyXCIpXG4gICAgICAgID8uc3BsaXQoXCI7XCIpXG4gICAgICAgIC5tYXAoKHMpID0+IHMudHJpbSgpKVxuICAgICAgICAuZmlsdGVyKEJvb2xlYW4pIHx8IFtdO1xuICAgIGZvciAoY29uc3QgcGFpciBvZiBwYWlycykge1xuICAgICAgY29uc3QgW2F0dHIsIGtleV0gPSBwYWlyLnNwbGl0KFwiOlwiKTtcbiAgICAgIGlmIChhdHRyICYmIGtleSAmJiBkaWN0W2tleV0gIT0gbnVsbCkgZWwuc2V0QXR0cmlidXRlKGF0dHIsIGRpY3Rba2V5XSk7XG4gICAgfVxuICB9KTtcbn1cblxuZnVuY3Rpb24gc3luY09uZU1lbnVVSShuYXYsIGxhbmcpIHtcbiAgY29uc3QgbWVudSA9IG5hdi5xdWVyeVNlbGVjdG9yKFwiLm5hdmlnYXRpb25fX2l0ZW1zXCIpO1xuICBpZiAoIW1lbnUpIHJldHVybjtcbiAgbWVudS5xdWVyeVNlbGVjdG9yQWxsKFwiLm5hdmlnYXRpb25fX2l0ZW1cIikuZm9yRWFjaCgoaXRlbSkgPT4ge1xuICAgIGNvbnN0IGlzQWN0aXZlID0gaXRlbS5nZXRBdHRyaWJ1dGUoXCJ2YWx1ZVwiKSA9PT0gbGFuZztcbiAgICBpdGVtLmNsYXNzTGlzdC50b2dnbGUoXCJpcy1hY3RpdmVcIiwgaXNBY3RpdmUpO1xuICAgIGl0ZW0uc2V0QXR0cmlidXRlKFwiYXJpYS1zZWxlY3RlZFwiLCBpc0FjdGl2ZSA/IFwidHJ1ZVwiIDogXCJmYWxzZVwiKTtcbiAgICBpdGVtLmhpZGRlbiA9IGZhbHNlO1xuICAgIGl0ZW0uc2V0QXR0cmlidXRlKFwiYXJpYS1oaWRkZW5cIiwgXCJmYWxzZVwiKTtcbiAgICBpdGVtLnRhYkluZGV4ID0gLTE7XG4gIH0pO1xuICBjb25zdCBhY3RpdmVJdGVtID1cbiAgICBbLi4ubWVudS5xdWVyeVNlbGVjdG9yQWxsKFwiLm5hdmlnYXRpb25fX2l0ZW1cIildLmZpbmQoXG4gICAgICAoZWwpID0+IGVsLmdldEF0dHJpYnV0ZShcInZhbHVlXCIpID09PSBsYW5nXG4gICAgKSB8fCBtZW51LnF1ZXJ5U2VsZWN0b3IoXCIubmF2aWdhdGlvbl9faXRlbS5pcy1hY3RpdmVcIik7XG4gIGlmIChhY3RpdmVJdGVtKSB7XG4gICAgYWN0aXZlSXRlbS5oaWRkZW4gPSB0cnVlO1xuICAgIGFjdGl2ZUl0ZW0uc2V0QXR0cmlidXRlKFwiYXJpYS1oaWRkZW5cIiwgXCJ0cnVlXCIpO1xuICB9XG4gIGNvbnN0IGhlYWRJbWcgPSBuYXYucXVlcnlTZWxlY3RvcihcbiAgICBcIi5uYXZpZ2F0aW9uX19tYWluQmxvY2sgLm5hdmlnYXRpb25fX2l0ZW1JbWdcIlxuICApO1xuICBjb25zdCBoZWFkVGV4dCA9IG5hdi5xdWVyeVNlbGVjdG9yKFxuICAgIFwiLm5hdmlnYXRpb25fX21haW5CbG9jayAubmF2aWdhdGlvbl9faXRlbVRleHRcIlxuICApO1xuICBpZiAoaGVhZEltZyB8fCBoZWFkVGV4dCkge1xuICAgIGNvbnN0IHNyY0ltZyA9IGFjdGl2ZUl0ZW0/LnF1ZXJ5U2VsZWN0b3IoXCIubmF2aWdhdGlvbl9faXRlbUltZ1wiKTtcbiAgICBjb25zdCBzcmNUeHQgPSBhY3RpdmVJdGVtPy5xdWVyeVNlbGVjdG9yKFwiLm5hdmlnYXRpb25fX2l0ZW1UZXh0XCIpO1xuICAgIGlmIChoZWFkSW1nICYmIHNyY0ltZykge1xuICAgICAgaGVhZEltZy5zcmMgPSBzcmNJbWcuc3JjO1xuICAgICAgaGVhZEltZy5hbHQgPSBzcmNJbWcuYWx0IHx8IFwiXCI7XG4gICAgfVxuICAgIGlmIChoZWFkVGV4dCAmJiBzcmNUeHQpIGhlYWRUZXh0LnRleHRDb250ZW50ID0gc3JjVHh0LnRleHRDb250ZW50O1xuICB9XG59XG5cbmZ1bmN0aW9uIHNldHVwT25lTWVudShuYXYpIHtcbiAgY29uc3QgbWVudSA9IG5hdi5xdWVyeVNlbGVjdG9yKFwiLm5hdmlnYXRpb25fX2l0ZW1zXCIpO1xuICBpZiAoIW1lbnUpIHJldHVybjtcbiAgbmF2LnNldEF0dHJpYnV0ZShcInJvbGVcIiwgXCJidXR0b25cIik7XG4gIG5hdi50YWJJbmRleCA9IDA7XG4gIG5hdi5zZXRBdHRyaWJ1dGUoXCJhcmlhLWhhc3BvcHVwXCIsIFwibGlzdGJveFwiKTtcbiAgaWYgKCFtZW51LmlkKSBtZW51LmlkID0gXCJsYW5nLW1lbnUtXCIgKyBNYXRoLnJhbmRvbSgpLnRvU3RyaW5nKDM2KS5zbGljZSgyKTtcbiAgbmF2LnNldEF0dHJpYnV0ZShcImFyaWEtY29udHJvbHNcIiwgbWVudS5pZCk7XG4gIG5hdi5zZXRBdHRyaWJ1dGUoXCJhcmlhLWV4cGFuZGVkXCIsIFwiZmFsc2VcIik7XG4gIG1lbnUuc2V0QXR0cmlidXRlKFwicm9sZVwiLCBcImxpc3Rib3hcIik7XG4gIG1lbnUucXVlcnlTZWxlY3RvckFsbChcIi5uYXZpZ2F0aW9uX19pdGVtXCIpLmZvckVhY2goKGl0ZW0pID0+IHtcbiAgICBpdGVtLnNldEF0dHJpYnV0ZShcInJvbGVcIiwgXCJvcHRpb25cIik7XG4gICAgaXRlbS50YWJJbmRleCA9IC0xO1xuICB9KTtcblxuICBjb25zdCBjdXJyZW50VGV4dCA9IG5hdlxuICAgIC5xdWVyeVNlbGVjdG9yKFwiLm5hdmlnYXRpb25fX21haW5CbG9jayAubmF2aWdhdGlvbl9faXRlbVRleHRcIilcbiAgICA/LnRleHRDb250ZW50Py50cmltKCk7XG4gIGlmIChjdXJyZW50VGV4dClcbiAgICBtZW51LnF1ZXJ5U2VsZWN0b3JBbGwoXCIubmF2aWdhdGlvbl9faXRlbVRleHRcIikuZm9yRWFjaCgodCkgPT4ge1xuICAgICAgaWYgKHQudGV4dENvbnRlbnQudHJpbSgpID09PSBjdXJyZW50VGV4dCkge1xuICAgICAgICBjb25zdCBpdGVtID0gdC5jbG9zZXN0KFwiLm5hdmlnYXRpb25fX2l0ZW1cIik7XG4gICAgICAgIGlmIChpdGVtKSB7XG4gICAgICAgICAgaXRlbS5oaWRkZW4gPSB0cnVlO1xuICAgICAgICAgIGl0ZW0uc2V0QXR0cmlidXRlKFwiYXJpYS1oaWRkZW5cIiwgXCJ0cnVlXCIpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSk7XG5cbiAgY29uc3QgaXNPcGVuID0gKCkgPT4gbmF2LmNsYXNzTGlzdC5jb250YWlucyhcImlzLW9wZW5cIik7XG4gIGNvbnN0IG9wZW4gPSAoKSA9PiB7XG4gICAgaWYgKCFpc09wZW4oKSkge1xuICAgICAgbmF2LmNsYXNzTGlzdC5hZGQoXCJpcy1vcGVuXCIpO1xuICAgICAgbmF2LnNldEF0dHJpYnV0ZShcImFyaWEtZXhwYW5kZWRcIiwgXCJ0cnVlXCIpO1xuICAgIH1cbiAgfTtcbiAgY29uc3QgY2xvc2UgPSAoKSA9PiB7XG4gICAgaWYgKGlzT3BlbigpKSB7XG4gICAgICBuYXYuY2xhc3NMaXN0LnJlbW92ZShcImlzLW9wZW5cIik7XG4gICAgICBuYXYuc2V0QXR0cmlidXRlKFwiYXJpYS1leHBhbmRlZFwiLCBcImZhbHNlXCIpO1xuICAgIH1cbiAgfTtcbiAgY29uc3QgdG9nZ2xlID0gKCkgPT4gKGlzT3BlbigpID8gY2xvc2UoKSA6IG9wZW4oKSk7XG5cbiAgbmF2LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgXCJwb2ludGVydXBcIixcbiAgICAoZSkgPT4ge1xuICAgICAgaWYgKGUucG9pbnRlclR5cGUgPT09IFwibW91c2VcIikgcmV0dXJuO1xuICAgICAgaWYgKG1lbnUuY29udGFpbnMoZS50YXJnZXQpKSByZXR1cm47XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgdG9nZ2xlKCk7XG4gICAgfSxcbiAgICB7IHBhc3NpdmU6IGZhbHNlIH1cbiAgKTtcbiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJkb3duXCIsIChlKSA9PiB7XG4gICAgaWYgKCFuYXYucGFyZW50RWxlbWVudC5jb250YWlucyhlLnRhcmdldCkpIGNsb3NlKCk7XG4gIH0pO1xuICBuYXYuYWRkRXZlbnRMaXN0ZW5lcihcImtleWRvd25cIiwgKGUpID0+IHtcbiAgICBpZiAoZS5rZXkgPT09IFwiRW50ZXJcIiB8fCBlLmtleSA9PT0gXCIgXCIpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHRvZ2dsZSgpO1xuICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09IFwiRXNjYXBlXCIpIHtcbiAgICAgIGlmIChpc09wZW4oKSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGNsb3NlKCk7XG4gICAgICAgIG5hdi5mb2N1cygpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoKGUua2V5ID09PSBcIkFycm93RG93blwiIHx8IGUua2V5ID09PSBcIkRvd25cIikgJiYgIWlzT3BlbigpKSB7XG4gICAgICBvcGVuKCk7XG4gICAgICBmb2N1c0ZpcnN0SXRlbShtZW51KTtcbiAgICB9XG4gIH0pO1xuXG4gIGZ1bmN0aW9uIGhhbmRsZUNob29zZUxhbmcoZSkge1xuICAgIGNvbnN0IGl0ZW0gPSBlLnRhcmdldC5jbG9zZXN0KFwiLm5hdmlnYXRpb25fX2l0ZW1cIik7XG4gICAgaWYgKCFpdGVtKSByZXR1cm47XG4gICAgaWYgKGUuY2FuY2VsYWJsZSkgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgY29uc3QgYSA9IGl0ZW0uY2xvc2VzdChcImFcIik7XG4gICAgaWYgKGEpIHtcbiAgICAgIGlmIChlLmNhbmNlbGFibGUpIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIGEuc2V0QXR0cmlidXRlKFwiaHJlZlwiLCBcIiNcIik7XG4gICAgfVxuICAgIGNvbnN0IGNvZGUgPSBpdGVtLmdldEF0dHJpYnV0ZShcInZhbHVlXCIpO1xuICAgIGNvbnN0IGZpbmlzaCA9ICgpID0+XG4gICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuICAgICAgICBjbG9zZSgpO1xuICAgICAgICBjbG9zZUFsbE5hdnMoKTtcbiAgICAgICAgbmF2LmJsdXIoKTtcbiAgICAgICAgZG9jdW1lbnQuYWN0aXZlRWxlbWVudD8uYmx1cj8uKCk7XG4gICAgICB9KTtcbiAgICBpZiAoU1VQUE9SVEVELmluY2x1ZGVzKGNvZGUpKVxuICAgICAgUHJvbWlzZS5yZXNvbHZlKHNldExhbmcoY29kZSkpLmZpbmFsbHkoZmluaXNoKTtcbiAgICBlbHNlIHtcbiAgICAgIGNvbnN0IG5ld0ltZyA9IGl0ZW0ucXVlcnlTZWxlY3RvcihcIi5uYXZpZ2F0aW9uX19pdGVtSW1nXCIpO1xuICAgICAgY29uc3QgbmV3VGV4dCA9IGl0ZW0ucXVlcnlTZWxlY3RvcihcIi5uYXZpZ2F0aW9uX19pdGVtVGV4dFwiKTtcbiAgICAgIGNvbnN0IGhlYWRJbWcgPSBuYXYucXVlcnlTZWxlY3RvcihcIi5uYXZpZ2F0aW9uX19pdGVtSW1nXCIpO1xuICAgICAgY29uc3QgaGVhZFR4dCA9IG5hdi5xdWVyeVNlbGVjdG9yKFwiLm5hdmlnYXRpb25fX2l0ZW1UZXh0XCIpO1xuICAgICAgaWYgKG5ld0ltZyAmJiBoZWFkSW1nKSB7XG4gICAgICAgIGhlYWRJbWcuc3JjID0gbmV3SW1nLnNyYztcbiAgICAgICAgaGVhZEltZy5hbHQgPSBuZXdJbWcuYWx0IHx8IFwiXCI7XG4gICAgICB9XG4gICAgICBpZiAobmV3VGV4dCAmJiBoZWFkVHh0KSBoZWFkVHh0LnRleHRDb250ZW50ID0gbmV3VGV4dC50ZXh0Q29udGVudDtcbiAgICAgIGZpbmlzaCgpO1xuICAgIH1cbiAgfVxuICBtZW51LmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBoYW5kbGVDaG9vc2VMYW5nKTtcbiAgbWVudS5hZGRFdmVudExpc3RlbmVyKFwidG91Y2hlbmRcIiwgaGFuZGxlQ2hvb3NlTGFuZywgeyBwYXNzaXZlOiBmYWxzZSB9KTtcbiAgbWVudS5hZGRFdmVudExpc3RlbmVyKFwicG9pbnRlcnVwXCIsIGhhbmRsZUNob29zZUxhbmcsIHsgcGFzc2l2ZTogZmFsc2UgfSk7XG5cbiAgLy8gY29uc3QgY2xvc2UgPSAoKSA9PiB7IGlmIChpc09wZW4oKSkgeyBuYXYuY2xhc3NMaXN0LnJlbW92ZShcImlzLW9wZW5cIik7IG5hdi5zZXRBdHRyaWJ1dGUoXCJhcmlhLWV4cGFuZGVkXCIsXCJmYWxzZVwiKTsgfSB9O1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcIm9yaWVudGF0aW9uY2hhbmdlXCIsIGNsb3NlKTtcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJyZXNpemVcIiwgY2xvc2UpO1xuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwidmlzaWJpbGl0eWNoYW5nZVwiLCAoKSA9PiB7XG4gICAgaWYgKGRvY3VtZW50LmhpZGRlbikgY2xvc2UoKTtcbiAgfSk7XG4gIG5hdi5zdHlsZS50b3VjaEFjdGlvbiA9IFwibWFuaXB1bGF0aW9uXCI7XG4gIG1lbnUuc3R5bGUudG91Y2hBY3Rpb24gPSBcIm1hbmlwdWxhdGlvblwiO1xufVxuXG5mdW5jdGlvbiBmb2N1c0ZpcnN0SXRlbShtZW51KSB7XG4gIGNvbnN0IGZpcnN0ID0gW1xuICAgIC4uLm1lbnUucXVlcnlTZWxlY3RvckFsbChcIi5uYXZpZ2F0aW9uX19pdGVtOm5vdChbaGlkZGVuXSlcIiksXG4gIF1bMF07XG4gIGlmIChmaXJzdCkgZmlyc3QuZm9jdXMoKTtcbn1cblxuZnVuY3Rpb24gY2xvc2VBbGxOYXZzKCkge1xuICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiLm5hdmlnYXRpb24uaXMtb3BlblwiKS5mb3JFYWNoKChuYXYpID0+IHtcbiAgICBuYXYuY2xhc3NMaXN0LnJlbW92ZShcImlzLW9wZW5cIik7XG4gICAgbmF2LnNldEF0dHJpYnV0ZShcImFyaWEtZXhwYW5kZWRcIiwgXCJmYWxzZVwiKTtcbiAgICBjb25zdCBtZW51ID0gbmF2LnF1ZXJ5U2VsZWN0b3IoXCIubmF2aWdhdGlvbl9faXRlbXNcIik7XG4gICAgaWYgKG1lbnUpIHtcbiAgICAgIG1lbnUuc2V0QXR0cmlidXRlKFwiYXJpYS1oaWRkZW5cIiwgXCJ0cnVlXCIpO1xuICAgICAgbWVudS5zdHlsZS5wb2ludGVyRXZlbnRzID0gXCJub25lXCI7XG4gICAgICBtZW51LnN0eWxlLnZpc2liaWxpdHkgPSBcImhpZGRlblwiO1xuICAgICAgbWVudS5zdHlsZS5vcGFjaXR5ID0gXCIwXCI7XG4gICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuICAgICAgICBtZW51LnJlbW92ZUF0dHJpYnV0ZShcImFyaWEtaGlkZGVuXCIpO1xuICAgICAgICBtZW51LnN0eWxlLnBvaW50ZXJFdmVudHMgPSBcIlwiO1xuICAgICAgICBtZW51LnN0eWxlLnZpc2liaWxpdHkgPSBcIlwiO1xuICAgICAgICBtZW51LnN0eWxlLm9wYWNpdHkgPSBcIlwiO1xuICAgICAgfSk7XG4gICAgfVxuICB9KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGtpbGxBbGxIb3ZlcnMoKSB7XG4gIHRyeSB7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcIjpob3ZlclwiKS5mb3JFYWNoKChlbCkgPT4gZWwuYmx1cj8uKCkpO1xuICB9IGNhdGNoIChfKSB7fVxufVxuXG5mdW5jdGlvbiB1cGRhdGVMYW5nSW5VcmwobGFuZywgb3B0cyA9IFVSTF9MQU5HX09QVElPTlMpIHtcbiAgY29uc3Qge1xuICAgIG1ldGhvZCA9IFwicmVwbGFjZVwiLFxuICAgIGNsZWFuRGVmYXVsdCA9IGZhbHNlLFxuICAgIGZhbGxiYWNrID0gRkFMTEJBQ0ssXG4gICAgcGFyYW0gPSBcImxhbmdcIixcbiAgfSA9IG9wdHMgfHwge307XG5cbiAgdHJ5IHtcbiAgICBjb25zdCB1cmwgPSBuZXcgVVJMKHdpbmRvdy5sb2NhdGlvbi5ocmVmKTtcblxuICAgIGlmIChjbGVhbkRlZmF1bHQgJiYgbGFuZyA9PT0gZmFsbGJhY2spIHtcbiAgICAgIHVybC5zZWFyY2hQYXJhbXMuZGVsZXRlKHBhcmFtKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdXJsLnNlYXJjaFBhcmFtcy5zZXQocGFyYW0sIGxhbmcpO1xuICAgIH1cblxuICAgIC8vIFx1MDQzMlx1MDQzOFx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQ0M1x1MDQ1NFx1MDQzQ1x1MDQzRSBcdTA0MzJcdTA0NTZcdTA0MzRcdTA0M0RcdTA0M0VcdTA0NDFcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDQ4XHUwNDNCXHUwNDRGXHUwNDQ1LCBcdTA0NDlcdTA0M0VcdTA0MzEgXHUwNDQzXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM4IFx1MDQzN1x1MDQzMFx1MDQzOVx1MDQzMlx1MDQzRVx1MDQzM1x1MDQzRSBvcmlnaW5cbiAgICBjb25zdCBuZXh0ID0gdXJsLnBhdGhuYW1lICsgKHVybC5zZWFyY2ggfHwgXCJcIikgKyAodXJsLmhhc2ggfHwgXCJcIik7XG4gICAgY29uc3QgY3VycmVudCA9IGxvY2F0aW9uLnBhdGhuYW1lICsgbG9jYXRpb24uc2VhcmNoICsgbG9jYXRpb24uaGFzaDtcblxuICAgIGlmIChuZXh0ID09PSBjdXJyZW50KSByZXR1cm47IC8vIFx1MDQzRFx1MDQ1Nlx1MDQ0N1x1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0RcdTA0MzUgXHUwNDM3XHUwNDNDXHUwNDU2XHUwNDNEXHUwNDM4XHUwNDNCXHUwNDNFXHUwNDQxXHUwNDRGXG5cbiAgICBpZiAobWV0aG9kID09PSBcInB1c2hcIikge1xuICAgICAgaGlzdG9yeS5wdXNoU3RhdGUobnVsbCwgXCJcIiwgbmV4dCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGhpc3RvcnkucmVwbGFjZVN0YXRlKG51bGwsIFwiXCIsIG5leHQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gXHUwNDM0XHUwNDQzXHUwNDM2XHUwNDM1IFx1MDQ0MFx1MDQ1Nlx1MDQzNFx1MDQzQVx1MDQ1Nlx1MDQ0MVx1MDQzRFx1MDQzOFx1MDQzOSBmYWxsYmFjayBcdTA0M0RcdTA0MzAgXHUwNDMyXHUwNDM4XHUwNDNGXHUwNDMwXHUwNDM0XHUwNDNFXHUwNDNBIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzMVx1MDQzQlx1MDQzNVx1MDQzQyBcdTA0NTZcdTA0MzcgVVJMKClcbiAgICBjb25zdCBwYXJhbXMgPSBuZXcgVVJMU2VhcmNoUGFyYW1zKGxvY2F0aW9uLnNlYXJjaCk7XG4gICAgaWYgKGNsZWFuRGVmYXVsdCAmJiBsYW5nID09PSBmYWxsYmFjaykge1xuICAgICAgcGFyYW1zLmRlbGV0ZShwYXJhbSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHBhcmFtcy5zZXQocGFyYW0sIGxhbmcpO1xuICAgIH1cbiAgICBjb25zdCBxID0gcGFyYW1zLnRvU3RyaW5nKCk7XG4gICAgY29uc3QgbmV4dCA9IGxvY2F0aW9uLnBhdGhuYW1lICsgKHEgPyBgPyR7cX1gIDogXCJcIikgKyBsb2NhdGlvbi5oYXNoO1xuICAgIGNvbnN0IGN1cnJlbnQgPSBsb2NhdGlvbi5wYXRobmFtZSArIGxvY2F0aW9uLnNlYXJjaCArIGxvY2F0aW9uLmhhc2g7XG4gICAgaWYgKG5leHQgPT09IGN1cnJlbnQpIHJldHVybjtcbiAgICBoaXN0b3J5LnJlcGxhY2VTdGF0ZShudWxsLCBcIlwiLCBuZXh0KTtcbiAgfVxufSIsICIvKipcbiAqIFx1MDQxRlx1MDQ0M1x1MDQzMVx1MDQzQlx1MDQ1Nlx1MDQ0N1x1MDQzRFx1MDQzOFx1MDQzOSBBUEkgXHUwNDMzXHUwNDQwXHUwNDM4LlxuICovXG4vLyBleHBvcnQgZnVuY3Rpb24gaW5pdEdhbWUoKSB7XG4vLyBjb25zdCBidG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLm1haW5Db250ZW50X19idG5cIik7XG4vLyAgIGNvbnN0IGdhbWUgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLmdhbWVcIik7XG4vLyAgIGNvbnN0IHBvcHVwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJwb3B1cFwiKTtcblxuLy8gICBpZiAoIWJ0biB8fCAhZ2FtZSB8fCAhcG9wdXApIHJldHVybjtcblxuLy8gICAvLyBcdTA0MUFcdTA0M0VcdTA0M0RcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0NDJcdTA0MzggXHUwNDNGXHUwNDU2XHUwNDM0IFx1MDQ0Mlx1MDQzMlx1MDQzRVx1MDQ0RSBcdTA0NDFcdTA0NTZcdTA0NDJcdTA0M0FcdTA0NDNcbi8vICAgY29uc3QgVklTSUJMRV9ST1dTID0gNTtcbi8vICAgY29uc3QgQ09MVU1OUyA9IDY7XG4vLyAgIGNvbnN0IEdBUF9NUyA9IDUwOyAvLyBcdTA0MzJcdTA0NTZcdTA0MzRcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0NTZcdTA0MzRcdTA0MzBcdTA0NTQgLS1nYXBcbi8vICAgY29uc3QgRFJPUF9NUyA9IDMwMDA7IC8vIFx1MDQzMlx1MDQ1Nlx1MDQzNFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQ1Nlx1MDQzNFx1MDQzMFx1MDQ1NCAtLWRyb3AtZHVyXG4vLyAgIGNvbnN0IG1heERpYWcgPSBDT0xVTU5TIC0gMSArIChWSVNJQkxFX1JPV1MgLSAxKTtcblxuLy8gICAvLyBcdTA0MjFcdTA0MThcdTA0MUNcdTA0MTJcdTA0MUVcdTA0MUJcdTA0MTggKFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQVx1MDQzQlx1MDQzMFx1MDQzNCkuIFx1MDQxRlx1MDQ1Nlx1MDQzNFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMiBcdTA0NDFcdTA0MzJcdTA0NTZcdTA0MzkgXHUwNDNEXHUwNDMwXHUwNDMxXHUwNDU2XHUwNDQwIC8gXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDU2IFx1MDQzRlx1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQ1Nlx1MDQzMVx1MDQzRFx1MDQzRVx1MDQ1NyBcdTA0MzJcdTA0MzhcdTA0MzNcdTA0NDBcdTA0MzBcdTA0NDhcdTA0M0RcdTA0M0VcdTA0NTcgXHUwNDNBXHUwNDNFXHUwNDNDXHUwNDMxXHUwNDU2XHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDU2XHUwNDU3OlxuLy8gICBjb25zdCBTWU1CT0xTID0ge1xuLy8gICAgIDE6IHtcbi8vICAgICAgIHNyYzogXCIuL2ltZy9tYWluQ29udGFpbmVyL2dhbWVJbWdfMV8xeC53ZWJwXCIsXG4vLyAgICAgICBzcmMyeDogXCIuL2ltZy9tYWluQ29udGFpbmVyL2dhbWVJbWdfMV8yeC53ZWJwXCIsXG4vLyAgICAgfSxcbi8vICAgICAyOiB7XG4vLyAgICAgICBzcmM6IFwiLi9pbWcvbWFpbkNvbnRhaW5lci9nYW1lSW1nXzJfMXgud2VicFwiLFxuLy8gICAgICAgc3JjMng6IFwiLi9pbWcvbWFpbkNvbnRhaW5lci9nYW1lSW1nXzJfMngud2VicFwiLFxuLy8gICAgIH0sXG4vLyAgICAgMzoge1xuLy8gICAgICAgc3JjOiBcIi4vaW1nL21haW5Db250YWluZXIvZ2FtZUltZ18zXzF4LndlYnBcIixcbi8vICAgICAgIHNyYzJ4OiBcIi4vaW1nL21haW5Db250YWluZXIvZ2FtZUltZ18zXzJ4LndlYnBcIixcbi8vICAgICB9LFxuLy8gICAgIDQ6IHtcbi8vICAgICAgIHNyYzogXCIuL2ltZy9tYWluQ29udGFpbmVyL2dhbWVJbWdfNF8xeC53ZWJwXCIsXG4vLyAgICAgICBzcmMyeDogXCIuL2ltZy9tYWluQ29udGFpbmVyL2dhbWVJbWdfNF8yeC53ZWJwXCIsXG4vLyAgICAgfSxcbi8vICAgICA1OiB7XG4vLyAgICAgICBzcmM6IFwiLi9pbWcvbWFpbkNvbnRhaW5lci9nYW1lSW1nXzVfMXgud2VicFwiLFxuLy8gICAgICAgc3JjMng6IFwiLi9pbWcvbWFpbkNvbnRhaW5lci9nYW1lSW1nXzVfMngud2VicFwiLFxuLy8gICAgIH0sXG4vLyAgICAgNjoge1xuLy8gICAgICAgc3JjOiBcIi4vaW1nL21haW5Db250YWluZXIvZ2FtZUltZ182XzF4LndlYnBcIixcbi8vICAgICAgIHNyYzJ4OiBcIi4vaW1nL21haW5Db250YWluZXIvZ2FtZUltZ182XzJ4LndlYnBcIixcbi8vICAgICB9LFxuLy8gICAgIDc6IHtcbi8vICAgICAgIHNyYzogXCIuL2ltZy9tYWluQ29udGFpbmVyL2dhbWVJbWdfN18xeC53ZWJwXCIsXG4vLyAgICAgICBzcmMyeDogXCIuL2ltZy9tYWluQ29udGFpbmVyL2dhbWVJbWdfN18yeC53ZWJwXCIsXG4vLyAgICAgfSxcbi8vICAgICA4OiB7XG4vLyAgICAgICBzcmM6IFwiLi9pbWcvbWFpbkNvbnRhaW5lci9nYW1lSW1nXzhfMXgud2VicFwiLFxuLy8gICAgICAgc3JjMng6IFwiLi9pbWcvbWFpbkNvbnRhaW5lci9nYW1lSW1nXzhfMngud2VicFwiLFxuLy8gICAgIH0sXG4vLyAgICAgOToge1xuLy8gICAgICAgc3JjOiBcIi4vaW1nL21haW5Db250YWluZXIvZ2FtZUltZ185XzF4LndlYnBcIixcbi8vICAgICAgIHNyYzJ4OiBcIi4vaW1nL21haW5Db250YWluZXIvZ2FtZUltZ185XzJ4LndlYnBcIixcbi8vICAgICB9LFxuLy8gICB9O1xuXG4vLyAgIC8vIFx1MDQxMlx1MDQxOFx1MDQxM1x1MDQyMFx1MDQxMFx1MDQyOFx1MDQxRFx1MDQxMCBcdTA0MjFcdTA0MDZcdTA0MjJcdTA0MUFcdTA0MTA6IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0MzZcdTA0M0RcdTA0M0VcdTA0NTcgXHUwNDNBXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDNEXHUwNDNBXHUwNDM4IDUgXHUwNDQxXHUwNDM4XHUwNDNDXHUwNDMyXHUwNDNFXHUwNDNCXHUwNDU2XHUwNDMyICh0b3AgLT4gYm90dG9tKSwgXHUwNDRGXHUwNDNBXHUwNDU2IFx1MDQxQ1x1MDQxMFx1MDQyRVx1MDQyMlx1MDQyQyBcdTA0MTdcdTA0MTBcdTA0MUJcdTA0MThcdTA0MjhcdTA0MThcdTA0MjJcdTA0MThcdTA0MjFcdTA0MkMgXHUwNDQzIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ1NlxuLy8gICAvLyBcdTA0MUZcdTA0MDZcdTA0MTRcdTA0MjFcdTA0MjJcdTA0MTBcdTA0MTIgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDU3IElEIFx1MDQ0Mlx1MDQ0M1x1MDQ0Mjpcbi8vICAgY29uc3QgV0lOX0dSSUQgPSBbXG4vLyAgICAgWzksIDUsIDQsIDMsIDMsIDEsIDddLFxuLy8gICAgIFsxLCAyLCAyLCAzLCA4LCA0LCA2XSxcbi8vICAgICBbNCwgMywgMywgMywgNSwgMiwgOV0sXG4vLyAgICAgWzgsIDMsIDEsIDIsIDQsIDUsIDJdLFxuLy8gICAgIFsyLCAyLCA0LCA4LCA2LCA3LCA1XSxcbi8vICAgICBbMSwgNSwgOSwgNywgMSwgOSwgNl0sXG4vLyAgIF07XG5cbi8vICAgLy8gXHUwNDI1XHUwNDM1XHUwNDNCXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM4XG4vLyAgIGNvbnN0IGdldENvbHVtbnMgPSAoKSA9PiBBcnJheS5mcm9tKGdhbWUucXVlcnlTZWxlY3RvckFsbChcIi5nYW1lX19jb2xcIikpO1xuLy8gICBmdW5jdGlvbiBjcmVhdGVJbWdFbChzeW1ib2xJZCkge1xuLy8gICAgIGNvbnN0IHsgc3JjLCBzcmMyeCB9ID0gU1lNQk9MU1tzeW1ib2xJZF07XG4vLyAgICAgY29uc3QgcGljdHVyZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwaWN0dXJlXCIpO1xuLy8gICAgIGNvbnN0IHNvdXJjZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzb3VyY2VcIik7XG4vLyAgICAgc291cmNlLnR5cGUgPSBcImltYWdlL3dlYnBcIjtcbi8vICAgICBzb3VyY2Uuc3Jjc2V0ID0gYCR7c3JjfSAxeCwgJHtzcmMyeH0gMnhgO1xuLy8gICAgIGNvbnN0IGltZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbWdcIik7XG4vLyAgICAgaW1nLmNsYXNzTmFtZSA9IFwiZ2FtZV9fY29sSW1nXCI7XG4vLyAgICAgaW1nLnNyYyA9IHNyYztcbi8vICAgICBpbWcuYWx0ID0gXCJcIjtcbi8vICAgICBwaWN0dXJlLmFwcGVuZENoaWxkKHNvdXJjZSk7XG4vLyAgICAgcGljdHVyZS5hcHBlbmRDaGlsZChpbWcpO1xuLy8gICAgIHJldHVybiB7IHBpY3R1cmUsIGltZyB9O1xuLy8gICB9XG5cbi8vICAgLy8gMSkgXHUwNDIyXHUwNDM1XHUwNDMzXHUwNDQzXHUwNDU0XHUwNDNDXHUwNDNFIFx1MDQxRlx1MDQxRVx1MDQyMFx1MDQyRlx1MDQxNFx1MDQxRVx1MDQxQSBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDQ3XHUwNDMwXHUwNDQyXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDM4XHUwNDQ1IFx1MDQzQVx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzOFx1MDQzRFx1MDQzRVx1MDQzQSBcdTA0NTYgXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDU0XHUwNDNDXHUwNDNFIFx1MDQ1N1x1MDQ0NVx1MDQzRFx1MDQ1NCBcdTA0M0ZcdTA0MzBcdTA0MzRcdTA0NTZcdTA0M0RcdTA0M0RcdTA0NEYgKGRyb3ApXG4vLyAgIGZ1bmN0aW9uIGRyb3BJbml0aWFsR3JpZCgpIHtcbi8vICAgICBnYW1lLmNsYXNzTGlzdC5hZGQoXCJpcy1zcGlubmluZ1wiKTtcbi8vICAgICAvLyBcdTA0MzJcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0NEZcdTA0NTRcdTA0M0NcdTA0M0UgLS1vcmRlciBcdTA0MzdcdTA0MzAgXHUwNDQ0XHUwNDNFXHUwNDQwXHUwNDNDXHUwNDQzXHUwNDNCXHUwNDNFXHUwNDRFIChcdTA0M0FcdTA0M0VcdTA0M0JcdTA0M0VcdTA0M0RcdTA0M0FcdTA0MzAgKyBcdTA0M0ZcdTA0M0VcdTA0MzdcdTA0MzhcdTA0NDZcdTA0NTZcdTA0NEYgXHUwNDMyXHUwNDU2XHUwNDM0XHUwNDNEXHUwNDM4XHUwNDM3XHUwNDQzKVxuLy8gICAgIGdldENvbHVtbnMoKS5mb3JFYWNoKChjb2wsIGNJZHgpID0+IHtcbi8vICAgICAgIGNvbnN0IGltZ3MgPSBBcnJheS5mcm9tKGNvbC5xdWVyeVNlbGVjdG9yQWxsKFwiLmdhbWVfX2NvbEltZ1wiKSk7XG4vLyAgICAgICBjb25zdCByb3dzID0gaW1ncy5sZW5ndGg7IC8vIDVcbi8vICAgICAgIGltZ3MuZm9yRWFjaCgoaW1nLCByVG9wKSA9PiB7XG4vLyAgICAgICAgIGNvbnN0IGZyb21Cb3R0b20gPSByb3dzIC0gMSAtIHJUb3A7XG4vLyAgICAgICAgIGltZy5zdHlsZS5zZXRQcm9wZXJ0eShcIi0tb3JkZXJcIiwgY0lkeCArIGZyb21Cb3R0b20pO1xuLy8gICAgICAgICBpbWcuY2xhc3NMaXN0LmFkZChcImRyb3BcIik7XG4vLyAgICAgICB9KTtcbi8vICAgICB9KTtcbi8vICAgfVxuXG4vLyAgIC8vIDIpIFx1MDQxNFx1MDQxRVx1MDQyOTogXHUwNDQxXHUwNDQyXHUwNDMyXHUwNDNFXHUwNDQwXHUwNDRFXHUwNDU0XHUwNDNDXHUwNDNFIFx1MDQ0MFx1MDQ1Nlx1MDQzMlx1MDQzRFx1MDQzRSA1IFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzOFx1MDQ0NSBcdTA0M0FcdTA0MzBcdTA0NDBcdTA0NDJcdTA0MzhcdTA0M0RcdTA0M0VcdTA0M0EgXHUwNDQzIFx1MDQxQVx1MDQxRVx1MDQxNlx1MDQxRFx1MDQwNlx1MDQxOSBcdTA0M0FcdTA0M0VcdTA0M0JcdTA0M0VcdTA0M0RcdTA0NDZcdTA0NTYgKHdpbi1ncmlkKSwgXHUwNDQ5XHUwNDNFIFx1MDQzRlx1MDQzMFx1MDQzNFx1MDQzMFx1MDQ0RVx1MDQ0Mlx1MDQ0QyBcdTA0MTdcdTA0MTNcdTA0MUVcdTA0MjBcdTA0MTggXHUwNDQzIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzNSBcdTA0NTYgXHUwNDE3XHUwNDEwXHUwNDFCXHUwNDE4XHUwNDI4XHUwNDEwXHUwNDJFXHUwNDIyXHUwNDJDXHUwNDIxXHUwNDJGIFx1MDQ0Mlx1MDQzMFx1MDQzQ1xuLy8gICBsZXQgcmFpblN0YXJ0ZWQgPSBmYWxzZTtcbi8vICAgZnVuY3Rpb24gZW5zdXJlT3ZlcmxheShjb2xFbCkge1xuLy8gICAgIC8vIFx1MDQ0OFx1MDQ0M1x1MDQzQVx1MDQzMFx1MDQ1NFx1MDQzQ1x1MDQzRSBcdTA0NDdcdTA0MzggXHUwNDMyXHUwNDM2XHUwNDM1IFx1MDQ1NCBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0JcdTA0MzVcdTA0Mzlcbi8vICAgICBsZXQgb3ZlcmxheSA9IGNvbEVsLnF1ZXJ5U2VsZWN0b3IoXCIuZ2FtZV9fY29sT3ZlcmxheVwiKTtcbi8vICAgICBpZiAoIW92ZXJsYXkpIHtcbi8vICAgICAgIG92ZXJsYXkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuLy8gICAgICAgb3ZlcmxheS5jbGFzc05hbWUgPSBcImdhbWVfX2NvbE92ZXJsYXlcIjtcbi8vICAgICAgIGNvbEVsLmFwcGVuZENoaWxkKG92ZXJsYXkpOyAvLyBcdTA0MUZcdTA0MUVcdTA0MTJcdTA0MTVcdTA0MjBcdTA0MjUgXHUwNDNBXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDNEXHUwNDNBXHUwNDM4LCBcdTA0MzBcdTA0M0JcdTA0MzUgXHUwNDNEXHUwNDM1IFx1MDQzMlx1MDQzRlx1MDQzQlx1MDQzOFx1MDQzMlx1MDQzMFx1MDQ1NCBcdTA0M0RcdTA0MzAgXHUwNDU3XHUwNDU3IFx1MDQ0NFx1MDQzQlx1MDQzRVx1MDQ0M1xuLy8gICAgIH1cbi8vICAgICByZXR1cm4gb3ZlcmxheTtcbi8vICAgfVxuXG4vLyAgIGZ1bmN0aW9uIHN0YXJ0UmFpbk9uY2Uod2luR3JpZCkge1xuLy8gICAgIGlmIChyYWluU3RhcnRlZCkgcmV0dXJuO1xuLy8gICAgIHJhaW5TdGFydGVkID0gdHJ1ZTtcblxuLy8gICAgIGNvbnN0IG1heERpYWcgPSBDT0xVTU5TIC0gMSArIChWSVNJQkxFX1JPV1MgLSAxKTtcbi8vICAgICBsZXQgbGFzdFJhaW5JbWcgPSBudWxsO1xuXG4vLyAgICAgY29uc3QgY29scyA9IEFycmF5LmZyb20oZ2FtZS5xdWVyeVNlbGVjdG9yQWxsKFwiLmdhbWVfX2NvbFwiKSk7XG4vLyAgICAgY29scy5mb3JFYWNoKChjb2wsIGNJZHgpID0+IHtcbi8vICAgICAgIGNvbnN0IG92ZXJsYXkgPSBlbnN1cmVPdmVybGF5KGNvbCk7XG4vLyAgICAgICAvLyBcdTA0MUVcdTA0NDdcdTA0MzhcdTA0NDlcdTA0MzBcdTA0NTRcdTA0M0NcdTA0M0UgXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNCXHUwNDM1XHUwNDM5IFx1MDQzRFx1MDQzMCBcdTA0MzJcdTA0NDFcdTA0NEZcdTA0M0EgXHUwNDMyXHUwNDM4XHUwNDNGXHUwNDMwXHUwNDM0XHUwNDNFXHUwNDNBIChcdTA0NDBcdTA0MzBcdTA0MzdcdTA0M0VcdTA0MzJcdTA0MzhcdTA0MzkgXHUwNDQxXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwXHUwNDQwXHUwNDU2XHUwNDM5LCBcdTA0MzBcdTA0M0JcdTA0MzUgXHUwNDQ1XHUwNDMwXHUwNDM5IFx1MDQzMVx1MDQ0M1x1MDQzNFx1MDQzNSlcbi8vICAgICAgIG92ZXJsYXkuaW5uZXJIVE1MID0gXCJcIjtcblxuLy8gICAgICAgLy8gXHUwNDQxXHUwNDQyXHUwNDMyXHUwNDNFXHUwNDQwXHUwNDRFXHUwNDU0XHUwNDNDXHUwNDNFIFx1MDQ0MFx1MDQ1Nlx1MDQzMlx1MDQzRFx1MDQzRSA1IFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzOFx1MDQ0NSBcdTA0M0FcdTA0MzBcdTA0NDBcdTA0NDJcdTA0MzhcdTA0M0RcdTA0M0VcdTA0M0EsIFx1MDQ0Rlx1MDQzQVx1MDQ1NiBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0NDNcdTA0NDJcdTA0NEMgXHUwNDQzIFx1MDQzMlx1MDQzOFx1MDQzNFx1MDQzOFx1MDQzQ1x1MDQ1NiBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0NDJcdTA0MzggKHRvcC0+Ym90dG9tKVxuLy8gICAgICAgY29uc3QgZnJhZyA9IGRvY3VtZW50LmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKTtcbi8vICAgICAgIGZvciAobGV0IHJUb3AgPSAwOyByVG9wIDwgVklTSUJMRV9ST1dTOyByVG9wKyspIHtcbi8vICAgICAgICAgY29uc3Qgc3ltSWQgPSB3aW5HcmlkW2NJZHhdW3JUb3BdO1xuLy8gICAgICAgICBjb25zdCB7IHBpY3R1cmUsIGltZyB9ID0gY3JlYXRlSW1nRWwoc3ltSWQpO1xuXG4vLyAgICAgICAgIC8vIFx1MDQxRlx1MDQzRVx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQSBcdTA0M0FcdTA0MzBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0MzRcdTA0NDMgXHUwMEFCXHUwNDM3IFx1MDQzRFx1MDQzOFx1MDQzNlx1MDQzRFx1MDQ0Q1x1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0JcdTA0NTZcdTA0MzJcdTA0M0VcdTA0MzNcdTA0M0VcdTAwQkI6XG4vLyAgICAgICAgIGNvbnN0IGZyb21Cb3R0b20gPSBWSVNJQkxFX1JPV1MgLSAxIC0gclRvcDsgLy8gNC4uMFxuLy8gICAgICAgICBjb25zdCBvcmRlciA9IGNJZHggKyBmcm9tQm90dG9tO1xuXG4vLyAgICAgICAgIGltZy5zdHlsZS5zZXRQcm9wZXJ0eShcIi0tb3JkZXJcIiwgb3JkZXIpO1xuLy8gICAgICAgICBpbWcuY2xhc3NMaXN0LmFkZChcInJhaW4taW5cIik7XG4vLyAgICAgICAgIGltZy5zdHlsZS5vcGFjaXR5ID0gXCIwXCI7IC8vIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQ0NVx1MDQzRVx1MDQzMlx1MDQzQVx1MDQzMCBcdTA0MzJcdTA0NTZcdTA0MzQgXHUwNDNDXHUwNDU2XHUwNDNBXHUwNDQwXHUwNDNFLVx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzQ1x1MDQ0MyBcdTA0MzRcdTA0M0UgXHUwNDM3XHUwNDMwXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDQxXHUwNDQzXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDRGIENTU1xuXG4vLyAgICAgICAgIGlmIChvcmRlciA9PT0gbWF4RGlhZykgbGFzdFJhaW5JbWcgPSBpbWc7XG5cbi8vICAgICAgICAgZnJhZy5hcHBlbmRDaGlsZChwaWN0dXJlKTtcbi8vICAgICAgIH1cbi8vICAgICAgIG92ZXJsYXkuYXBwZW5kQ2hpbGQoZnJhZyk7XG4vLyAgICAgfSk7XG5cbi8vICAgICAvLyBcdTA0MUFcdTA0M0VcdTA0M0JcdTA0MzggXHUwNDMyXHUwNDU2XHUwNDM0XHUwNDNGXHUwNDQwXHUwNDMwXHUwNDQ2XHUwNDRFXHUwNDU0IFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzRFx1MDQ1Nlx1MDQzOSByYWluLVx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0MiBcdTIwMTQgXHUwNDNGXHUwNDNFXHUwNDNGXHUwNDMwXHUwNDNGIFx1MDQ1NiBcdTA0M0JcdTA0M0VcdTA0M0Fcbi8vICAgICBpZiAobGFzdFJhaW5JbWcpIHtcbi8vICAgICAgIGxhc3RSYWluSW1nLmFkZEV2ZW50TGlzdGVuZXIoXG4vLyAgICAgICAgIFwiYW5pbWF0aW9uZW5kXCIsXG4vLyAgICAgICAgICgpID0+IHtcbi8vICAgICAgICAgICB0cmlnZ2VyRXhwbG9zaW9ucyh3aW5HcmlkKS50aGVuKFxuLy8gICAgICAgICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4vLyAgICAgICAgICAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKFwiZ2FtZS1zcHVuXCIsIHRydWUpO1xuLy8gICAgICAgICAgICAgICBkb2N1bWVudC5kaXNwYXRjaEV2ZW50KG5ldyBDdXN0b21FdmVudChcInNsb3Q6Ymlnd2luXCIpKTtcbi8vICAgICAgICAgICAgIH0sIDEzMDApXG4vLyAgICAgICAgICAgKTtcbi8vICAgICAgICAgfSxcbi8vICAgICAgICAgeyBvbmNlOiB0cnVlIH1cbi8vICAgICAgICk7XG4vLyAgICAgfSBlbHNlIHtcbi8vICAgICAgIHNldFRpbWVvdXQoXG4vLyAgICAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKFwiZ2FtZS1zcHVuXCIsIHRydWUpLFxuLy8gICAgICAgICBkb2N1bWVudC5kaXNwYXRjaEV2ZW50KG5ldyBDdXN0b21FdmVudChcInNsb3Q6Ymlnd2luXCIpKSxcbi8vICAgICAgICAgcGFyc2VGbG9hdChnZXRDb21wdXRlZFN0eWxlKGdhbWUpLmdldFByb3BlcnR5VmFsdWUoXCItLWRyb3AtZHVyXCIpKSAqXG4vLyAgICAgICAgICAgMTAwMCB8fCAzNTBcbi8vICAgICAgICk7XG4vLyAgICAgfVxuLy8gICB9XG5cbi8vICAgZnVuY3Rpb24gdHJpZ2dlckV4cGxvc2lvbnMod2luR3JpZCkge1xuLy8gICAgIC8vIFx1MDQxRlx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQzMFx1MDQ1NFx1MDQzQ1x1MDQzRSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0NcdTA0NTZcdTA0NDEsIFx1MDQ0Rlx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0MzJcdTA0MzhcdTA0M0FcdTA0M0VcdTA0M0RcdTA0MzBcdTA0NTRcdTA0NDJcdTA0NENcdTA0NDFcdTA0NEYsIFx1MDQzQVx1MDQzRVx1MDQzQlx1MDQzOCBcdTA0MTJcdTA0MjFcdTA0MDYgXHUwNDMyXHUwNDM4XHUwNDMxXHUwNDQzXHUwNDQ1XHUwNDM4IChcdTA0MzJcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDdcdTA0M0RcdTA0M0UgXHUwNDM3IFx1MDQzRlx1MDQzRVx1MDQ0Rlx1MDQzMlx1MDQzRVx1MDQ0RSBcdTAwQUJib29tXHUwMEJCKSBcdTA0MzdcdTA0MzBcdTA0M0FcdTA0NTZcdTA0M0RcdTA0NDdcdTA0MzBcdTA0NDJcdTA0NENcdTA0NDFcdTA0NEZcbi8vICAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHtcbi8vICAgICAgIGNvbnN0IG92ZXJsYXlzID0gZ2V0Q29sdW1ucygpLm1hcCgoY29sKSA9PlxuLy8gICAgICAgICBjb2wucXVlcnlTZWxlY3RvcihcIi5nYW1lX19jb2xPdmVybGF5XCIpXG4vLyAgICAgICApO1xuLy8gICAgICAgY29uc3QgdGFyZ2V0cyA9IFtdO1xuXG4vLyAgICAgICAvLyBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDVcdTA0M0VcdTA0MzRcdTA0MzhcdTA0M0NcdTA0M0UgXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDQyXHUwNDM4LVx1MDQ0Nlx1MDQ1Nlx1MDQzQlx1MDQ1NiAoXHUwNDM0XHUwNDM1IFx1MDQ0MyBXSU5fR1JJRCA9PSAyKVxuLy8gICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBDT0xVTU5TOyBjKyspIHtcbi8vICAgICAgICAgY29uc3Qgb3ZlcmxheSA9IG92ZXJsYXlzW2NdO1xuLy8gICAgICAgICBpZiAoIW92ZXJsYXkpIGNvbnRpbnVlO1xuXG4vLyAgICAgICAgIC8vIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQSBcdTA0NDMgb3ZlcmxheTogdG9wLi5ib3R0b20gPSBcdTA0NTZcdTA0M0RcdTA0MzRcdTA0MzVcdTA0M0FcdTA0NDFcdTA0MzggMC4uVklTSUJMRV9ST1dTLTFcbi8vICAgICAgICAgY29uc3QgcGljdHVyZXMgPSBBcnJheS5mcm9tKFxuLy8gICAgICAgICAgIG92ZXJsYXkucXVlcnlTZWxlY3RvckFsbChcIjpzY29wZSA+IHBpY3R1cmVcIilcbi8vICAgICAgICAgKTtcbi8vICAgICAgICAgZm9yIChsZXQgclRvcCA9IDA7IHJUb3AgPCBWSVNJQkxFX1JPV1M7IHJUb3ArKykge1xuLy8gICAgICAgICAgIGlmICh3aW5HcmlkW2NdW3JUb3BdID09PSAzKSB7XG4vLyAgICAgICAgICAgICBjb25zdCBwaWMgPSBwaWN0dXJlc1tyVG9wXTtcbi8vICAgICAgICAgICAgIGlmICghcGljKSBjb250aW51ZTtcbi8vICAgICAgICAgICAgIGNvbnN0IGltZyA9IHBpYy5xdWVyeVNlbGVjdG9yKFwiaW1nLmdhbWVfX2NvbEltZ1wiKTtcbi8vICAgICAgICAgICAgIGlmIChpbWcpIHRhcmdldHMucHVzaChpbWcpO1xuLy8gICAgICAgICAgIH1cbi8vICAgICAgICAgfVxuLy8gICAgICAgfVxuXG4vLyAgICAgICBpZiAoIXRhcmdldHMubGVuZ3RoKSB7XG4vLyAgICAgICAgIC8vIFx1MDQ0Rlx1MDQzQVx1MDQ0OVx1MDQzRSBcdTAwQUJcdTA0MzRcdTA0MzJcdTA0NTZcdTA0MzlcdTA0M0VcdTA0M0FcdTAwQkIgXHUwNDNEXHUwNDM1XHUwNDNDXHUwNDMwXHUwNDU0IFx1MjAxNCBcdTA0M0RcdTA0NTZcdTA0NDdcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDMyXHUwNDM4XHUwNDMxXHUwNDQzXHUwNDQ1XHUwNDMwXHUwNDQyXHUwNDM4XG4vLyAgICAgICAgIHJlc29sdmUoKTtcbi8vICAgICAgICAgcmV0dXJuO1xuLy8gICAgICAgfVxuXG4vLyAgICAgICBsZXQgZmluaXNoZWQgPSAwO1xuLy8gICAgICAgY29uc3QgdG90YWwgPSB0YXJnZXRzLmxlbmd0aDtcblxuLy8gICAgICAgdGFyZ2V0cy5mb3JFYWNoKChpbWcpID0+IHtcbi8vICAgICAgICAgLy8gXHUwNDMyXHUwNDMwXHUwNDM2XHUwNDNCXHUwNDM4XHUwNDMyXHUwNDNFOiBcdTA0MzdcdTA0M0RcdTA0NEZcdTA0NDJcdTA0MzggXHUwNDNDXHUwNDNFXHUwNDM2XHUwNDNCXHUwNDM4XHUwNDMyXHUwNDM4XHUwNDM5IHJhaW4tXHUwNDNBXHUwNDNCXHUwNDMwXHUwNDQxLCBcdTA0NDlcdTA0M0VcdTA0MzEgXHUwNDNEXHUwNDM1IFx1MDQzMVx1MDQ0M1x1MDQzQlx1MDQzRSBcdTA0M0RcdTA0MzBcdTA0M0FcdTA0M0JcdTA0MzBcdTA0MzRcdTA0M0FcdTA0MzggXHUwNDMwXHUwNDNEXHUwNDU2XHUwNDNDXHUwNDMwXHUwNDQ2XHUwNDU2XHUwNDM5XG4vLyAgICAgICAgIGltZy5jbGFzc0xpc3QucmVtb3ZlKFwicmFpbi1pblwiKTtcblxuLy8gICAgICAgICAvLyBcdTA0MzJcdTA0MzhcdTA0M0ZcdTA0MzBcdTA0MzRcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzhcdTA0MzkgXHUwMEFCXHUwNDQ1XHUwNDNFXHUwNDNGXHUwMEJCIDFcdTIwMTMzcHhcbi8vICAgICAgICAgY29uc3QgaG9wID0gTWF0aC5mbG9vcigxICsgTWF0aC5yYW5kb20oKSAqIDMpO1xuLy8gICAgICAgICBpbWcuc3R5bGUuc2V0UHJvcGVydHkoXCItLWhvcFwiLCBob3AgKyBcInB4XCIpO1xuXG4vLyAgICAgICAgIC8vIFx1MDQzQVx1MDQzRVx1MDQzQlx1MDQzOCBcdTA0MzdcdTA0MzBcdTA0M0FcdTA0NTZcdTA0M0RcdTA0NDdcdTA0MzhcdTA0NDJcdTA0NENcdTA0NDFcdTA0NEYgXHUwMEFCZXhwbG9kZVx1MDBCQiBcdTIwMTQgXHUwNDM3XHUwNDMwXHUwNDNDXHUwNDU2XHUwNDNEXHUwNDM4XHUwNDNDXHUwNDNFIFx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0M0ZcdTA0NDBcdTA0MzBcdTA0MzlcdTA0NDIgXHUwNDMyXHUwNDM4XHUwNDMxXHUwNDQzXHUwNDQ1XHUwNDQzIFx1MDQ1NiBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzNcdTA0NDBcdTA0MzBcdTA0NTRcdTA0M0NcdTA0M0UgYm9vbUFwcGVhclxuLy8gICAgICAgICBpbWcuYWRkRXZlbnRMaXN0ZW5lcihcbi8vICAgICAgICAgICBcImFuaW1hdGlvbmVuZFwiLFxuLy8gICAgICAgICAgIGZ1bmN0aW9uIG9uRXhwbG9kZUVuZChlKSB7XG4vLyAgICAgICAgICAgICBpZiAoZS5hbmltYXRpb25OYW1lICE9PSBcImV4cGxvZGVcIikgcmV0dXJuO1xuXG4vLyAgICAgICAgICAgICAvLyBcdTA0M0ZcdTA0NTZcdTA0MzRcdTA0M0NcdTA0NTZcdTA0M0RcdTA0MzAgXHUwNDNBXHUwNDMwXHUwNDQwXHUwNDQyXHUwNDM4XHUwNDNEXHUwNDNBXHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0M0ZcdTA0NDBcdTA0MzBcdTA0MzlcdTA0NDIgXHUwNDMyXHUwNDM4XHUwNDMxXHUwNDQzXHUwNDQ1XHUwNDQzXG4vLyAgICAgICAgICAgICBjb25zdCBib29tU3JjMXggPSBcIi4vaW1nL21haW5Db250YWluZXIvZ2FtZUltZ193aW5fMXgud2VicFwiO1xuLy8gICAgICAgICAgICAgY29uc3QgYm9vbVNyYzJ4ID0gXCIuL2ltZy9tYWluQ29udGFpbmVyL2dhbWVJbWdfd2luXzJ4LndlYnBcIjtcblxuLy8gICAgICAgICAgICAgLy8gXHUwNDQzIFx1MDQzRFx1MDQzMFx1MDQ0MSBzdHJ1Y3R1cmUgPHBpY3R1cmU+PHNvdXJjZS8+PGltZy8+PC9waWN0dXJlPlxuLy8gICAgICAgICAgICAgY29uc3QgcGljdHVyZSA9IGltZy5wYXJlbnRFbGVtZW50O1xuLy8gICAgICAgICAgICAgY29uc3Qgc291cmNlID0gcGljdHVyZS5xdWVyeVNlbGVjdG9yKFwic291cmNlXCIpO1xuXG4vLyAgICAgICAgICAgICBpZiAoc291cmNlKSBzb3VyY2Uuc3Jjc2V0ID0gYCR7Ym9vbVNyYzF4fSAxeCwgJHtib29tU3JjMnh9IDJ4YDtcbi8vICAgICAgICAgICAgIGltZy5zcmMgPSBib29tU3JjMXg7XG5cbi8vICAgICAgICAgICAgIC8vIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzQ1x1MDQzRSBcdTA0M0FcdTA0M0JcdTA0MzBcdTA0NDFcdTA0MzggXHUwNDMyXHUwNDM4XHUwNDMxXHUwNDQzXHUwNDQ1XHUwNDQzIFx1MDQ1NiBcdTA0MzRcdTA0MzBcdTA0M0NcdTA0M0UgXHUwMEFCXHUwNDNGXHUwNDNFXHUwNDRGXHUwNDMyXHUwNDQzXHUwMEJCIFx1MDQ0MVx1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzOVx1MDQ0Mlx1MDQ0M1xuLy8gICAgICAgICAgICAgaW1nLmNsYXNzTGlzdC5yZW1vdmUoXCJleHBsb2RlXCIpO1xuLy8gICAgICAgICAgICAgaW1nLmNsYXNzTGlzdC5hZGQoXCJib29tXCIpO1xuXG4vLyAgICAgICAgICAgICAvLyBcdTA0M0FcdTA0M0VcdTA0M0JcdTA0MzggXHUwMEFCYm9vbUFwcGVhclx1MDBCQiBcdTA0MzdcdTA0MzBcdTA0M0FcdTA0NTZcdTA0M0RcdTA0NDdcdTA0MzhcdTA0NDJcdTA0NENcdTA0NDFcdTA0NEYgXHUyMDE0IFx1MDQ0MFx1MDQzMFx1MDQ0NVx1MDQ0M1x1MDQ1NFx1MDQzQ1x1MDQzRSBcdTA0MzdcdTA0MzBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDhcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NEZcbi8vICAgICAgICAgICAgIGltZy5hZGRFdmVudExpc3RlbmVyKFwiYW5pbWF0aW9uZW5kXCIsIGZ1bmN0aW9uIG9uQm9vbUVuZChldikge1xuLy8gICAgICAgICAgICAgICBpZiAoZXYuYW5pbWF0aW9uTmFtZSAhPT0gXCJib29tQXBwZWFyXCIpIHJldHVybjtcbi8vICAgICAgICAgICAgICAgaW1nLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJhbmltYXRpb25lbmRcIiwgb25Cb29tRW5kKTtcblxuLy8gICAgICAgICAgICAgICBmaW5pc2hlZCsrO1xuLy8gICAgICAgICAgICAgICBpZiAoZmluaXNoZWQgPT09IHRvdGFsKSByZXNvbHZlKCk7XG4vLyAgICAgICAgICAgICB9KTtcbi8vICAgICAgICAgICB9LFxuLy8gICAgICAgICAgIHsgb25jZTogdHJ1ZSB9XG4vLyAgICAgICAgICk7XG5cbi8vICAgICAgICAgLy8gXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDQyXHUwNDQzXHUwNDU0XHUwNDNDXHUwNDNFIFx1MDBBQmV4cGxvZGVcdTAwQkJcbi8vICAgICAgICAgaW1nLmNsYXNzTGlzdC5hZGQoXCJleHBsb2RlXCIpO1xuLy8gICAgICAgfSk7XG4vLyAgICAgfSk7XG4vLyAgIH1cblxuLy8gICAvLyAzKSBcdTA0MUVcdTA0NDFcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDQxXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwXHUwNDQwXHUwNDU2XHUwNDM5OiBcdTA0MUVcdTA0MTRcdTA0MURcdTA0MTAgXHUwNDQ1XHUwNDMyXHUwNDM4XHUwNDNCXHUwNDRGIGRyb3AgKyBcdTA0MUVcdTA0MTRcdTA0MURcdTA0MTAgXHUwNDQ1XHUwNDMyXHUwNDM4XHUwNDNCXHUwNDRGIHJhaW4taW5cbi8vICAgZnVuY3Rpb24gc3Bpbk9uY2VUb1dpbih3aW5HcmlkKSB7XG4vLyAgICAgaWYgKGJ0bi5jbGFzc0xpc3QuY29udGFpbnMoXCJpcy1sb2NrZWRcIikgfHwgYnRuLmRpc2FibGVkKSByZXR1cm47XG5cbi8vICAgICBidG4uZGlzYWJsZWQgPSB0cnVlO1xuLy8gICAgIGRyb3BJbml0aWFsR3JpZCgpO1xuXG4vLyAgICAgLy8gXHUwNDE3XHUwNDMwXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDU0XHUwNDNDXHUwNDNFIFx1MDQxNFx1MDQxRVx1MDQyOSBcdTA0NDBcdTA0NTZcdTA0MzJcdTA0M0RcdTA0M0UgXHUwNDMyIFx1MDQ0Mlx1MDQzRVx1MDQzOSBcdTA0M0NcdTA0M0VcdTA0M0NcdTA0MzVcdTA0M0RcdTA0NDIsIFx1MDQzQVx1MDQzRVx1MDQzQlx1MDQzOCBcdTA0MUZcdTA0MUVcdTA0MjdcdTA0MURcdTA0MjNcdTA0MjJcdTA0MkMgXHUwNDNGXHUwNDMwXHUwNDM0XHUwNDMwXHUwNDQyXHUwNDM4IFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRFx1MDQ0Q1x1MDQzRS1cdTA0M0ZcdTA0NDBcdTA0MzBcdTA0MzJcdTA0NTYgKFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzRFx1MDQ1Nlx1MDQzOSBcdTA0M0FcdTA0NDBcdTA0M0VcdTA0M0EgXHUwNDM0XHUwNDU2XHUwNDMwXHUwNDMzXHUwNDNFXHUwNDNEXHUwNDMwXHUwNDNCXHUwNDU2KTpcbi8vICAgICAvLyBcdTA0NDZcdTA0MzUgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM1XHUwNDQyXHUwNDRDXHUwNDQxXHUwNDRGIFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNyBHQVBfTVMgKiBtYXhEaWFnIFx1MDQzMlx1MDQ1Nlx1MDQzNCBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDBcdTA0NDJcdTA0NDMgZHJvcFxuLy8gICAgIHNldFRpbWVvdXQoKCkgPT4gc3RhcnRSYWluT25jZSh3aW5HcmlkKSwgR0FQX01TICogbWF4RGlhZyk7XG4vLyAgIH1cblxuLy8gICBidG4uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHNwaW5PbmNlVG9XaW4oV0lOX0dSSUQpKTtcblxuLy8gICAvLyA0KSBcdTA0MkZcdTA0M0FcdTA0NDlcdTA0M0UgXHUwNDMyXHUwNDM2XHUwNDM1IFx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQ0Mlx1MDQzOFx1MDQzQlx1MDQzOCBcdTIwMTQgXHUwNDNFXHUwNDM0XHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQzIFx1MDQ0MVx1MDQzOFx1MDQzM1x1MDQzRFx1MDQzMFx1MDQzQlx1MDQ1Nlx1MDQzN1x1MDQ0M1x1MDQ1NFx1MDQzQ1x1MDQzRSAoXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzN1x1MDQzMFx1MDQzQlx1MDQzNVx1MDQzNlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ1NiBcdTA0MzJcdTA0NTZcdTA0MzQgcG9wdXAuanMpXG4vLyAgIGlmIChsb2NhbFN0b3JhZ2UuZ2V0SXRlbShcImdhbWUtc3B1blwiKSA9PT0gXCJ0cnVlXCIpIHtcbi8vICAgICBidG4/LnNldEF0dHJpYnV0ZShcImFyaWEtZGlzYWJsZWRcIiwgXCJ0cnVlXCIpO1xuLy8gICAgIGJ0bj8uc2V0QXR0cmlidXRlKFwiZGlzYWJsZWRcIiwgXCJcIik7XG4vLyAgICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+XG4vLyAgICAgICBkb2N1bWVudC5kaXNwYXRjaEV2ZW50KG5ldyBDdXN0b21FdmVudChcInNsb3Q6Ymlnd2luXCIpKVxuLy8gICAgICk7XG4vLyAgIH1cbi8vIH1cblxuLyoqXG4gKiBcdTA0MUZcdTA0NDNcdTA0MzFcdTA0M0JcdTA0NTZcdTA0NDdcdTA0M0RcdTA0MzhcdTA0MzkgQVBJIFx1MDQzM1x1MDQ0MFx1MDQzOC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGluaXRHYW1lKCkge1xuICBjb25zdCBidG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLm1haW5Db250ZW50X19idG5cIik7XG4gIGNvbnN0IGdhbWUgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLmdhbWVcIik7XG4gIGNvbnN0IHBvcHVwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJwb3B1cFwiKTtcblxuICBpZiAoIWJ0biB8fCAhZ2FtZSB8fCAhcG9wdXApIHJldHVybjtcblxuICAvLyA9PT0gXHUwNDFEXHUwNDFFXHUwNDEyXHUwNDE1OiBcdTA0NDBcdTA0M0VcdTA0MzdcdTA0M0NcdTA0NTZcdTA0NDBcdTA0MzggXHUwNDQxXHUwNDU2XHUwNDQyXHUwNDNBXHUwNDM4IFx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzQ1x1MDQzRSBcdTA0MzcgRE9NLCBcdTA0MzAgXHUwNDNEXHUwNDM1IFx1MDQ0NVx1MDQzMFx1MDQ0MFx1MDQzNFx1MDQzQVx1MDQzRVx1MDQzNFx1MDQzOFx1MDQzQ1x1MDQzRSA9PT1cbiAgY29uc3QgZ2V0Q29sdW1ucyA9ICgpID0+IEFycmF5LmZyb20oZ2FtZS5xdWVyeVNlbGVjdG9yQWxsKFwiLmdhbWVfX2NvbFwiKSk7XG4gIGNvbnN0IENPTFVNTlMgPSBnZXRDb2x1bW5zKCkubGVuZ3RoO1xuICBjb25zdCBWSVNJQkxFX1JPV1MgPSBNYXRoLm1heChcbiAgICAuLi5nZXRDb2x1bW5zKCkubWFwKChjb2wpID0+IGNvbC5xdWVyeVNlbGVjdG9yQWxsKFwiLmdhbWVfX2NvbEltZ1wiKS5sZW5ndGgpXG4gICk7XG5cbiAgLy8gXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQ0Mlx1MDQzMFx1MDQzOVx1MDQzQ1x1MDQ1Nlx1MDQzRFx1MDQzM1x1MDQ1Nlx1MDQzMiAoXHUwNDM3XHUwNDMwXHUwNDNCXHUwNDM4XHUwNDQ4XHUwNDM4XHUwNDMyIFx1MDQ0Mlx1MDQzMlx1MDQzRVx1MDQ1NyBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NEYpXG4gIGNvbnN0IEdBUF9NUyA9IDUwO1xuICBjb25zdCBEUk9QX01TID0gMzAwOyAvLyBcdTA0NDBcdTA0MzVcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0MzhcdTA0MzkgZHJvcCBcdTA0NDMgQ1NTIDAuM3M7IDMwMG1zIFx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzRFx1MDQ0Q1x1MDQzRVxuICBjb25zdCBtYXhEaWFnID0gQ09MVU1OUyAtIDEgKyAoVklTSUJMRV9ST1dTIC0gMSk7XG5cbiAgLy8gXHUwNDIxXHUwNDE4XHUwNDFDXHUwNDEyXHUwNDFFXHUwNDFCXHUwNDE4IChcdTA0NEZcdTA0M0EgXHUwNDMxXHUwNDQzXHUwNDNCXHUwNDNFKVxuICBjb25zdCBTWU1CT0xTID0ge1xuICAgIDE6IHtcbiAgICAgIHNyYzogXCIuL2ltZy9tYWluQ29udGFpbmVyL2dhbWVJbWdfMV8xeC53ZWJwXCIsXG4gICAgICBzcmMyeDogXCIuL2ltZy9tYWluQ29udGFpbmVyL2dhbWVJbWdfMV8yeC53ZWJwXCIsXG4gICAgfSxcbiAgICAyOiB7XG4gICAgICBzcmM6IFwiLi9pbWcvbWFpbkNvbnRhaW5lci9nYW1lSW1nXzJfMXgud2VicFwiLFxuICAgICAgc3JjMng6IFwiLi9pbWcvbWFpbkNvbnRhaW5lci9nYW1lSW1nXzJfMngud2VicFwiLFxuICAgIH0sXG4gICAgMzoge1xuICAgICAgc3JjOiBcIi4vaW1nL21haW5Db250YWluZXIvZ2FtZUltZ18zXzF4LndlYnBcIixcbiAgICAgIHNyYzJ4OiBcIi4vaW1nL21haW5Db250YWluZXIvZ2FtZUltZ18zXzJ4LndlYnBcIixcbiAgICB9LFxuICAgIDQ6IHtcbiAgICAgIHNyYzogXCIuL2ltZy9tYWluQ29udGFpbmVyL2dhbWVJbWdfNF8xeC53ZWJwXCIsXG4gICAgICBzcmMyeDogXCIuL2ltZy9tYWluQ29udGFpbmVyL2dhbWVJbWdfNF8yeC53ZWJwXCIsXG4gICAgfSxcbiAgICA1OiB7XG4gICAgICBzcmM6IFwiLi9pbWcvbWFpbkNvbnRhaW5lci9nYW1lSW1nXzVfMXgud2VicFwiLFxuICAgICAgc3JjMng6IFwiLi9pbWcvbWFpbkNvbnRhaW5lci9nYW1lSW1nXzVfMngud2VicFwiLFxuICAgIH0sXG4gICAgNjoge1xuICAgICAgc3JjOiBcIi4vaW1nL21haW5Db250YWluZXIvZ2FtZUltZ182XzF4LndlYnBcIixcbiAgICAgIHNyYzJ4OiBcIi4vaW1nL21haW5Db250YWluZXIvZ2FtZUltZ182XzJ4LndlYnBcIixcbiAgICB9LFxuICAgIDc6IHtcbiAgICAgIHNyYzogXCIuL2ltZy9tYWluQ29udGFpbmVyL2dhbWVJbWdfN18xeC53ZWJwXCIsXG4gICAgICBzcmMyeDogXCIuL2ltZy9tYWluQ29udGFpbmVyL2dhbWVJbWdfN18yeC53ZWJwXCIsXG4gICAgfSxcbiAgICA4OiB7XG4gICAgICBzcmM6IFwiLi9pbWcvbWFpbkNvbnRhaW5lci9nYW1lSW1nXzhfMXgud2VicFwiLFxuICAgICAgc3JjMng6IFwiLi9pbWcvbWFpbkNvbnRhaW5lci9nYW1lSW1nXzhfMngud2VicFwiLFxuICAgIH0sXG4gICAgOToge1xuICAgICAgc3JjOiBcIi4vaW1nL21haW5Db250YWluZXIvZ2FtZUltZ185XzF4LndlYnBcIixcbiAgICAgIHNyYzJ4OiBcIi4vaW1nL21haW5Db250YWluZXIvZ2FtZUltZ185XzJ4LndlYnBcIixcbiAgICB9LFxuICB9O1xuXG4gIC8vID09PSBcdTA0MTJcdTA0MTBcdTA0MTZcdTA0MUJcdTA0MThcdTA0MTJcdTA0MUU6IFx1MDQzMFx1MDQzNFx1MDQzMFx1MDQzRlx1MDQ0Mlx1MDQ0M1x1MDQ1NFx1MDQzQ1x1MDQzRSBXSU5fR1JJRCBcdTA0M0ZcdTA0NTZcdTA0MzQgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDU2IFx1MDQ0MFx1MDQzRVx1MDQzN1x1MDQzQ1x1MDQ1Nlx1MDQ0MFx1MDQzOCA9PT1cbiAgLy8gXHUwNDJGXHUwNDNBXHUwNDQ5XHUwNDNFIFx1MDQ0Mlx1MDQzMlx1MDQ1Nlx1MDQzOSBcdTA0MzFcdTA0MzVcdTA0M0EvXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQ0XHUwNDU2XHUwNDMzIFx1MDQ0M1x1MDQzNlx1MDQzNSBcdTA0MzJcdTA0NTZcdTA0MzRcdTA0MzRcdTA0MzBcdTA0NTQgNyBcdTA0M0FcdTA0M0VcdTA0M0JcdTA0M0VcdTA0M0RcdTA0M0VcdTA0M0EgXHUwMEQ3IFZJU0lCTEVfUk9XUyBcdTIwMTQgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFIFx1MDQzRlx1MDQ1Nlx1MDQzNFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMiBcdTA0MzlcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDU2IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOCBub3JtYWxpemVXaW5HcmlkLlxuICBjb25zdCBXSU5fR1JJRF9SQVcgPSBbXG4gICAgWzksIDUsIDQsIDMsIDMsIDEsIDddLFxuICAgIFsxLCAyLCAyLCAzLCA4LCA0LCA2XSxcbiAgICBbNCwgMywgMywgMywgNSwgMiwgOV0sXG4gICAgWzgsIDMsIDEsIDIsIDQsIDUsIDJdLFxuICAgIFsyLCAyLCA0LCA4LCA2LCA3LCA1XSxcbiAgICBbMSwgNSwgOSwgNywgMSwgOSwgNl0sXG4gICAgLy8gXHUyMTkxIFx1MDQ0MyBcdTA0NDJcdTA0MzVcdTA0MzFcdTA0MzUgXHUwNDQyXHUwNDQzXHUwNDQyIDYgXHUwNDNBXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDNBLiBcdTA0MkZcdTA0M0FcdTA0NDlcdTA0M0UgXHUwNDQzIERPTSBcdTIwMTQgNywgXHUwNDM0XHUwNDNFXHUwNDM0XHUwNDMwXHUwNDM5IFx1MDQ0OVx1MDQzNSBcdTA0M0VcdTA0MzRcdTA0M0RcdTA0NDMgXHUwNDMwXHUwNDMxXHUwNDNFIFx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzOVx1MDQ0MVx1MDQ0RiBub3JtYWxpemVXaW5HcmlkKClcbiAgXTtcblxuICAvLyBcdTA0MTRcdTA0M0VcdTA0M0ZcdTA0M0VcdTA0M0NcdTA0NTZcdTA0MzZcdTA0M0RcdTA0MzAgXHUwNDQ0XHUwNDQzXHUwNDNEXHUwNDNBXHUwNDQ2XHUwNDU2XHUwNDRGLCBcdTA0NDlcdTA0M0VcdTA0MzEgXHUwNDMxXHUwNDM1XHUwNDM3XHUwNDNGXHUwNDM1XHUwNDQ3XHUwNDNEXHUwNDNFIFx1MDQzMlx1MDQzOFx1MDQ0MFx1MDQ1Nlx1MDQzMlx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQzOCBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0NDBcdTA0MzhcdTA0NDZcdTA0NEUgXHUwNDNGXHUwNDU2XHUwNDM0IERPTTpcbiAgZnVuY3Rpb24gbm9ybWFsaXplV2luR3JpZChyYXcsIGNvbHMsIHJvd3MpIHtcbiAgICBjb25zdCBncmlkID0gW107XG4gICAgZm9yIChsZXQgYyA9IDA7IGMgPCBjb2xzOyBjKyspIHtcbiAgICAgIGNvbnN0IGNvbCA9IHJhd1tjXSA/PyByYXdbcmF3Lmxlbmd0aCAtIDFdID8/IFtdO1xuICAgICAgY29uc3Qgbm9ybWFsaXplZENvbCA9IEFycmF5LmZyb20oeyBsZW5ndGg6IHJvd3MgfSwgKF8sIHIpID0+IHtcbiAgICAgICAgLy8gXHUwNDMxXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDNDXHUwNDNFIFx1MDQzNyBcdTA0M0RcdTA0MzBcdTA0NEZcdTA0MzJcdTA0M0RcdTA0MzhcdTA0NDUsIFx1MDQzMFx1MDQzMVx1MDQzRSBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0NDJcdTA0M0VcdTA0NDBcdTA0NEVcdTA0NTRcdTA0M0NcdTA0M0UgXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDU2XHUwNDM5LCBcdTA0MzBcdTA0MzFcdTA0M0UgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDM4XHUwNDNDXHUwNDNFIDFcbiAgICAgICAgcmV0dXJuIGNvbFtyXSA/PyBjb2xbY29sLmxlbmd0aCAtIDFdID8/IDE7XG4gICAgICB9KTtcbiAgICAgIGdyaWQucHVzaChub3JtYWxpemVkQ29sKTtcbiAgICB9XG4gICAgcmV0dXJuIGdyaWQ7XG4gIH1cbiAgY29uc3QgV0lOX0dSSUQgPSBub3JtYWxpemVXaW5HcmlkKFdJTl9HUklEX1JBVywgQ09MVU1OUywgVklTSUJMRV9ST1dTKTtcblxuICAvLyBcdTA0MkZcdTA0M0FcdTA0NDMgXHUwMEFCXHUwNDNDXHUwNDU2XHUwNDQyXHUwNDNBXHUwNDQzXHUwMEJCIFx1MDQzRFx1MDQzMFx1MDQzQVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzMFx1MDQ1NFx1MDQzQ1x1MDQzRSBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcbiAgY29uc3QgT1ZFUkxBWV9PTl9JRCA9IDM7IC8vIFx1MDQzNFx1MDQzNSBXSU5fR1JJRCA9PT0gMyBcdTIwMTQgXHUwNDNBXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDM1XHUwNDNDXHUwNDNFIFx1MDQzN1x1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQ0MyBcdTA0NTZcdTA0M0RcdTA0NDhcdTA0NDMgXHUwNDNBXHUwNDMwXHUwNDQwXHUwNDQyXHUwNDM4XHUwNDNEXHUwNDNBXHUwNDQzXG4gIGNvbnN0IE9WRVJMQVlfU1JDXzFYID0gXCIuL2ltZy9tYWluQ29udGFpbmVyL2dhbWVJbWdfd2luXzF4LndlYnBcIjtcbiAgY29uc3QgT1ZFUkxBWV9TUkNfMlggPSBcIi4vaW1nL21haW5Db250YWluZXIvZ2FtZUltZ193aW5fMngud2VicFwiO1xuXG4gIC8vIFx1MDQyNVx1MDQzNVx1MDQzQlx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzOFxuICBmdW5jdGlvbiBjcmVhdGVJbWdFbChzeW1ib2xJZCkge1xuICAgIGNvbnN0IHsgc3JjLCBzcmMyeCB9ID0gU1lNQk9MU1tzeW1ib2xJZF07XG4gICAgY29uc3QgcGljdHVyZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwaWN0dXJlXCIpO1xuICAgIGNvbnN0IHNvdXJjZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzb3VyY2VcIik7XG4gICAgc291cmNlLnR5cGUgPSBcImltYWdlL3dlYnBcIjtcbiAgICBzb3VyY2Uuc3Jjc2V0ID0gYCR7c3JjfSAxeCwgJHtzcmMyeH0gMnhgO1xuICAgIGNvbnN0IGltZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbWdcIik7XG4gICAgaW1nLmNsYXNzTmFtZSA9IFwiZ2FtZV9fY29sSW1nXCI7XG4gICAgaW1nLnNyYyA9IHNyYztcbiAgICBpbWcuYWx0ID0gXCJcIjtcbiAgICBwaWN0dXJlLmFwcGVuZENoaWxkKHNvdXJjZSk7XG4gICAgcGljdHVyZS5hcHBlbmRDaGlsZChpbWcpO1xuICAgIHJldHVybiB7IHBpY3R1cmUsIGltZyB9O1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlT3ZlcmxheShjb2xFbCkge1xuICAgIGxldCBvdmVybGF5ID0gY29sRWwucXVlcnlTZWxlY3RvcihcIi5nYW1lX19jb2xPdmVybGF5XCIpO1xuICAgIGlmICghb3ZlcmxheSkge1xuICAgICAgb3ZlcmxheSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICBvdmVybGF5LmNsYXNzTmFtZSA9IFwiZ2FtZV9fY29sT3ZlcmxheVwiO1xuICAgICAgY29sRWwuYXBwZW5kQ2hpbGQob3ZlcmxheSk7XG4gICAgfVxuICAgIHJldHVybiBvdmVybGF5O1xuICB9XG5cbiAgLy8gMSkgZHJvcCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDQ3XHUwNDMwXHUwNDQyXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDM4XHUwNDQ1XG4gIGZ1bmN0aW9uIGRyb3BJbml0aWFsR3JpZCgpIHtcbiAgICBnYW1lLmNsYXNzTGlzdC5hZGQoXCJpcy1zcGlubmluZ1wiKTtcbiAgICBnZXRDb2x1bW5zKCkuZm9yRWFjaCgoY29sLCBjSWR4KSA9PiB7XG4gICAgICBjb25zdCBpbWdzID0gQXJyYXkuZnJvbShjb2wucXVlcnlTZWxlY3RvckFsbChcIi5nYW1lX19jb2xJbWdcIikpO1xuICAgICAgY29uc3Qgcm93cyA9IGltZ3MubGVuZ3RoO1xuICAgICAgaW1ncy5mb3JFYWNoKChpbWcsIHJUb3ApID0+IHtcbiAgICAgICAgY29uc3QgZnJvbUJvdHRvbSA9IHJvd3MgLSAxIC0gclRvcDtcbiAgICAgICAgaW1nLnN0eWxlLnNldFByb3BlcnR5KFwiLS1vcmRlclwiLCBjSWR4ICsgZnJvbUJvdHRvbSk7XG4gICAgICAgIGltZy5jbGFzc0xpc3QuYWRkKFwiZHJvcFwiKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgLy8gMikgXHUwMEFCXHUwNDM0XHUwNDNFXHUwNDQ5XHUwMEJCIFx1MjAxNCBcdTA0MzRcdTA0M0VcdTA0MzRcdTA0MzBcdTA0NTRcdTA0M0NcdTA0M0UgXHUwNDQwXHUwNDU2XHUwNDMyXHUwNDNEXHUwNDNFIFZJU0lCTEVfUk9XUyBcdTA0M0FcdTA0MzBcdTA0NDBcdTA0NDJcdTA0MzhcdTA0M0RcdTA0M0VcdTA0M0EgXHUwNDQzIFx1MDQzQVx1MDQzRVx1MDQzNlx1MDQzRFx1MDQ0MyBcdTA0M0FcdTA0M0VcdTA0M0JcdTA0M0VcdTA0M0RcdTA0M0FcdTA0NDMgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1IChcdTA0MzIgXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNCXHUwNDM1XHUwNDU3KVxuICBsZXQgcmFpblN0YXJ0ZWQgPSBmYWxzZTtcbiAgZnVuY3Rpb24gc3RhcnRSYWluT25jZSh3aW5HcmlkKSB7XG4gICAgaWYgKHJhaW5TdGFydGVkKSByZXR1cm47XG4gICAgcmFpblN0YXJ0ZWQgPSB0cnVlO1xuXG4gICAgY29uc3QgY29scyA9IGdldENvbHVtbnMoKTtcbiAgICBsZXQgbGFzdFJhaW5JbWcgPSBudWxsO1xuXG4gICAgY29scy5mb3JFYWNoKChjb2wsIGNJZHgpID0+IHtcbiAgICAgIGNvbnN0IG92ZXJsYXkgPSBlbnN1cmVPdmVybGF5KGNvbCk7XG4gICAgICBvdmVybGF5LmlubmVySFRNTCA9IFwiXCI7XG5cbiAgICAgIGNvbnN0IGZyYWcgPSBkb2N1bWVudC5jcmVhdGVEb2N1bWVudEZyYWdtZW50KCk7XG4gICAgICBmb3IgKGxldCByVG9wID0gMDsgclRvcCA8IFZJU0lCTEVfUk9XUzsgclRvcCsrKSB7XG4gICAgICAgIGNvbnN0IHN5bUlkID0gd2luR3JpZFtjSWR4XVtyVG9wXTtcbiAgICAgICAgY29uc3QgeyBwaWN0dXJlLCBpbWcgfSA9IGNyZWF0ZUltZ0VsKHN5bUlkKTtcblxuICAgICAgICBjb25zdCBmcm9tQm90dG9tID0gVklTSUJMRV9ST1dTIC0gMSAtIHJUb3A7XG4gICAgICAgIGNvbnN0IG9yZGVyID0gY0lkeCArIGZyb21Cb3R0b207XG5cbiAgICAgICAgaW1nLnN0eWxlLnNldFByb3BlcnR5KFwiLS1vcmRlclwiLCBvcmRlcik7XG4gICAgICAgIGltZy5jbGFzc0xpc3QuYWRkKFwicmFpbi1pblwiKTtcbiAgICAgICAgaW1nLnN0eWxlLm9wYWNpdHkgPSBcIjBcIjtcblxuICAgICAgICBpZiAob3JkZXIgPT09IG1heERpYWcpIGxhc3RSYWluSW1nID0gaW1nO1xuXG4gICAgICAgIGZyYWcuYXBwZW5kQ2hpbGQocGljdHVyZSk7XG4gICAgICB9XG4gICAgICBvdmVybGF5LmFwcGVuZENoaWxkKGZyYWcpO1xuICAgIH0pO1xuXG4gICAgaWYgKGxhc3RSYWluSW1nKSB7XG4gICAgICBsYXN0UmFpbkltZy5hZGRFdmVudExpc3RlbmVyKFxuICAgICAgICBcImFuaW1hdGlvbmVuZFwiLFxuICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgLy8gPT09IFx1MDQxRFx1MDQxRVx1MDQxMlx1MDQxNTogXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFIFx1MDQzRFx1MDQzMFx1MDQzQVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzMFx1MDQ1NFx1MDQzQ1x1MDQzRSBcdTAwQUJcdTA0NDFcdTA0NDJcdTA0NTZcdTA0M0FcdTA0MzVcdTA0NDBcdTA0MzhcdTAwQkIgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1IFx1MDQzRlx1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQ1Nlx1MDQzMVx1MDQzRFx1MDQzOFx1MDQ0NSBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0NDJcdTA0NTZcdTA0MzIgPT09XG4gICAgICAgICAgYXBwbHlPdmVybGF5U3RpY2tlcnMod2luR3JpZCkudGhlbigoKSA9PiB7XG4gICAgICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShcImdhbWUtc3B1blwiLCBcInRydWVcIik7XG4gICAgICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAgICAgZG9jdW1lbnQuZGlzcGF0Y2hFdmVudChuZXcgQ3VzdG9tRXZlbnQoXCJzbG90OmJpZ3dpblwiKSk7XG4gICAgICAgICAgICB9LCAyMDAwKTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSxcbiAgICAgICAgeyBvbmNlOiB0cnVlIH1cbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgLy8gMykgXHUwNDE3XHUwNDMwXHUwNDNDXHUwNDU2XHUwNDQxXHUwNDQyXHUwNDRDIHRyaWdnZXJFeHBsb3Npb25zIFx1MjAxNCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzAgXHUwNDNEXHUwNDMwXHUwNDNBXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDNBXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVxuXG4gIGZ1bmN0aW9uIGFwcGx5T3ZlcmxheVN0aWNrZXJzKHdpbkdyaWQpIHtcbiAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHtcbiAgICAgIGNvbnN0IG92ZXJsYXlzID0gZ2V0Q29sdW1ucygpLm1hcCgoY29sKSA9PlxuICAgICAgICBjb2wucXVlcnlTZWxlY3RvcihcIi5nYW1lX19jb2xPdmVybGF5XCIpXG4gICAgICApO1xuICAgICAgY29uc3QgdGFyZ2V0cyA9IFtdO1xuXG4gICAgICAvLyBcdTA0M0ZcdTA0M0VcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0RcdTA0MzAgXHUwNDQ4XHUwNDM4XHUwNDQwXHUwNDM4XHUwNDNEXHUwNDMwIFx1MDQzMlx1MDQ0Q1x1MDQ0RVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Mlx1MDQzMCBcdTA0MzcgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDNDXHUwNDNGXHUwNDNFXHUwNDNDIFx1MDQzRlx1MDQ1Nlx1MDQzNCBcdTA0M0RcdTA0MzBcdTA0NDggXHUwNDM0XHUwNDU2XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDNEXG4gICAgICBjb25zdCB2dyA9IE1hdGgubWF4KDM2MCwgTWF0aC5taW4od2luZG93LmlubmVyV2lkdGgsIDE5MjApKTsgLy8gWzM2MC4uMTkyMF1cblxuICAgICAgLy8gU0NBTEU6IDEuNiBAMTkyMCBcdTIxOTIgMS40NSBAMTEwMCAoXHUwNDU2IFx1MDQzRFx1MDQzOFx1MDQzNlx1MDQ0N1x1MDQzNSlcbiAgICAgIGxldCBTQ0FMRTtcbiAgICAgIGlmICh2dyA8PSAxMTAwKSB7XG4gICAgICAgIFNDQUxFID0gMS40NTtcbiAgICAgIH0gZWxzZSBpZiAodncgPj0gMTkyMCkge1xuICAgICAgICBTQ0FMRSA9IDEuNjtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IHQgPSAodncgLSAxMTAwKSAvICgxOTIwIC0gMTEwMCk7IC8vIDAuLjFcbiAgICAgICAgU0NBTEUgPSAxLjQ1ICsgdCAqICgxLjYgLSAxLjQ1KSAtIDAuMDE7IC8vIFx1MDQzQlx1MDQ1Nlx1MDQzRFx1MDQ1Nlx1MDQzOVx1MDQzRFx1MDQzMCBcdTA0NTZcdTA0M0RcdTA0NDJcdTA0MzVcdTA0NDBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NEZcdTA0NDZcdTA0NTZcdTA0NEZcbiAgICAgIH1cblxuICAgICAgLy8gdG9wU2hpZnQ6IDMgXHUwNDRGXHUwNDNBXHUwNDQ5XHUwNDNFIHZ3ID4gNTc2LCBcdTA0NTZcdTA0M0RcdTA0MzBcdTA0M0FcdTA0NDhcdTA0MzUgMVxuICAgICAgY29uc3QgdG9wU2hpZnQgPSB2dyA+IDU3NiA/IDMgOiAxO1xuXG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IENPTFVNTlM7IGMrKykge1xuICAgICAgICBjb25zdCBvdmVybGF5ID0gb3ZlcmxheXNbY107XG4gICAgICAgIGlmICghb3ZlcmxheSkgY29udGludWU7XG5cbiAgICAgICAgY29uc3QgcGljdHVyZXMgPSBBcnJheS5mcm9tKFxuICAgICAgICAgIG92ZXJsYXkucXVlcnlTZWxlY3RvckFsbChcIjpzY29wZSA+IHBpY3R1cmVcIilcbiAgICAgICAgKTsgLy8gXHUwNDM0XHUwNDNFXHUwNDQ5XHUwNDNFXHUwNDMyXHUwNDU2IHBpY3R1cmUgKHRvcC0+Ym90dG9tKVxuXG4gICAgICAgIGZvciAobGV0IHJUb3AgPSAwOyByVG9wIDwgVklTSUJMRV9ST1dTOyByVG9wKyspIHtcbiAgICAgICAgICBpZiAod2luR3JpZFtjXVtyVG9wXSAhPT0gT1ZFUkxBWV9PTl9JRCkgY29udGludWU7XG5cbiAgICAgICAgICBjb25zdCBiYXNlUGljID0gcGljdHVyZXNbclRvcF07XG4gICAgICAgICAgaWYgKCFiYXNlUGljKSBjb250aW51ZTtcblxuICAgICAgICAgIC8vIFx1MDQzMVx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzMlx1MDQzMCBcdTA0MzNcdTA0MzVcdTA0M0VcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0NTZcdTA0NEYgXHUwNDQ2XHUwNDU2XHUwNDNCXHUwNDRDXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzMFxuICAgICAgICAgIGNvbnN0IGJhc2VUb3AgPSBiYXNlUGljLm9mZnNldFRvcDtcbiAgICAgICAgICBjb25zdCBiYXNlTGVmdCA9IGJhc2VQaWMub2Zmc2V0TGVmdDtcbiAgICAgICAgICBjb25zdCBiYXNlVyA9IGJhc2VQaWMuY2xpZW50V2lkdGg7XG4gICAgICAgICAgY29uc3QgYmFzZUggPSBiYXNlUGljLmNsaWVudEhlaWdodDtcblxuICAgICAgICAgIC8vIFx1MDQzN1x1MDQzMVx1MDQ1Nlx1MDQzQlx1MDQ0Q1x1MDQ0OFx1MDQzNVx1MDQzRFx1MDQ1NiBcdTA0NDBcdTA0M0VcdTA0MzdcdTA0M0NcdTA0NTZcdTA0NDBcdTA0MzggXHUwNDQwXHUwNDMwXHUwNDNDXHUwNDNBXHUwNDM4XG4gICAgICAgICAgY29uc3QgbmV3VyA9IGJhc2VXICogU0NBTEU7XG4gICAgICAgICAgY29uc3QgbmV3SCA9IGJhc2VIICogU0NBTEU7XG5cbiAgICAgICAgICAvLyBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzUgXHUwNDQwXHUwNDNFXHUwNDM3XHUwNDQ4XHUwNDM4XHUwNDQwXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDRGICsgXHUwNDNCXHUwNDU2XHUwNDMyXHUwNDM4XHUwNDM5IFx1MDQzRFx1MDQ0M1x1MDQzNFx1MDQzNiArIHRvcFNoaWZ0XG4gICAgICAgICAgY29uc3QgbGVmdCA9IGJhc2VMZWZ0IC0gKG5ld1cgLSBiYXNlVykgLyAyO1xuICAgICAgICAgIGNvbnN0IHRvcCA9IGJhc2VUb3AgLSAobmV3SCAtIGJhc2VIKSAvIDIgLSB0b3BTaGlmdDtcblxuICAgICAgICAgIC8vIFx1MDQzMVx1MDQ0M1x1MDQzNFx1MDQ0M1x1MDQ1NFx1MDQzQ1x1MDQzRSA8cGljdHVyZT4gXHUwNDQwXHUwNDMwXHUwNDNDXHUwNDNBXHUwNDM4XG4gICAgICAgICAgY29uc3Qgc3RpY2tlclBpYyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwaWN0dXJlXCIpO1xuICAgICAgICAgIHN0aWNrZXJQaWMuc3R5bGUucG9zaXRpb24gPSBcImFic29sdXRlXCI7XG4gICAgICAgICAgc3RpY2tlclBpYy5zdHlsZS5sZWZ0ID0gYCR7bGVmdH1weGA7XG4gICAgICAgICAgc3RpY2tlclBpYy5zdHlsZS50b3AgPSBgJHt0b3B9cHhgO1xuICAgICAgICAgIHN0aWNrZXJQaWMuc3R5bGUud2lkdGggPSBgJHtuZXdXfXB4YDtcbiAgICAgICAgICBzdGlja2VyUGljLnN0eWxlLmhlaWdodCA9IGAke25ld0h9cHhgO1xuICAgICAgICAgIHN0aWNrZXJQaWMuc3R5bGUucG9pbnRlckV2ZW50cyA9IFwibm9uZVwiO1xuICAgICAgICAgIHN0aWNrZXJQaWMuc3R5bGUuekluZGV4ID0gXCIzXCI7XG4gICAgICAgICAgc3RpY2tlclBpYy5zdHlsZS5kaXNwbGF5ID0gXCJibG9ja1wiO1xuXG4gICAgICAgICAgY29uc3Qgc3RpY2tlclNvdXJjZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzb3VyY2VcIik7XG4gICAgICAgICAgc3RpY2tlclNvdXJjZS50eXBlID0gXCJpbWFnZS93ZWJwXCI7XG4gICAgICAgICAgc3RpY2tlclNvdXJjZS5zcmNzZXQgPSBgJHtPVkVSTEFZX1NSQ18xWH0gMXgsICR7T1ZFUkxBWV9TUkNfMlh9IDJ4YDtcblxuICAgICAgICAgIGNvbnN0IHN0aWNrZXJJbWcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaW1nXCIpO1xuICAgICAgICAgIHN0aWNrZXJJbWcuY2xhc3NOYW1lID0gXCJvdmVybGF5LXN0aWNrZXJcIjtcbiAgICAgICAgICBzdGlja2VySW1nLnNyYyA9IE9WRVJMQVlfU1JDXzFYO1xuICAgICAgICAgIHN0aWNrZXJJbWcuYWx0ID0gXCJcIjtcbiAgICAgICAgICBzdGlja2VySW1nLnN0eWxlLnBvc2l0aW9uID0gXCJhYnNvbHV0ZVwiO1xuICAgICAgICAgIHN0aWNrZXJJbWcuc3R5bGUuaW5zZXQgPSBcIjBcIjtcbiAgICAgICAgICBzdGlja2VySW1nLnN0eWxlLndpZHRoID0gXCIxMDAlXCI7XG4gICAgICAgICAgc3RpY2tlckltZy5zdHlsZS5oZWlnaHQgPSBcIjEwMCVcIjtcbiAgICAgICAgICBzdGlja2VySW1nLnN0eWxlLm9iamVjdEZpdCA9IFwiY29udGFpblwiO1xuICAgICAgICAgIHN0aWNrZXJJbWcuc3R5bGUucG9pbnRlckV2ZW50cyA9IFwibm9uZVwiO1xuICAgICAgICAgIC8vIFx1MDQzRlx1MDQ0MFx1MDQzRSBcdTA0MzJcdTA0NDFcdTA0NEZcdTA0M0EgXHUwNDMyXHUwNDM4XHUwNDNGXHUwNDMwXHUwNDM0XHUwNDNFXHUwNDNBIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzQVx1MDQ0MFx1MDQzOFx1MDQ1NFx1MDQzQ1x1MDQzRSBcdTA0M0JcdTA0M0VcdTA0MzNcdTA0NTZcdTA0NDdcdTA0M0RcdTA0NTYgXHUwNDQwXHUwNDNFXHUwNDM3XHUwNDNDXHUwNDU2XHUwNDQwXHUwNDM4XG4gICAgICAgICAgc3RpY2tlckltZy5zdHlsZS5zZXRQcm9wZXJ0eShcImlubGluZS1zaXplXCIsIFwiMTAwJVwiKTtcbiAgICAgICAgICBzdGlja2VySW1nLnN0eWxlLnNldFByb3BlcnR5KFwiYmxvY2stc2l6ZVwiLCBcIjEwMCVcIik7XG5cbiAgICAgICAgICBzdGlja2VyUGljLmFwcGVuZENoaWxkKHN0aWNrZXJTb3VyY2UpO1xuICAgICAgICAgIHN0aWNrZXJQaWMuYXBwZW5kQ2hpbGQoc3RpY2tlckltZyk7XG4gICAgICAgICAgb3ZlcmxheS5hcHBlbmRDaGlsZChzdGlja2VyUGljKTtcblxuICAgICAgICAgIHRhcmdldHMucHVzaChzdGlja2VySW1nKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoIXRhcmdldHMubGVuZ3RoKSByZXR1cm4gcmVzb2x2ZSgpO1xuICAgICAgc2V0VGltZW91dChyZXNvbHZlLCAyMjApOyAvLyBcdTA0MzRcdTA0MzBcdTA0NDJcdTA0MzggZmFkZS1pbiBcdTA0MzJcdTA0NTZcdTA0MzRcdTA0M0ZcdTA0NDBcdTA0MzBcdTA0NDZcdTA0NEVcdTA0MzJcdTA0MzBcdTA0NDJcdTA0MzhcbiAgICB9KTtcbiAgfVxuXG4gIC8vIDQpIFx1MDQxRVx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0NDFcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzBcdTA0NDBcdTA0NTZcdTA0Mzk6IFx1MDQzRVx1MDQzNFx1MDQzOFx1MDQzRCBcdTA0NDFcdTA0M0ZcdTA0NTZcdTA0M0RcbiAgZnVuY3Rpb24gc3Bpbk9uY2VUb1dpbih3aW5HcmlkKSB7XG4gICAgaWYgKGJ0bi5jbGFzc0xpc3QuY29udGFpbnMoXCJpcy1sb2NrZWRcIikgfHwgYnRuLmRpc2FibGVkKSByZXR1cm47XG5cbiAgICBidG4uZGlzYWJsZWQgPSB0cnVlO1xuICAgIGRyb3BJbml0aWFsR3JpZCgpO1xuXG4gICAgc2V0VGltZW91dCgoKSA9PiBzdGFydFJhaW5PbmNlKHdpbkdyaWQpLCBHQVBfTVMgKiBtYXhEaWFnKTtcbiAgfVxuXG4gIGJ0bi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKCkgPT4gc3Bpbk9uY2VUb1dpbihXSU5fR1JJRCkpO1xuXG4gIGlmIChsb2NhbFN0b3JhZ2UuZ2V0SXRlbShcImdhbWUtc3B1blwiKSA9PT0gXCJ0cnVlXCIpIHtcbiAgICBidG4/LnNldEF0dHJpYnV0ZShcImFyaWEtZGlzYWJsZWRcIiwgXCJ0cnVlXCIpO1xuICAgIGJ0bj8uc2V0QXR0cmlidXRlKFwiZGlzYWJsZWRcIiwgXCJcIik7XG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+XG4gICAgICAgIGRvY3VtZW50LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KFwic2xvdDpiaWd3aW5cIikpXG4gICAgKTtcbiAgfVxufVxuIiwgImV4cG9ydCBmdW5jdGlvbiBvcGVuUG9wdXAoKSB7XG4gIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicG9wdXBcIik/LmNsYXNzTGlzdC5hZGQoXCJpcy1vcGVuXCIpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaW5pdFBvcHVwKCkge1xuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwic2xvdDpiaWd3aW5cIiwgb3BlblBvcHVwKTtcbn1cbiIsICJpbXBvcnQgeyBkZXRlY3RMYW5nIH0gZnJvbSBcIi4vbGFuZy5qc1wiO1xuXG5jb25zdCBQQVlNRU5UX1NFVFMgPSB7XG4gIGVuZzogW1xuICAgIHsgc3JjOiBcImltZy9mb290ZXIvaW50ZXJhYy5zdmdcIiwgYWx0OiBcIkludGVyYWNcIiB9LFxuICAgIHsgc3JjOiBcImltZy9mb290ZXIvdmlzYS5zdmdcIiwgYWx0OiBcIlZpc2FcIiB9LFxuICAgIHsgc3JjOiBcImltZy9mb290ZXIvYXBwbGVwYXkuc3ZnXCIsIGFsdDogXCJBcHBsZSBQYXlcIiB9LFxuICAgIHsgc3JjOiBcImltZy9mb290ZXIvZ29vZ2xlcGF5LnN2Z1wiLCBhbHQ6IFwiR29vZ2xlIFBheVwiIH0sXG4gICAgeyBzcmM6IFwiaW1nL2Zvb3Rlci90ZXRoZXJiLnN2Z1wiLCBhbHQ6IFwiVGV0aGVyIEJpdGNvaW5cIiB9LFxuICAgIHsgc3JjOiBcImltZy9mb290ZXIvYWdlLnN2Z1wiLCBhbHQ6IFwiMTgrXCIgfSxcbiAgXSxcbiAgZGV1OiBbXG4gICAgeyBzcmM6IFwiaW1nL2Zvb3Rlci9rbGFybmEuc3ZnXCIsIGFsdDogXCJLbGFybmFcIiB9LFxuICAgIHsgc3JjOiBcImltZy9mb290ZXIvdmlzYS5zdmdcIiwgYWx0OiBcIlZpc2FcIiB9LFxuICAgIHsgc3JjOiBcImltZy9mb290ZXIvYXBwbGVwYXkuc3ZnXCIsIGFsdDogXCJBcHBsZSBQYXlcIiB9LFxuICAgIHsgc3JjOiBcImltZy9mb290ZXIvZ29vZ2xlcGF5LnN2Z1wiLCBhbHQ6IFwiR29vZ2xlIFBheVwiIH0sXG4gICAgeyBzcmM6IFwiaW1nL2Zvb3Rlci91bmlvbi5zdmdcIiwgYWx0OiBcIlVuaW9uXCIgfSxcbiAgICB7IHNyYzogXCJpbWcvZm9vdGVyL3RldGhlcmIuc3ZnXCIsIGFsdDogXCJUZXRoZXIgQml0Y29pblwiIH0sXG4gICAgeyBzcmM6IFwiaW1nL2Zvb3Rlci9uZXRlbGxlci5zdmdcIiwgYWx0OiBcIk5ldGVsbGVyXCIgfSxcbiAgICB7IHNyYzogXCJpbWcvZm9vdGVyL3NjcmlsbC5zdmdcIiwgYWx0OiBcIlNjcmlsbFwiIH0sXG4gICAgeyBzcmM6IFwiaW1nL2Zvb3Rlci9yYXBpZC5zdmdcIiwgYWx0OiBcIlJhcGlkXCIgfSxcbiAgICB7IHNyYzogXCJpbWcvZm9vdGVyL3ZlY3Rvci5zdmdcIiwgYWx0OiBcIlZlY3RvclwiIH0sXG4gICAgeyBzcmM6IFwiaW1nL2Zvb3Rlci9vcGVuYmFua2luZy5zdmdcIiwgYWx0OiBcIk9wZW4gYmFua2luZ1wiIH0sXG4gICAgeyBzcmM6IFwiaW1nL2Zvb3Rlci9hZ2Uuc3ZnXCIsIGFsdDogXCIxOCtcIiB9LFxuICBdLFxuICBnZW5lcmFsOiBbXG4gICAgeyBzcmM6IFwiaW1nL2Zvb3Rlci92aXNhLnN2Z1wiLCBhbHQ6IFwiVmlzYVwiIH0sXG4gICAgeyBzcmM6IFwiaW1nL2Zvb3Rlci9hcHBsZXBheS5zdmdcIiwgYWx0OiBcIkFwcGxlIFBheVwiIH0sXG4gICAgeyBzcmM6IFwiaW1nL2Zvb3Rlci9nb29nbGVwYXkuc3ZnXCIsIGFsdDogXCJHb29nbGUgUGF5XCIgfSxcbiAgICB7IHNyYzogXCJpbWcvZm9vdGVyL3RldGhlcmIuc3ZnXCIsIGFsdDogXCJUZXRoZXIgQml0Y29pblwiIH0sXG4gICAgeyBzcmM6IFwiaW1nL2Zvb3Rlci9hZ2Uuc3ZnXCIsIGFsdDogXCIxOCtcIiB9LFxuICBdLFxufTtcblxuLyoqXG4gKiBcdTA0MUNcdTA0MzBcdTA0M0ZcdTA0MzAgXCJcdTA0M0NcdTA0M0VcdTA0MzJcdTA0MzAgLT4gXHUwNDNBXHUwNDNCXHUwNDRFXHUwNDQ3IFx1MDQzRFx1MDQzMFx1MDQzMVx1MDQzRVx1MDQ0MFx1MDQ0M1wiLlxuICogXHUwNDEyXHUwNDQxXHUwNDM1IFx1MDQzRFx1MDQzNSBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0M0JcdTA0NTZcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzUgXHUwNDQyXHUwNDQzXHUwNDQyIFx1MDQzRlx1MDQ1Nlx1MDQzNFx1MDQzNSBcdTA0NDMgJ2dlbmVyYWwnLlxuICovXG5mdW5jdGlvbiBwaWNrU2V0S2V5KGxhbmcpIHtcbiAgaWYgKGxhbmcgPT09IFwiZW5nXCIpIHJldHVybiBcImVuZ1wiO1xuICBpZiAobGFuZyA9PT0gXCJkZXVcIikgcmV0dXJuIFwiZGV1XCI7XG4gIHJldHVybiBcImdlbmVyYWxcIjtcbn1cblxuLyoqXG4gKiBcdTA0MjBcdTA0MzVcdTA0M0RcdTA0MzRcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0M0UvXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNCXHUwNDRFXHUwNDU0XHUwNDNDXHUwNDNFIFx1MDQzQVx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzOFx1MDQzRFx1MDQzQVx1MDQzOCBcdTA0NDMgXHUwNDQ0XHUwNDQzXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDU2LlxuICogXHUwNDFGXHUwNDQwXHUwNDMwXHUwNDQ2XHUwNDRFXHUwNDU0XHUwNDNDXHUwNDNFIFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzOFx1MDQzRFx1MDQ1NiAuZm9vdGVyX19pdGVtczogXHUwNDMwXHUwNDMxXHUwNDNFIFx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQ0RVx1MDQ1NFx1MDQzQ1x1MDQzRSBcdTA0NTZcdTA0NDFcdTA0M0RcdTA0NDNcdTA0NEVcdTA0NDdcdTA0NTYgPGltZz4sIFx1MDQzMFx1MDQzMVx1MDQzRSBcdTA0NDFcdTA0NDJcdTA0MzJcdTA0M0VcdTA0NDBcdTA0NEVcdTA0NTRcdTA0M0NcdTA0M0UgXHUwNDM3XHUwNDMwXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVuZGVyRm9vdGVyUGF5bWVudHMobGFuZykge1xuICBjb25zdCBzZXRLZXkgPSBwaWNrU2V0S2V5KGxhbmcpO1xuICBjb25zdCBpdGVtcyA9IFBBWU1FTlRfU0VUU1tzZXRLZXldIHx8IFBBWU1FTlRfU0VUUy5nZW5lcmFsO1xuXG4gIGNvbnN0IGNvbnRhaW5lciA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuZm9vdGVyIC5mb290ZXJfX2l0ZW1zXCIpO1xuICBpZiAoIWNvbnRhaW5lcikgcmV0dXJuO1xuXG4gIC8vIFx1MDQyMFx1MDQzRVx1MDQzMVx1MDQzOFx1MDQzQ1x1MDQzRSBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0NDNcdTA0M0FcdTA0NDJcdTA0NDNcdTA0NDBcdTA0NDMgXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDQxXHUwNDNBXHUwNDMwXHUwNDM3XHUwNDQzXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDNFXHUwNDRFOiBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0M0RcdTA0NTZcdTA0NDFcdTA0NDJcdTA0NEUgXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDQzXHUwNDM0XHUwNDQzXHUwNDU0XHUwNDNDXHUwNDNFIFx1MDQ0MVx1MDQzRlx1MDQzOFx1MDQ0MVx1MDQzRVx1MDQzQSAoXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDU2XHUwNDQ4XHUwNDM1IFx1MDQ1NiBcdTA0M0RcdTA0MzBcdTA0MzRcdTA0NTZcdTA0MzlcdTA0M0RcdTA0NTZcdTA0NDhcdTA0MzUpLlxuICBjb250YWluZXIuaW5uZXJIVE1MID0gXCJcIjsgLy8gXHUwNDRGXHUwNDNBXHUwNDQ5XHUwNDNFIFx1MDQ0NVx1MDQzRVx1MDQ0N1x1MDQzNVx1MDQ0OCBcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzRFx1MDQzNFx1MDQzNVx1MDQ0MFx1MDQ0MyBcdTIwMTQgXHUwNDNDXHUwNDNFXHUwNDM2XHUwNDNEXHUwNDMwIFx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQ0RVx1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQzOCBcdTA0M0ZcdTA0M0UgXHUwNDNDXHUwNDU2XHUwNDQxXHUwNDQ2XHUwNDRGXHUwNDQ1XG5cbiAgZm9yIChjb25zdCBwIG9mIGl0ZW1zKSB7XG4gICAgY29uc3Qgd3JhcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgd3JhcC5jbGFzc05hbWUgPSBcImZvb3Rlcl9faXRlbVwiO1xuICAgIGNvbnN0IGltZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbWdcIik7XG4gICAgaW1nLmRlY29kaW5nID0gXCJhc3luY1wiO1xuICAgIGltZy5zcmMgPSBwLnNyYztcbiAgICBpbWcuYWx0ID0gcC5hbHQgfHwgXCJcIjtcbiAgICB3cmFwLmFwcGVuZENoaWxkKGltZyk7XG4gICAgY29udGFpbmVyLmFwcGVuZENoaWxkKHdyYXApO1xuICB9XG59XG5cbi8vIC0tLSBcdTA0MTBcdTA0MzJcdTA0NDJcdTA0M0VcdTA0NTZcdTA0M0RcdTA0NTZcdTA0NDZcdTA0NTZcdTA0MzBcdTA0M0JcdTA0NTZcdTA0MzdcdTA0MzBcdTA0NDZcdTA0NTZcdTA0NEYgLS0tXG4gZXhwb3J0IGZ1bmN0aW9uIGluaXRQYXltZW50c09uY2UoKSB7XG4gIHJlbmRlckZvb3RlclBheW1lbnRzKGRldGVjdExhbmcoKSk7XG59XG5cbiIsICJpbXBvcnQge1xuICBpbml0TGFuZ3VhZ2VNZW51cyxcbiAgZGV0ZWN0TGFuZyxcbiAgc2V0TGFuZyxcbiAga2lsbEFsbEhvdmVycyxcbn0gZnJvbSBcIi4vbGFuZy5qc1wiO1xuaW1wb3J0IHsgaW5pdEdhbWUgfSBmcm9tIFwiLi9nYW1lLmpzXCI7XG5pbXBvcnQgeyBpbml0UG9wdXAgfSBmcm9tIFwiLi9wb3B1cC5qc1wiO1xuaW1wb3J0IHsgcmVuZGVyRm9vdGVyUGF5bWVudHMsIGluaXRQYXltZW50c09uY2UgfSBmcm9tIFwiLi9wYXltZW50LmpzXCI7XG5cbmZ1bmN0aW9uIHdhaXROZXh0RnJhbWUoKSB7XG4gIHJldHVybiBuZXcgUHJvbWlzZSgocikgPT4gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHIoKSkpO1xufVxuXG5hc3luYyBmdW5jdGlvbiB3aGVuQWxsU3R5bGVzTG9hZGVkKCkge1xuICBjb25zdCBsaW5rcyA9IFsuLi5kb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCdsaW5rW3JlbD1cInN0eWxlc2hlZXRcIl0nKV07XG5cbiAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgbGlua3MubWFwKFxuICAgICAgKGxpbmspID0+XG4gICAgICAgIG5ldyBQcm9taXNlKChyZXMpID0+IHtcbiAgICAgICAgICBsaW5rLmFkZEV2ZW50TGlzdGVuZXIoXCJsb2FkXCIsIHJlcywgeyBvbmNlOiB0cnVlIH0pO1xuICAgICAgICAgIGxpbmsuYWRkRXZlbnRMaXN0ZW5lcihcImVycm9yXCIsIHJlcywgeyBvbmNlOiB0cnVlIH0pO1xuICAgICAgICAgIHNldFRpbWVvdXQocmVzLCAwKTtcbiAgICAgICAgfSlcbiAgICApXG4gICk7XG5cbiAgY29uc3Qgc2FtZU9yaWdpblNoZWV0cyA9IFsuLi5kb2N1bWVudC5zdHlsZVNoZWV0c10uZmlsdGVyKChzKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGhyZWYgPSBzLmhyZWYgfHwgXCJcIjtcbiAgICAgIHJldHVybiAoXG4gICAgICAgICFocmVmIHx8IGhyZWYuc3RhcnRzV2l0aChsb2NhdGlvbi5vcmlnaW4pIHx8IGhyZWYuc3RhcnRzV2l0aChcImZpbGU6XCIpXG4gICAgICApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgfSk7XG5cbiAgY29uc3QgcG9sbE9uY2UgPSAoKSA9PiB7XG4gICAgZm9yIChjb25zdCBzaGVldCBvZiBzYW1lT3JpZ2luU2hlZXRzKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBfID0gc2hlZXQuY3NzUnVsZXM7XG4gICAgICB9IGNhdGNoIChlKSB7fVxuICAgIH1cbiAgfTtcblxuICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgIHBvbGxPbmNlKCk7XG4gICAgYXdhaXQgbmV3IFByb21pc2UoKHIpID0+IHJlcXVlc3RBbmltYXRpb25GcmFtZShyKSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gd2FpdEZvckZvbnRzKCkge1xuICByZXR1cm4gXCJmb250c1wiIGluIGRvY3VtZW50ID8gZG9jdW1lbnQuZm9udHMucmVhZHkgOiBQcm9taXNlLnJlc29sdmUoKTtcbn1cblxuZnVuY3Rpb24gd2FpdEltYWdlc0luKGVsKSB7XG4gIGlmICghZWwpIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbiAgY29uc3QgaW1ncyA9IFsuLi5lbC5xdWVyeVNlbGVjdG9yQWxsKFwiaW1nXCIpXTtcbiAgY29uc3QgcHJvbWlzZXMgPSBpbWdzLm1hcCgoaW1nKSA9PlxuICAgIGltZy5jb21wbGV0ZVxuICAgICAgPyBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgOiBuZXcgUHJvbWlzZSgocmVzKSA9PiB7XG4gICAgICAgICAgY29uc3QgY2IgPSAoKSA9PiByZXMoKTtcbiAgICAgICAgICBpbWcuYWRkRXZlbnRMaXN0ZW5lcihcImxvYWRcIiwgY2IsIHsgb25jZTogdHJ1ZSB9KTtcbiAgICAgICAgICBpbWcuYWRkRXZlbnRMaXN0ZW5lcihcImVycm9yXCIsIGNiLCB7IG9uY2U6IHRydWUgfSk7XG4gICAgICAgIH0pXG4gICk7XG4gIHJldHVybiBQcm9taXNlLmFsbChwcm9taXNlcyk7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpIHtcbiAgYXdhaXQgd2hlbkFsbFN0eWxlc0xvYWRlZCgpO1xuICBhd2FpdCB3YWl0Rm9yRm9udHMoKTtcblxuICBpbml0TGFuZ3VhZ2VNZW51cygpO1xuICBzZXRMYW5nKGRldGVjdExhbmcoKSk7XG4gIGluaXRQb3B1cCgpO1xuXG4gIGNvbnN0IGdhbWVSb290ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5nYW1lXCIpO1xuICBhd2FpdCB3YWl0SW1hZ2VzSW4oZ2FtZVJvb3QpO1xuICBhd2FpdCB3YWl0Q3NzQmFja2dyb3VuZHMoW1wiLmdhbWVcIiwgXCIucG9wdXBfX2RpYWxvZ1wiXSk7XG4gIGF3YWl0IHdhaXROZXh0RnJhbWUoKTtcblxuICAvLyBcdUQ4M0RcdURGRTIgXHUwNDQyXHUwNDM4XHUwNDNDXHUwNDQ3XHUwNDMwXHUwNDQxXHUwNDNFXHUwNDMyXHUwNDM4XHUwNDM5IFwiZGV2IGhhY2tcIiAtIFx1MDQzMlx1MDQzOFx1MDQzNFx1MDQzMFx1MDQzQlx1MDQzOFx1MDQ0Mlx1MDQzOCBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzQgXHUwNDMyXHUwNDU2XHUwNDM0XHUwNDM0XHUwNDMwXHUwNDQ3XHUwNDM1XHUwNDRFIFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzRcbiAgLy8gbG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJnYW1lLXNwdW5cIiwgXCJmYWxzZVwiKTtcblxuICAvLyBcdTA0MTNcdTA0NDBcdTA0MzA6IFx1MDQzRlx1MDQ0M1x1MDQzMVx1MDQzQlx1MDQ1Nlx1MDQ0N1x1MDQzRFx1MDQzOFx1MDQzOSBcdTA0NTZcdTA0M0RcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NDRcdTA0MzVcdTA0MzlcdTA0NDEgXHUwNDU2XHUwNDNEXHUwNDU2XHUwNDQ2XHUwNDU2XHUwNDMwXHUwNDNCXHUwNDU2XHUwNDM3XHUwNDMwXHUwNDQ2XHUwNDU2XHUwNDU3LlxuICAvLyBcdTA0MTRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NTYgXHUwNDQwXHUwNDM1XHUwNDMwXHUwNDNCXHUwNDU2XHUwNDM3XHUwNDMwXHUwNDQ2XHUwNDU2XHUwNDU3IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQ0NVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQ1NiBcdTA0MzIgXHUwNDNDXHUwNDNFXHUwNDM0XHUwNDQzXHUwNDNCXHUwNDU2IGBnYW1lLmpzYC5cbiAgLy8gXHUwNDQ0XHUwNDQzXHUwNDNEXHUwNDNBXHUwNDQ2XHUwNDU2XHUwNDRGIFx1MDQ1Nlx1MDQzRFx1MDQ1Nlx1MDQ0Nlx1MDQ1Nlx1MDQzMFx1MDQzQlx1MDQ1Nlx1MDQzN1x1MDQzMFx1MDQ0Nlx1MDQ1Nlx1MDQ1NyBcdTA0MzNcdTA0NDBcdTA0MzggXHUwNDU2IFx1MDQ1N1x1MDQ1NyBcdTA0MzdcdTA0MzBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0FcdTA0NDMsIFx1MDQ1Nlx1MDQzQ1x1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Mlx1MDQ0M1x1MDQ1NFx1MDQ0Mlx1MDQ0Q1x1MDQ0MVx1MDQ0RiBcdTA0MzdcdTA0M0VcdTA0MzJcdTA0M0RcdTA0NTYsIFx1MDQ0OVx1MDQzRSBcdTA0MzIgXHUwNDNEXHUwNDM1XHUwNDU3IFx1MDQ0Mlx1MDQzMFx1MDQzQyBcdTA0MzJcdTA0NDFcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzRcdTA0MzhcdTA0M0RcdTA0NTYgXHUwNDNGXHUwNDNFIFx1MDQzMVx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzMVx1MDQzMFx1MDQzRFx1MDQ0M1xuICBpbml0R2FtZSgpO1xuXG4gIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5jbGFzc0xpc3QucmVtb3ZlKFwiYXBwLXByZXBhcmluZ1wiKTtcbiAga2lsbEFsbEhvdmVycygpO1xufVxuXG5ib290c3RyYXAoKS5jYXRjaChjb25zb2xlLmVycm9yKTtcblxuZnVuY3Rpb24gcGFyc2VDc3NVcmxzKHZhbHVlKSB7XG4gIGNvbnN0IHVybHMgPSBbXTtcbiAgdmFsdWUucmVwbGFjZSgvdXJsXFwoKFteKV0rKVxcKS9nLCAoXywgcmF3KSA9PiB7XG4gICAgY29uc3QgdSA9IHJhdy50cmltKCkucmVwbGFjZSgvXlsnXCJdfFsnXCJdJC9nLCBcIlwiKTtcbiAgICBpZiAodSAmJiB1ICE9PSBcImFib3V0OmJsYW5rXCIpIHVybHMucHVzaCh1KTtcbiAgfSk7XG4gIHJldHVybiB1cmxzO1xufVxuXG5mdW5jdGlvbiB3YWl0Q3NzQmFja2dyb3VuZHMoc2VsZWN0b3JzKSB7XG4gIGNvbnN0IHVybHMgPSBuZXcgU2V0KCk7XG4gIGZvciAoY29uc3Qgc2VsIG9mIHNlbGVjdG9ycykge1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoc2VsKS5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgY29uc3QgYmcgPSBnZXRDb21wdXRlZFN0eWxlKGVsKS5nZXRQcm9wZXJ0eVZhbHVlKFwiYmFja2dyb3VuZC1pbWFnZVwiKTtcbiAgICAgIHBhcnNlQ3NzVXJscyhiZykuZm9yRWFjaCgodSkgPT4gdXJscy5hZGQodSkpO1xuICAgIH0pO1xuICB9XG4gIGlmICh1cmxzLnNpemUgPT09IDApIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbiAgY29uc3QgdGFza3MgPSBbLi4udXJsc10ubWFwKFxuICAgIChzcmMpID0+XG4gICAgICBuZXcgUHJvbWlzZSgocmVzKSA9PiB7XG4gICAgICAgIGNvbnN0IGltZyA9IG5ldyBJbWFnZSgpO1xuICAgICAgICBpbWcub25sb2FkID0gaW1nLm9uZXJyb3IgPSAoKSA9PiByZXMoKTtcbiAgICAgICAgaW1nLnNyYyA9IHNyYztcbiAgICAgIH0pIFxuICApO1xuICByZXR1cm4gUHJvbWlzZS5hbGwodGFza3MpO1xufVxuXG5pZiAoZG9jdW1lbnQucmVhZHlTdGF0ZSA9PT0gXCJsb2FkaW5nXCIpIHtcbiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcIkRPTUNvbnRlbnRMb2FkZWRcIiwgaW5pdFBheW1lbnRzT25jZSwge1xuICAgIG9uY2U6IHRydWUsXG4gIH0pO1xufSBlbHNlIHtcbiAgaW5pdFBheW1lbnRzT25jZSgpO1xufVxuXG4vLyBcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0JcdTA0NEVcdTA0NTRcdTA0M0NcdTA0M0UgXHUwNDNEXHUwNDMwIFx1MDQzQVx1MDQzRVx1MDQzNlx1MDQzRFx1MDQ0MyBcdTA0MzdcdTA0M0NcdTA0NTZcdTA0M0RcdTA0NDMgXHUwNDNDXHUwNDNFXHUwNDMyXHUwNDM4IFx1MDQzNyBsYW5nLmpzXG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcImxhbmdjaGFuZ2VcIiwgKGUpID0+IHtcbiAgY29uc3QgbGFuZyA9IGU/LmRldGFpbD8ubGFuZyB8fCBkZXRlY3RMYW5nKCk7XG4gIHJlbmRlckZvb3RlclBheW1lbnRzKGxhbmcpO1xufSk7XG5cbihmdW5jdGlvbiAoKSB7XG4gIHZhciB1cmwgPSBuZXcgVVJMKHdpbmRvdy5sb2NhdGlvbi5ocmVmKTtcbiAgaWYgKHVybC5zZWFyY2hQYXJhbXMuaGFzKFwicmVkaXJlY3RVcmxcIikpIHtcbiAgICB2YXIgcmVkaXJlY3RVcmwgPSBuZXcgVVJMKHVybC5zZWFyY2hQYXJhbXMuZ2V0KFwicmVkaXJlY3RVcmxcIikpO1xuICAgIGlmIChcbiAgICAgIHJlZGlyZWN0VXJsLmhyZWYubWF0Y2goL1xcLy9nKS5sZW5ndGggPT09IDQgJiZcbiAgICAgIHJlZGlyZWN0VXJsLnNlYXJjaFBhcmFtcy5nZXQoXCJsXCIpXG4gICAgKSB7XG4gICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShcInJlZGlyZWN0VXJsXCIsIHJlZGlyZWN0VXJsLmhyZWYpO1xuICAgIH1cbiAgfVxuICB2YXIgcGFyYW1zID0gW1xuICAgIFwibFwiLFxuICAgIFwidXRtX3NvdXJjZVwiLFxuICAgIFwidXRtX21lZGl1bVwiLFxuICAgIFwidXRtX2NhbXBhaWduXCIsXG4gICAgXCJ1dG1fdGVybVwiLFxuICAgIFwidXRtX2NvbnRlbnRcIixcbiAgICBcInBhcmFtMVwiLFxuICAgIFwicGFyYW0yXCIsXG4gIF07XG4gIHZhciBsaW5rUGFyYW1zID0gW1wiYWZmaWRcIiwgXCJjcGFpZFwiXTtcbiAgcGFyYW1zLmZvckVhY2goZnVuY3Rpb24gKHBhcmFtKSB7XG4gICAgaWYgKHVybC5zZWFyY2hQYXJhbXMuaGFzKHBhcmFtKSlcbiAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKHBhcmFtLCB1cmwuc2VhcmNoUGFyYW1zLmdldChwYXJhbSkpO1xuICB9KTtcbiAgbGlua1BhcmFtcy5mb3JFYWNoKGZ1bmN0aW9uIChsaW5rUGFyYW0pIHtcbiAgICBpZiAodXJsLnNlYXJjaFBhcmFtcy5oYXMobGlua1BhcmFtKSlcbiAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKGxpbmtQYXJhbSwgdXJsLnNlYXJjaFBhcmFtcy5nZXQobGlua1BhcmFtKSk7XG4gIH0pO1xufSkoKTtcbndpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgZnVuY3Rpb24gKGUpIHtcbiAgdmFyIHQsXG4gICAgbyxcbiAgICBjcGFpZCxcbiAgICByID0gZS50YXJnZXQuY2xvc2VzdChcImFcIik7XG4gIHIgJiZcbiAgICBcImh0dHBzOi8vdGRzLmNsYXBzLmNvbVwiID09PSByLmdldEF0dHJpYnV0ZShcImhyZWZcIikgJiZcbiAgICAoZS5wcmV2ZW50RGVmYXVsdCgpLFxuICAgIChvID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0oXCJhZmZpZFwiKSksXG4gICAgKGNwYWlkID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0oXCJjcGFpZFwiKSksXG4gICAgbG9jYWxTdG9yYWdlLmdldEl0ZW0oXCJyZWRpcmVjdFVybFwiKVxuICAgICAgPyAodCA9IG5ldyBVUkwobG9jYWxTdG9yYWdlLmdldEl0ZW0oXCJyZWRpcmVjdFVybFwiKSkpXG4gICAgICA6ICgodCA9IG5ldyBVUkwoci5ocmVmKSksXG4gICAgICAgIG8gJiYgY3BhaWQgJiYgKHQucGF0aG5hbWUgPSBcIi9cIiArIG8gKyBcIi9cIiArIGNwYWlkKSksXG4gICAgKGZ1bmN0aW9uICgpIHtcbiAgICAgIHZhciBuID0gbmV3IFVSTCh3aW5kb3cubG9jYXRpb24uaHJlZik7XG4gICAgICB2YXIgYSA9IFtcbiAgICAgICAgXCJsXCIsXG4gICAgICAgIFwidXRtX3NvdXJjZVwiLFxuICAgICAgICBcInV0bV9tZWRpdW1cIixcbiAgICAgICAgXCJ1dG1fY2FtcGFpZ25cIixcbiAgICAgICAgXCJ1dG1fdGVybVwiLFxuICAgICAgICBcInV0bV9jb250ZW50XCIsXG4gICAgICAgIFwicGFyYW0xXCIsXG4gICAgICAgIFwicGFyYW0yXCIsXG4gICAgICAgIFwiYWZmaWRcIixcbiAgICAgICAgXCJjcGFpZFwiLFxuICAgICAgXTtcbiAgICAgIGEuZm9yRWFjaChmdW5jdGlvbiAoZSkge1xuICAgICAgICBuLnNlYXJjaFBhcmFtcy5oYXMoZSkgJiYgdC5zZWFyY2hQYXJhbXMuc2V0KGUsIGxvY2FsU3RvcmFnZS5nZXRJdGVtKGUpKTtcbiAgICAgIH0pO1xuICAgIH0pKCksXG4gICAgKGRvY3VtZW50LmxvY2F0aW9uLmhyZWYgPSB0KSk7XG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7O0FBQUEsTUFBTSxXQUFXO0FBQ2pCLE1BQU0sWUFBWSxDQUFDLE9BQU8sT0FBTyxPQUFPLE9BQU8sT0FBTyxPQUFPLEtBQUs7QUFDbEUsTUFBTSxtQkFBbUI7QUFBQSxJQUN2QixRQUFRO0FBQUE7QUFBQSxJQUNSLGNBQWM7QUFBQTtBQUFBLElBQ2QsVUFBVTtBQUFBO0FBQUEsSUFDVixPQUFPO0FBQUE7QUFBQSxFQUNUO0FBRUEsTUFBTSxZQUFZO0FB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
