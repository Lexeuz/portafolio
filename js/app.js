/**
 * Page behaviour: language switch, navigation, the project sheet, the desk,
 * the project list and the roadmap.
 *
 * Content comes from data.js (PROJECTS, WEEKS) and text from i18n.js (I18N, UI).
 * Every part that shows text registers a render function; changing language reruns them all.
 */
(() => {
  const { $, $$, calm, esc, press, icon, saved, session } = Site;
  const renderers = [];

  /* ======================= Language ======================= */

  const LANGS = ["es", "en", "de"];

  /** The three ways an element can carry translatable text, and how to read or write it. */
  const SLOTS = [
    {
      attr: "data-i18n",
      key: "i18n",
      read: (el) => el.innerHTML,
      write: (el, v) => {
        el.innerHTML = v;
      },
    },
    {
      attr: "data-i18n-aria",
      key: "i18nAria",
      read: (el) => el.getAttribute("aria-label"),
      write: (el, v) => el.setAttribute("aria-label", v),
    },
    {
      attr: "data-i18n-alt",
      key: "i18nAlt",
      read: (el) => el.alt,
      write: (el, v) => {
        el.alt = v;
      },
    },
  ];

  /** Spanish text, read once from the HTML so it is never duplicated in JavaScript. */
  const spanish = {};
  SLOTS.forEach((slot) =>
    $$(`[${slot.attr}]`).forEach((el) => {
      spanish[el.dataset[slot.key]] = slot.read(el);
    }),
  );

  const fromUrl = new URLSearchParams(location.search).get("lang");
  let lang = [fromUrl, saved.get("lang")].find((l) => LANGS.includes(l)) || "es";

  /** Text for a static key in the current language (falls back to Spanish). */
  const text = (key) => (lang === "es" ? spanish[key] : (I18N[lang][key] ?? spanish[key]));
  /** Strings built in JavaScript, in the current language. */
  const ui = () => UI[lang];
  /** Pick the current language from a { es, en, de } content object. */
  const pick = (value) => value[lang] ?? value.es;

  const langButtons = $$(".langs button");

  function setLanguage(next) {
    lang = next;
    saved.set("lang", lang);
    document.documentElement.lang = lang;
    SLOTS.forEach((slot) => $$(`[${slot.attr}]`).forEach((el) => slot.write(el, text(el.dataset[slot.key]))));
    press(
      langButtons,
      langButtons.find((b) => b.dataset.lang === lang),
    );
    renderers.forEach((render) => render());
    dispatchEvent(new CustomEvent("langchange")); // theme.js relabels its button
  }
  langButtons.forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

  /* ======================= Navigation ======================= */

  const nav = $(".nav");
  const menu = $("#menu");
  const menuButton = $(".menu-btn");

  function setMenu(open) {
    menu.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
  }
  menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  // close on: a link chosen, a click elsewhere, Escape, or keyboard focus leaving the menu
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav nav") || e.target.closest("#menu a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !menu.classList.contains("open")) return;
    setMenu(false);
    menuButton.focus();
  });
  $(".nav nav").addEventListener("focusout", (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false);
  });
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });

  // highlight the menu link of the section in the middle of the screen
  const menuLinks = $$("#menu a");
  const sectionSpy = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        menuLinks.forEach((a) => a.setAttribute("aria-current", String(a.hash === `#${entry.target.id}`)));
      }),
    { rootMargin: "-45% 0px -50% 0px" },
  );
  $$("main section[id]").forEach((section) => sectionSpy.observe(section));

  /* ======================= Project sheet ======================= */

  const sheet = $("#sheet");
  const sheetBody = $("#sheet-body");
  let openProject = null;
  let returnFocus = null;

  /** Images with captions. */
  const shotsHtml = (shots = []) =>
    shots.length
      ? `<div class="shots ${shots.length > 1 ? "two" : ""}">${shots
          .map(
            (s) =>
              `<figure><img src="${s.src}" alt="${esc(pick(s.cap))}" loading="lazy"><figcaption>${esc(pick(s.cap))}</figcaption></figure>`,
          )
          .join("")}</div>`
      : "";

  /** Outbound links: one solid button, or several outlined ones. */
  const linksHtml = (links = []) =>
    links.length
      ? `<div class="ext">${links
          .map(
            (l) =>
              `<a href="${l.href}" target="_blank" rel="noopener" class="${links.length > 1 ? "ghost" : ""}">${esc(l.label || ui()[l.kind])}${icon("i-external")}</a>`,
          )
          .join("")}</div>`
      : "";

  /** A regular project: summary and bullets on the left, role/tools/note on the right. */
  const projectHtml = (p) => `
    ${shotsHtml(p.shots)}
    <div class="cols">
      <div>
        <p class="summary">${esc(pick(p.summary))}</p>
        ${
          p.did
            ? `<h4 class="sr">${p.plan ? ui().plan : ui().did}</h4>
        <ul class="did">${pick(p.did)
          .map((item) => `<li>${esc(item)}</li>`)
          .join("")}</ul>`
            : ""
        }
      </div>
      <dl>
        ${p.role ? `<dt>${ui().role}</dt><dd>${esc(pick(p.role))}</dd>` : ""}
        ${p.stack ? `<dt>${ui().stack}</dt><dd>${esc(p.stack)}</dd>` : ""}
        ${p.note ? `<dd class="note">${esc(pick(p.note))}</dd>` : ""}
      </dl>
    </div>
    ${linksHtml(p.links)}`;

  /** Labelled groups (education): "studying now" spans the full width, the rest share two columns. */
  const blocksHtml = (p) =>
    `<div class="blocks">${p.blocks
      .map(
        (block) => `
    <section class="blk blk-${block.h}">
      <h4>${ui()[block.h]}</h4>
      ${block.items.map((item) => `<p><b>${esc(pick(item.t))}</b><span>${esc(pick(item.m))}</span></p>`).join("")}
    </section>`,
      )
      .join("")}</div>`;

  function fillSheet(p) {
    sheetBody.innerHTML = `
      <h3 id="sheet-title">${esc(pick(p.title))}</h3>
      <p class="meta">${esc(pick(p.when))}</p>
      ${p.blocks ? blocksHtml(p) : projectHtml(p)}`;
  }

  function openSheet(id, opener) {
    const project = PROJECTS.find((p) => p.id === id);
    if (!project) return;
    openProject = project;
    returnFocus = opener || document.activeElement;
    fillSheet(project);
    sheet.showModal();
    sheet.scrollTop = 0;
    history.replaceState(null, "", `#${id}`);
  }

  sheet.addEventListener("close", () => {
    openProject = null;
    history.replaceState(null, "", location.pathname + location.search);
    returnFocus?.focus?.();
  });
  $("#sheet-close").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => {
    if (e.target === sheet) sheet.close();
  }); // click on the backdrop
  renderers.push(() => {
    if (openProject) fillSheet(openProject);
  });

  /* ======================= Desk ======================= */

  const deskObjects = $$(".hot");
  const deskWrap = $(".desk-wrap");
  const tooltip = $("#desk-tip");
  const seen = new Set(JSON.parse(session.get("seen") || "[]"));

  function updateFound() {
    deskObjects.forEach((obj) => obj.classList.toggle("seen", seen.has(obj.dataset.open)));
    // count only ids still on the desk (the session may hold ids from an older version)
    const found = deskObjects.filter((obj) => seen.has(obj.dataset.open)).length;
    $("#found").textContent = ui().found(found, deskObjects.length);
  }

  function showTooltip(obj) {
    const box = obj.getBoundingClientRect();
    const frame = deskWrap.getBoundingClientRect();
    tooltip.textContent = ui().hot[obj.dataset.label]; // set first: the clamp below needs its width
    // the desk scrolls sideways on phones, so add the scroll offset;
    // then keep the whole tooltip inside the visible part of the desk
    const half = tooltip.offsetWidth / 2 + 8;
    const centre = box.left + box.width / 2 - frame.left;
    const visible = Math.min(Math.max(centre, half), deskWrap.clientWidth - half);
    tooltip.style.left = `${visible + deskWrap.scrollLeft}px`;
    tooltip.style.top = `${box.top - frame.top + deskWrap.scrollTop}px`;
    tooltip.classList.add("on");
  }
  const hideTooltip = () => tooltip.classList.remove("on");

  function activate(obj) {
    const target = obj.dataset.open;
    seen.add(target);
    session.set("seen", JSON.stringify([...seen]));
    updateFound();
    if (target === "camino") $("#camino").scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    else openSheet(target, obj);
  }

  deskObjects.forEach((obj) => {
    obj.addEventListener("click", () => activate(obj));
    obj.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      activate(obj);
    });
    ["pointerenter", "focus"].forEach((type) => obj.addEventListener(type, () => showTooltip(obj)));
    ["pointerleave", "blur"].forEach((type) => obj.addEventListener(type, hideTooltip));
  });
  renderers.push(updateFound, () =>
    deskObjects.forEach((obj) => obj.setAttribute("aria-label", ui().hot[obj.dataset.label])),
  );

  /* ======================= Project list + filters ======================= */

  const list = $("#list");
  const filterButtons = $$(".filters button");
  let filter = "all";

  const listed = () => PROJECTS.filter((p) => p.cat !== "extra");

  function renderList() {
    list.innerHTML = listed()
      .map(
        (p) => `
      <li data-cat="${p.cat}">
        <button class="row" data-id="${p.id}">
          <span class="thumb"><img src="${p.shots[0].src}" alt="" loading="lazy"></span>
          <span><span class="row-title">${esc(pick(p.title))}</span><span class="row-text">${esc(pick(p.short))}</span></span>
          <span class="go" aria-hidden="true">${icon("i-arrow")}</span>
        </button>
      </li>`,
      )
      .join("");
    applyFilter();
  }

  function applyFilter() {
    $$("li", list).forEach((li) => {
      li.hidden = filter !== "all" && li.dataset.cat !== filter;
    });
  }

  list.addEventListener("click", (e) => {
    const row = e.target.closest(".row");
    if (row) openSheet(row.dataset.id, row);
  });
  filterButtons.forEach((b) =>
    b.addEventListener("click", () => {
      filter = b.dataset.filter;
      press(filterButtons, b);
      applyFilter();
    }),
  );
  renderers.push(renderList);

  /* ======================= Roadmap ======================= */

  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const day = (iso) => new Date(`${iso}T12:00:00`);

  /** "7–13 dic" or "28 dic – 3 ene". */
  function weekRange(week) {
    const months = ui().months;
    const start = day(week.s);
    const end = day(week.e);
    return start.getMonth() === end.getMonth()
      ? `${start.getDate()}–${end.getDate()} ${months[end.getMonth()]}`
      : `${start.getDate()} ${months[start.getMonth()]} – ${end.getDate()} ${months[end.getMonth()]}`;
  }

  function renderWeeks() {
    const current = WEEKS.find((w) => today >= day(w.s) && today <= day(w.e));
    $("#weeks").innerHTML = WEEKS.map((w) => {
      const state = w === current ? "cur" : today > day(w.e) ? "done" : "";
      return `<li class="${state} ${w.exam ? "exam" : ""}" ${w === current ? 'aria-current="step"' : ""}>
        <span class="n">${w.n}</span><span class="d">${weekRange(w)}</span><span class="t">${esc(pick(w.t))}</span></li>`;
    }).join("");

    const status = $("#path-now");
    if (current) status.innerHTML = ui().nowWeek(current.n, esc(pick(current.t)));
    else status.textContent = today < day(WEEKS[0].s) ? ui().before : ui().afterEnd;
  }

  /** The desk calendar shows the current month while the roadmap runs, otherwise its first month. */
  function renderCalendar() {
    const inRoadmap = today >= day(WEEKS[0].s) && today <= day(WEEKS[WEEKS.length - 1].e);
    const shown = inRoadmap ? today : day(WEEKS[0].s);
    const year = shown.getFullYear();
    const month = shown.getMonth();
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    $("#cal-month").textContent = `${ui().months[month].replace(".", "").toUpperCase()} ${year}`;
    $("#cal-grid").innerHTML = Array.from({ length: daysInMonth }, (_, i) => {
      const cell = firstWeekday + i;
      // grid inside the drawn calendar (index.html): first cell at 104,74; 15.4 px per column, 14 px per row
      const x = 104 + (cell % 7) * 15.4;
      const y = 74 + Math.floor(cell / 7) * 14;
      const isToday = inRoadmap && i + 1 === today.getDate();
      return `${isToday ? `<circle cx="${x}" cy="${y - 3}" r="6.5" class="cal-today"/>` : ""}<text x="${x}" y="${y}" class="cal-d${isToday ? " on" : ""}">${i + 1}</text>`;
    }).join("");
  }
  renderers.push(renderWeeks, renderCalendar);

  /* ======================= Start ======================= */

  setLanguage(lang);
  const linked = location.hash.slice(1);
  if (PROJECTS.some((p) => p.id === linked)) openSheet(linked);
})();
