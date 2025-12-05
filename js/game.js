/**
 * Публічний API гри.
 */
// export function initGame() {
// const btn = document.querySelector(".mainContent__btn");
//   const game = document.querySelector(".game");
//   const popup = document.getElementById("popup");

//   if (!btn || !game || !popup) return;

//   // Константи під твою сітку
//   const VISIBLE_ROWS = 5;
//   const COLUMNS = 6;
//   const GAP_MS = 50; // відповідає --gap
//   const DROP_MS = 3000; // відповідає --drop-dur
//   const maxDiag = COLUMNS - 1 + (VISIBLE_ROWS - 1);

//   // СИМВОЛИ (приклад). Підстав свій набір / айді потрібної виграшної комбінації:
//   const SYMBOLS = {
//     1: {
//       src: "./img/mainContainer/gameImg_1_1x.webp",
//       src2x: "./img/mainContainer/gameImg_1_2x.webp",
//     },
//     2: {
//       src: "./img/mainContainer/gameImg_2_1x.webp",
//       src2x: "./img/mainContainer/gameImg_2_2x.webp",
//     },
//     3: {
//       src: "./img/mainContainer/gameImg_3_1x.webp",
//       src2x: "./img/mainContainer/gameImg_3_2x.webp",
//     },
//     4: {
//       src: "./img/mainContainer/gameImg_4_1x.webp",
//       src2x: "./img/mainContainer/gameImg_4_2x.webp",
//     },
//     5: {
//       src: "./img/mainContainer/gameImg_5_1x.webp",
//       src2x: "./img/mainContainer/gameImg_5_2x.webp",
//     },
//     6: {
//       src: "./img/mainContainer/gameImg_6_1x.webp",
//       src2x: "./img/mainContainer/gameImg_6_2x.webp",
//     },
//     7: {
//       src: "./img/mainContainer/gameImg_7_1x.webp",
//       src2x: "./img/mainContainer/gameImg_7_2x.webp",
//     },
//     8: {
//       src: "./img/mainContainer/gameImg_8_1x.webp",
//       src2x: "./img/mainContainer/gameImg_8_2x.webp",
//     },
//     9: {
//       src: "./img/mainContainer/gameImg_9_1x.webp",
//       src2x: "./img/mainContainer/gameImg_9_2x.webp",
//     },
//   };

//   // ВИГРАШНА СІТКА: для кожної колонки 5 символів (top -> bottom), які МАЮТЬ ЗАЛИШИТИСЬ у полі
//   // ПІДСТАВ свої ID тут:
//   const WIN_GRID = [
//     [9, 5, 4, 3, 3, 1, 7],
//     [1, 2, 2, 3, 8, 4, 6],
//     [4, 3, 3, 3, 5, 2, 9],
//     [8, 3, 1, 2, 4, 5, 2],
//     [2, 2, 4, 8, 6, 7, 5],
//     [1, 5, 9, 7, 1, 9, 6],
//   ];

//   // Хелпери
//   const getColumns = () => Array.from(game.querySelectorAll(".game__col"));
//   function createImgEl(symbolId) {
//     const { src, src2x } = SYMBOLS[symbolId];
//     const picture = document.createElement("picture");
//     const source = document.createElement("source");
//     source.type = "image/webp";
//     source.srcset = `${src} 1x, ${src2x} 2x`;
//     const img = document.createElement("img");
//     img.className = "game__colImg";
//     img.src = src;
//     img.alt = "";
//     picture.appendChild(source);
//     picture.appendChild(img);
//     return { picture, img };
//   }

//   // 1) Тегуємо ПОРЯДОК для початкових картинок і запускаємо їхнє падіння (drop)
//   function dropInitialGrid() {
//     game.classList.add("is-spinning");
//     // виставляємо --order за формулою (колонка + позиція віднизу)
//     getColumns().forEach((col, cIdx) => {
//       const imgs = Array.from(col.querySelectorAll(".game__colImg"));
//       const rows = imgs.length; // 5
//       imgs.forEach((img, rTop) => {
//         const fromBottom = rows - 1 - rTop;
//         img.style.setProperty("--order", cIdx + fromBottom);
//         img.classList.add("drop");
//       });
//     });
//   }

//   // 2) ДОЩ: створюємо рівно 5 нових картинок у КОЖНІЙ колонці (win-grid), що падають ЗГОРИ у поле і ЗАЛИШАЮТЬСЯ там
//   let rainStarted = false;
//   function ensureOverlay(colEl) {
//     // шукаємо чи вже є оверлей
//     let overlay = colEl.querySelector(".game__colOverlay");
//     if (!overlay) {
//       overlay = document.createElement("div");
//       overlay.className = "game__colOverlay";
//       colEl.appendChild(overlay); // ПОВЕРХ колонки, але не впливає на її флоу
//     }
//     return overlay;
//   }

//   function startRainOnce(winGrid) {
//     if (rainStarted) return;
//     rainStarted = true;

//     const maxDiag = COLUMNS - 1 + (VISIBLE_ROWS - 1);
//     let lastRainImg = null;

//     const cols = Array.from(game.querySelectorAll(".game__col"));
//     cols.forEach((col, cIdx) => {
//       const overlay = ensureOverlay(col);
//       // Очищаємо оверлей на всяк випадок (разовий сценарій, але хай буде)
//       overlay.innerHTML = "";

//       // створюємо рівно 5 нових картинок, які стануть у видимі слоти (top->bottom)
//       const frag = document.createDocumentFragment();
//       for (let rTop = 0; rTop < VISIBLE_ROWS; rTop++) {
//         const symId = winGrid[cIdx][rTop];
//         const { picture, img } = createImgEl(symId);

//         // Порядок каскаду «з нижнього лівого»:
//         const fromBottom = VISIBLE_ROWS - 1 - rTop; // 4..0
//         const order = cIdx + fromBottom;

//         img.style.setProperty("--order", order);
//         img.classList.add("rain-in");
//         img.style.opacity = "0"; // страховка від мікро-блиму до застосування CSS

//         if (order === maxDiag) lastRainImg = img;

//         frag.appendChild(picture);
//       }
//       overlay.appendChild(frag);
//     });

//     // Коли відпрацює останній rain-елемент — попап і лок
//     if (lastRainImg) {
//       lastRainImg.addEventListener(
//         "animationend",
//         () => {
//           triggerExplosions(winGrid).then(
//             setTimeout(() => {
//               localStorage.setItem("game-spun", true);
//               document.dispatchEvent(new CustomEvent("slot:bigwin"));
//             }, 1300)
//           );
//         },
//         { once: true }
//       );
//     } else {
//       setTimeout(
//         localStorage.setItem("game-spun", true),
//         document.dispatchEvent(new CustomEvent("slot:bigwin")),
//         parseFloat(getComputedStyle(game).getPropertyValue("--drop-dur")) *
//           1000 || 350
//       );
//     }
//   }

//   function triggerExplosions(winGrid) {
//     // Повертаємо проміс, який виконається, коли ВСІ вибухи (включно з появою «boom») закінчаться
//     return new Promise((resolve) => {
//       const overlays = getColumns().map((col) =>
//         col.querySelector(".game__colOverlay")
//       );
//       const targets = [];

//       // знаходимо елементи-цілі (де у WIN_GRID == 2)
//       for (let c = 0; c < COLUMNS; c++) {
//         const overlay = overlays[c];
//         if (!overlay) continue;

//         // порядок у overlay: top..bottom = індекси 0..VISIBLE_ROWS-1
//         const pictures = Array.from(
//           overlay.querySelectorAll(":scope > picture")
//         );
//         for (let rTop = 0; rTop < VISIBLE_ROWS; rTop++) {
//           if (winGrid[c][rTop] === 3) {
//             const pic = pictures[rTop];
//             if (!pic) continue;
//             const img = pic.querySelector("img.game__colImg");
//             if (img) targets.push(img);
//           }
//         }
//       }

//       if (!targets.length) {
//         // якщо «двійок» немає — нічого вибухати
//         resolve();
//         return;
//       }

//       let finished = 0;
//       const total = targets.length;

//       targets.forEach((img) => {
//         // важливо: зняти можливий rain-клас, щоб не було накладки анімацій
//         img.classList.remove("rain-in");

//         // випадковий «хоп» 1–3px
//         const hop = Math.floor(1 + Math.random() * 3);
//         img.style.setProperty("--hop", hop + "px");

//         // коли закінчиться «explode» — замінимо на спрайт вибуху і програємо boomAppear
//         img.addEventListener(
//           "animationend",
//           function onExplodeEnd(e) {
//             if (e.animationName !== "explode") return;

//             // підміна картинки на спрайт вибуху
//             const boomSrc1x = "./img/mainContainer/gameImg_win_1x.webp";
//             const boomSrc2x = "./img/mainContainer/gameImg_win_2x.webp";

//             // у нас structure <picture><source/><img/></picture>
//             const picture = img.parentElement;
//             const source = picture.querySelector("source");

//             if (source) source.srcset = `${boomSrc1x} 1x, ${boomSrc2x} 2x`;
//             img.src = boomSrc1x;

//             // приберемо класи вибуху і дамо «появу» спрайту
//             img.classList.remove("explode");
//             img.classList.add("boom");

//             // коли «boomAppear» закінчиться — рахуємо завершення
//             img.addEventListener("animationend", function onBoomEnd(ev) {
//               if (ev.animationName !== "boomAppear") return;
//               img.removeEventListener("animationend", onBoomEnd);

//               finished++;
//               if (finished === total) resolve();
//             });
//           },
//           { once: true }
//         );

//         // стартуємо «explode»
//         img.classList.add("explode");
//       });
//     });
//   }

//   // 3) Основний сценарій: ОДНА хвиля drop + ОДНА хвиля rain-in
//   function spinOnceToWin(winGrid) {
//     if (btn.classList.contains("is-locked") || btn.disabled) return;

//     btn.disabled = true;
//     dropInitialGrid();

//     // Запускаємо ДОЩ рівно в той момент, коли ПОЧНУТЬ падати верхньо-праві (останній крок діагоналі):
//     // це станеться через GAP_MS * maxDiag від старту drop
//     setTimeout(() => startRainOnce(winGrid), GAP_MS * maxDiag);
//   }

//   btn.addEventListener("click", () => spinOnceToWin(WIN_GRID));

//   // 4) Якщо вже крутили — одразу сигналізуємо (без залежності від popup.js)
//   if (localStorage.getItem("game-spun") === "true") {
//     btn?.setAttribute("aria-disabled", "true");
//     btn?.setAttribute("disabled", "");
//     requestAnimationFrame(() =>
//       document.dispatchEvent(new CustomEvent("slot:bigwin"))
//     );
//   }
// }

/**
 * Публічний API гри.
 */
export function initGame() {
  const btn = document.querySelector(".mainContent__btn");
  const game = document.querySelector(".game");
  const popup = document.getElementById("popup");

  if (!btn || !game || !popup) return;

  // === НОВЕ: розміри сітки беремо з DOM, а не хардкодимо ===
  const getColumns = () => Array.from(game.querySelectorAll(".game__col"));
  const COLUMNS = getColumns().length;
  const VISIBLE_ROWS = Math.max(
    ...getColumns().map((col) => col.querySelectorAll(".game__colImg").length)
  );

  // для таймінгів (залишив твої значення)
  const GAP_MS = 50;
  const DROP_MS = 300; // реальний drop у CSS 0.3s; 300ms достатньо
  const maxDiag = COLUMNS - 1 + (VISIBLE_ROWS - 1);

  // СИМВОЛИ (як було)
  const SYMBOLS = {
    1: {
      src: "./img/mainContainer/gameImg_1_1x.webp",
      src2x: "./img/mainContainer/gameImg_1_2x.webp",
    },
    2: {
      src: "./img/mainContainer/gameImg_2_1x.webp",
      src2x: "./img/mainContainer/gameImg_2_2x.webp",
    },
    3: {
      src: "./img/mainContainer/gameImg_3_1x.webp",
      src2x: "./img/mainContainer/gameImg_3_2x.webp",
    },
    4: {
      src: "./img/mainContainer/gameImg_4_1x.webp",
      src2x: "./img/mainContainer/gameImg_4_2x.webp",
    },
    5: {
      src: "./img/mainContainer/gameImg_5_1x.webp",
      src2x: "./img/mainContainer/gameImg_5_2x.webp",
    },
    6: {
      src: "./img/mainContainer/gameImg_6_1x.webp",
      src2x: "./img/mainContainer/gameImg_6_2x.webp",
    },
    7: {
      src: "./img/mainContainer/gameImg_7_1x.webp",
      src2x: "./img/mainContainer/gameImg_7_2x.webp",
    },
    8: {
      src: "./img/mainContainer/gameImg_8_1x.webp",
      src2x: "./img/mainContainer/gameImg_8_2x.webp",
    },
    9: {
      src: "./img/mainContainer/gameImg_9_1x.webp",
      src2x: "./img/mainContainer/gameImg_9_2x.webp",
    },
  };

  // === ВАЖЛИВО: адаптуємо WIN_GRID під нові розміри ===
  // Якщо твій бек/конфіг уже віддає 7 колонок × VISIBLE_ROWS — просто підстав його і прибери normalizeWinGrid.
  const WIN_GRID_RAW = [
    [9, 5, 4, 3, 3, 1, 7],
    [1, 2, 2, 3, 8, 4, 6],
    [4, 3, 3, 3, 5, 2, 9],
    [8, 3, 1, 2, 4, 5, 2],
    [2, 2, 4, 8, 6, 7, 5],
    [1, 5, 9, 7, 1, 9, 6],
    // ↑ у тебе тут 6 колонок. Якщо у DOM — 7, додай ще одну або скористайся normalizeWinGrid()
  ];

  // Допоміжна функція, щоб безпечно вирівняти матрицю під DOM:
  function normalizeWinGrid(raw, cols, rows) {
    const grid = [];
    for (let c = 0; c < cols; c++) {
      const col = raw[c] ?? raw[raw.length - 1] ?? [];
      const normalizedCol = Array.from({ length: rows }, (_, r) => {
        // беремо з наявних, або повторюємо останній, або ставимо 1
        return col[r] ?? col[col.length - 1] ?? 1;
      });
      grid.push(normalizedCol);
    }
    return grid;
  }
  const WIN_GRID = normalizeWinGrid(WIN_GRID_RAW, COLUMNS, VISIBLE_ROWS);

  // Яку «мітку» накладаємо поверх
  const OVERLAY_ON_ID = 3; // де WIN_GRID === 3 — кладемо зверху іншу картинку
  const OVERLAY_SRC_1X = "./img/mainContainer/gameImg_win_1x.webp";
  const OVERLAY_SRC_2X = "./img/mainContainer/gameImg_win_2x.webp";

  // Хелпери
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

  // 1) drop для початкових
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

  // 2) «дощ» — додаємо рівно VISIBLE_ROWS картинок у кожну колонку поверх (в оверлеї)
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
          // === НОВЕ: просто накладаємо «стікери» поверх потрібних слотів ===
          applyOverlayStickers(winGrid).then(() => {
            localStorage.setItem("game-spun", "true");
            setTimeout(() => {
              document.dispatchEvent(new CustomEvent("slot:bigwin"));
            }, 2000);
          });
        },
        { once: true }
      );
    }
  }

  // 3) Замість triggerExplosions — проста накладка поверх

  function applyOverlayStickers(winGrid) {
    return new Promise((resolve) => {
      const overlays = getColumns().map((col) =>
        col.querySelector(".game__colOverlay")
      );
      const targets = [];

      // поточна ширина вьюпорта з клемпом під наш діапазон
      const vw = Math.max(360, Math.min(window.innerWidth, 1920)); // [360..1920]

      // SCALE: 1.6 @1920 → 1.45 @1100 (і нижче)
      let SCALE;
      if (vw <= 1100) {
        SCALE = 1.45;
      } else if (vw >= 1920) {
        SCALE = 1.6;
      } else {
        const t = (vw - 1100) / (1920 - 1100); // 0..1
        SCALE = 1.45 + t * (1.6 - 1.45) - 0.01; // лінійна інтерполяція
      }

      // topShift: 3 якщо vw > 576, інакше 1
      const topShift = vw > 576 ? 3 : 1;

      for (let c = 0; c < COLUMNS; c++) {
        const overlay = overlays[c];
        if (!overlay) continue;

        const pictures = Array.from(
          overlay.querySelectorAll(":scope > picture")
        ); // дощові picture (top->bottom)

        for (let rTop = 0; rTop < VISIBLE_ROWS; rTop++) {
          if (winGrid[c][rTop] !== OVERLAY_ON_ID) continue;

          const basePic = pictures[rTop];
          if (!basePic) continue;

          // базова геометрія цільового слота
          const baseTop = basePic.offsetTop;
          const baseLeft = basePic.offsetLeft;
          const baseW = basePic.clientWidth;
          const baseH = basePic.clientHeight;

          // збільшені розміри рамки
          const newW = baseW * SCALE;
          const newH = baseH * SCALE;

          // центроване розширення + лівий нудж + topShift
          const left = baseLeft - (newW - baseW) / 2;
          const top = baseTop - (newH - baseH) / 2 - topShift;

          // будуємо <picture> рамки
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
          // про всяк випадок перекриємо логічні розміри
          stickerImg.style.setProperty("inline-size", "100%");
          stickerImg.style.setProperty("block-size", "100%");

          stickerPic.appendChild(stickerSource);
          stickerPic.appendChild(stickerImg);
          overlay.appendChild(stickerPic);

          targets.push(stickerImg);
        }
      }

      if (!targets.length) return resolve();
      setTimeout(resolve, 220); // дати fade-in відпрацювати
    });
  }

  // 4) Основний сценарій: один спін
  function spinOnceToWin(winGrid) {
    if (btn.classList.contains("is-locked") || btn.disabled) return;

    btn.disabled = true;
    dropInitialGrid();

    setTimeout(() => startRainOnce(winGrid), GAP_MS * maxDiag);
  }

  btn.addEventListener("click", () => spinOnceToWin(WIN_GRID));

  // if (localStorage.getItem("game-spun") === "true") {
  //   btn?.setAttribute("aria-disabled", "true");
  //   btn?.setAttribute("disabled", "");
  //   requestAnimationFrame(() =>
  //       document.dispatchEvent(new CustomEvent("slot:bigwin"))
  //   );
  // }
}
