(() => {
  "use strict";

  /* ── Small utilities ───────────────────────────────────────── */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const pad = (value, length = 2) => String(value).padStart(length, "0");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const revealPage = () => document.body.classList.add("is-ready");
  requestAnimationFrame(() => requestAnimationFrame(revealPage));
  window.setTimeout(revealPage, 1400);

  /* ── Earth standard time ───────────────────────────────────── */
  const clock = $("#standardClock");
  const timeFormatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Shanghai",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });

  function updateClock() {
    if (!clock) return;
    const parts = Object.fromEntries(
      timeFormatter
        .formatToParts(new Date())
        .filter((part) => part.type !== "literal")
        .map((part) => [part.type, part.value])
    );
    clock.textContent = `2087.${parts.month}.${parts.day} ${parts.hour}:${parts.minute}:${parts.second}`;
  }

  updateClock();
  window.setInterval(updateClock, 1000);

  /* ── Header + mobile navigation ────────────────────────────── */
  const body = document.body;
  const header = $("#siteHeader");
  const menuToggle = $(".menu-toggle");
  const primaryNav = $("#primaryNav");
  const navLinks = $$(".nav-link");
  const mainContent = $("#main");
  const siteFooter = $(".site-footer");

  function setMenu(open) {
    body.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    if (mainContent) mainContent.inert = open;
    if (siteFooter) siteFooter.inert = open;
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      setMenu(!body.classList.contains("menu-open"));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  const mobileCta = $(".nav-mobile-cta");
  if (mobileCta) mobileCta.addEventListener("click", () => setMenu(false));

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && body.classList.contains("menu-open")) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && body.classList.contains("menu-open")) {
      setMenu(false);
    }
  });

  /* scroll state + active section */
  const sectionNavMap = new Map(
    navLinks
      .map((link) => [link.dataset.nav, link])
      .filter(([id]) => id)
  );

  function updateScrollState() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 6);

    const probe = window.scrollY + Math.min(window.innerHeight * 0.35, 330);
    let active = "top";

    ["top", "plan", "engine", "bulletin", "housing"].forEach((id) => {
      const section = document.getElementById(id);
      if (section && section.offsetTop <= probe) active = id;
    });

    sectionNavMap.forEach((link, id) => {
      const isActive = id === active;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  let scrollFrame = 0;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        updateScrollState();
      });
    },
    { passive: true }
  );
  updateScrollState();

  /* ── Reveal on scroll ──────────────────────────────────────── */
  const revealItems = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ── Hero star field ───────────────────────────────────────── */
  (() => {
    const canvas = $("#starfield");
    const hero = $("#top");
    if (!canvas || !hero) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let frame = 0;
    let lastTime = 0;
    let visible = true;

    function buildStars() {
      const count = Math.round(Math.min(210, Math.max(55, (width * height) / 9500)));
      stars = Array.from({ length: count }, (_, index) => ({
        x: Math.random(),
        y: Math.random(),
        size: Math.random() < 0.88 ? Math.random() * 0.9 + 0.35 : Math.random() * 1.4 + 0.9,
        alpha: Math.random() * 0.34 + 0.12,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.00045 + 0.00018,
        warm: index % 31 === 0,
      }));
    }

    function resizeCanvas() {
      width = hero.clientWidth;
      height = hero.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
      paint(performance.now());
    }

    function paint(time) {
      context.clearRect(0, 0, width, height);

      for (const star of stars) {
        const shimmer = reduceMotion ? 1 : 0.64 + Math.sin(time * star.speed + star.phase) * 0.36;
        const alpha = star.alpha * shimmer;
        const x = star.x * width;
        const y = star.y * height;

        context.beginPath();
        context.arc(x, y, star.size, 0, Math.PI * 2);
        context.fillStyle = star.warm
          ? `rgba(239, 156, 116, ${alpha * 0.66})`
          : `rgba(218, 236, 227, ${alpha})`;
        context.fill();
      }

      if (!reduceMotion) {
        const distance = 8 + Math.sin(time * 0.00013) * 2;
        context.beginPath();
        context.moveTo(width * 0.19, height * 0.18);
        context.lineTo(width * 0.19 + distance, height * 0.18);
        context.moveTo(width * 0.19, height * 0.18 - 2);
        context.lineTo(width * 0.19, height * 0.18 + 2);
        context.strokeStyle = "rgba(220, 237, 229, 0.2)";
        context.lineWidth = 0.6;
        context.stroke();
      }
    }

    function animate(time) {
      if (!visible || document.hidden) {
        frame = 0;
        lastTime = 0;
        return;
      }

      if (!lastTime) lastTime = time;
      const elapsed = Math.min(time - lastTime, 90);
      lastTime = time;

      // Twinkle only; the drift is intentionally almost imperceptible.
      paint(time + elapsed * 1.2);
      frame = requestAnimationFrame(animate);
    }

    function start() {
      if (reduceMotion || frame) return;
      frame = requestAnimationFrame(animate);
    }

    function stop() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    if (!reduceMotion && "IntersectionObserver" in window) {
      const starObserver = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible) start();
          else stop();
        },
        { threshold: 0 }
      );
      starObserver.observe(hero);
    } else if (!reduceMotion) {
      start();
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else if (visible) start();
    });
  })();

  /* ── News / bulletin dialog ────────────────────────────────── */
  const ARTICLES = {
    resolution: {
      title: "联合政府第 73 次全体会议通过《地下城扩容决议》",
      tag: "决议",
      date: "2087.12.12 / 09:40",
      read: "4 MIN READ",
      source: "联合政府新闻办公室",
      deck: "决议批准在环太平洋与欧亚大陆新增 17 个生活单元区，预计容纳 120 万名新登记居民。首批入住资格将于本轮抽号结束后分批发放。",
      body: [
        "联合政府第 73 次全体会议今日在地球标准时 09:40 闭幕。会议以 1,842 票赞成、23 票反对通过《地下城扩容决议》，授权人口管理局在未来 18 个月内完成 17 个地下城生活单元区的扩建与生命维持系统并网。",
        "根据决议，新增容量将优先用于本轮已完成身份核验的登记居民。所有抽签序号由独立随机序列生成，抽签结果与预分配单元一并写入居民的数字凭证。",
        "联合政府发言人在会后表示：“地下城不是终点，而是人类文明在漫长航程中的一间客舱。我们为每一位乘客保留位置。”",
      ],
    },
    orbit: {
      title: "领航员空间站完成第 412 次轨道校准",
      tag: "航天",
      date: "2087.12.11 / 22:16",
      read: "3 MIN READ",
      source: "领航员空间站通讯中心",
      deck: "本次校准持续 6 小时 24 分，空间站与地球同步轨道偏差被控制在 0.12 米以内，为下一阶段的地球引力弹弓观测提供了稳定基准。",
      body: [
        "领航员空间站于地球标准时 22:16 完成第 412 次轨道校准。此次校准由空间站导航阵列自主执行，期间全部科学载荷保持在线运行。",
        "联合政府航天司表示，空间站将继续承担地球航向监测、太阳活动预警与文明备份库中继任务。下一次例行校准预计在 36 个地球日后进行。",
      ],
    },
    solar: {
      title: "太阳风暴预警解除，行星发动机阵列运行平稳",
      tag: "环境",
      date: "2087.12.10 / 16:02",
      read: "2 MIN READ",
      source: "联合政府行星发动机管理局",
      deck: "过去 36 小时抵达地球的日冕物质抛射未对行星发动机阵列造成结构性影响。全球 11,842 座在线发动机维持额定功率运行。",
      body: [
        "太阳活动监测中心于今日 16:02 解除持续 36 小时的太阳风暴橙色预警。此次日冕物质抛射主要影响地球向阳面电离层，地下城通讯未出现中断。",
        "行星发动机管理局确认，全部在线发动机阵列运行平稳，推进方向与计划航线保持一致。位于北半球的三处维护节点将按计划完成例行检修。",
        "联合政府提醒地表作业人员继续关注实时辐射指数，非必要地表通行仍维持二级限制。",
      ],
    },
    agriculture: {
      title: "地下城垂直农业区实现连续 900 日自给",
      tag: "民生",
      date: "2087.12.09 / 11:30",
      read: "3 MIN READ",
      source: "联合政府民生保障署",
      deck: "全球 37 座大型地下城的光合农业层完成连续 900 日无外部补给运行，主粮自给率提升至 96.4%。",
      body: [
        "联合政府民生保障署今日发布数据：全球 37 座大型地下城的垂直农业区已连续 900 日实现无外部补给运行，主粮自给率达到 96.4%，较上一航段提升 2.7 个百分点。",
        "农业区采用全光谱人工照明与闭环水循环系统，单位面积产量为地表农业时代的 41 倍。新一批耐低光作物已完成适应性测试，将在下一生产周期进入规模化种植。",
        "民生保障署同时宣布，本轮地下城入住登记新增居民将同步获得农业区劳动与教育接入权限。",
      ],
    },
    archive: {
      title: "地球文明数字备份库完成第 3 次全量校验",
      tag: "文明",
      date: "2087.12.08 / 08:12",
      read: "3 MIN READ",
      source: "地球文明档案馆",
      deck: "第 3 次全量校验覆盖 1.7 亿册图书、42 万部影像与全部已知语言样本，备份已同步至领航员空间站。",
      body: [
        "地球文明数字备份库于今日完成第 3 次全量校验。校验范围覆盖 1.7 亿册图书、42 万部影像资料、全部已知语言样本以及地球生态基因序列。",
        "档案馆确认，本轮校验未发现不可恢复的数据损坏。所有备份均已同步至领航员空间站与三处深埋节点，形成跨轨道的冗余存储。",
        "联合政府表示，数字备份库不属于任何单一国家或组织，它属于未来抵达比邻星的每一个人。",
      ],
    },
    education: {
      title: "第 57 期“希望课堂”向全球地下城开放",
      tag: "教育",
      date: "2087.12.07 / 07:00",
      read: "2 MIN READ",
      source: "联合政府教育司",
      deck: "课程涵盖天体物理、地下生态与地球历史，适龄学员可通过各生活区教育终端直接接入。",
      body: [
        "第 57 期“希望课堂”今日向全球地下城同步开放。本期课程新增“目标星系导航基础”与“地下城闭环生态”两门实践课程，由行星发动机研究院与领航员空间站联合授课。",
        "教育司表示，所有课程永久免费，并向全部年龄层开放。完成基础课程的学员可申请进入下一阶段的行星工程、生命维持或文明档案专业学习。",
        "“我们无法替下一代抵达比邻星，但可以把抵达比邻星所需要的知识交给他们。”教育司在公告中写道。",
      ],
    },
  };

  const newsDialog = $("#newsDialog");
  const newsClose = $("#newsClose");
  const articleTag = $("#articleTag");
  const articleDate = $("#articleDate");
  const articleRead = $("#articleRead");
  const newsTitle = $("#newsTitle");
  const articleDeck = $("#articleDeck");
  const articleBody = $("#articleBody");
  const articleSource = $("#articleSource");
  let lastNewsTrigger = null;

  const disclaimerDialog = $("#disclaimerDialog");
  const disclaimerClose = $("#disclaimerClose");
  const disclaimerAccept = $("#disclaimerAccept");
  let lastDisclaimerTrigger = null;

  function openModal(dialog) {
    if (!dialog || dialog.open) return;
    body.classList.add("modal-open");
    dialog.showModal();
  }

  function bindBackdropClose(dialog) {
    if (!dialog) return;
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      requestAnimationFrame(() => {
        if (!document.querySelector("dialog[open]")) {
          body.classList.remove("modal-open");
        }
      });
    });
  }

  function openArticle(key, trigger) {
    const article = ARTICLES[key];
    if (!article || !newsDialog) return;

    lastNewsTrigger = trigger || null;
    articleTag.textContent = article.tag;
    articleDate.textContent = article.date;
    articleRead.textContent = article.read;
    newsTitle.textContent = article.title;
    articleDeck.textContent = article.deck;
    articleSource.textContent = article.source;

    const fragment = document.createDocumentFragment();
    article.body.forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      fragment.appendChild(p);
    });
    articleBody.replaceChildren(fragment);

    openModal(newsDialog);
    newsTitle.focus({ preventScroll: true });
  }

  $$("[data-news]").forEach((trigger) => {
    trigger.addEventListener("click", () => openArticle(trigger.dataset.news, trigger));
  });

  if (newsClose) {
    newsClose.addEventListener("click", () => newsDialog.close());
  }

  if (newsDialog) {
    bindBackdropClose(newsDialog);
    newsDialog.addEventListener("close", () => {
      lastNewsTrigger?.focus({ preventScroll: true });
    });
  }

  function openDisclaimer(trigger) {
    if (!disclaimerDialog) return;
    const triggerInMenu = Boolean(trigger && primaryNav?.contains(trigger));
    setMenu(false);
    lastDisclaimerTrigger = triggerInMenu ? menuToggle : trigger || null;
    openModal(disclaimerDialog);
    requestAnimationFrame(() => {
      $("#disclaimerTitle")?.focus({ preventScroll: true });
    });
  }

  $$("[data-disclaimer-open]").forEach((trigger) => {
    trigger.addEventListener("click", () => openDisclaimer(trigger));
  });

  if (disclaimerDialog) {
    bindBackdropClose(disclaimerDialog);
    disclaimerClose?.addEventListener("click", () => disclaimerDialog.close());
    disclaimerAccept?.addEventListener("click", () => disclaimerDialog.close());
    disclaimerDialog.addEventListener("close", () => {
      lastDisclaimerTrigger?.focus({ preventScroll: true });
    });
  }

  /* ── Local persistence ─────────────────────────────────────── */
  const STORAGE_KEY = "ueg.housing.application.v1";
  const COOKIE_KEY = "ueg_housing_application_v1";
  const COOKIE_DAYS = 180;
  const ROUND = 73;
  const BASE_RATE = 58;
  const AGE_BONUS = 8;

  const CITIES = {
    bj3: { name: "北京三号地下城", area: "华北辖区", code: "B3", zones: ["A", "B", "C"] },
    sh1: { name: "上海一号地下城", area: "华东辖区", code: "S1", zones: ["A", "B", "C"] },
    sg2: { name: "新加坡二号地下城", area: "东南亚辖区", code: "G2", zones: ["A", "B", "C"] },
    ur7: { name: "乌鲁木齐七号地下城", area: "西北辖区", code: "U7", zones: ["A", "B", "C"] },
  };

  function setCookie(name, value, days) {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${days * 86400}; Path=/; SameSite=Lax${secure}`;
  }

  function getCookie(name) {
    const prefix = `${name}=`;
    const found = document.cookie
      .split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith(prefix));
    if (!found) return "";
    try {
      return decodeURIComponent(found.slice(prefix.length));
    } catch {
      return "";
    }
  }

  function deleteCookie(name) {
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
  }

  function isValidRecord(record) {
    if (!record || typeof record !== "object") return false;
    const required = [
      "version",
      "name",
      "phoneMasked",
      "cityName",
      "cityArea",
      "queueNo",
      "batch",
      "unit",
      "passCode",
      "round",
      "createdAt",
    ];
    return required.every((key) => typeof record[key] === "string" || typeof record[key] === "number");
  }

  function parseRecord(raw) {
    if (!raw) return null;
    try {
      const record = JSON.parse(raw);
      if (record.version !== 1 || !isValidRecord(record)) return null;
      return record;
    } catch {
      return null;
    }
  }

  function persistApplication(record) {
    const serialized = JSON.stringify(record);
    let localSaved = false;
    let cookieSaved = false;

    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
      localSaved = window.localStorage.getItem(STORAGE_KEY) === serialized;
    } catch {
      localSaved = false;
    }

    try {
      setCookie(COOKIE_KEY, serialized, COOKIE_DAYS);
      cookieSaved = getCookie(COOKIE_KEY) === serialized;
    } catch {
      cookieSaved = false;
    }

    return localSaved || cookieSaved;
  }

  function loadApplication() {
    let localRecord = null;
    try {
      localRecord = parseRecord(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      localRecord = null;
    }
    if (localRecord) return localRecord;

    try {
      return parseRecord(getCookie(COOKIE_KEY));
    } catch {
      return null;
    }
  }

  function clearStoredApplication() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage can be unavailable in private contexts */
    }
    try {
      deleteCookie(COOKIE_KEY);
    } catch {
      /* cookie can be unavailable on file:// */
    }
  }

  /* ── Lottery application ───────────────────────────────────── */
  const form = $("#lotteryForm");
  const formView = $("#formView");
  const resultView = $("#resultView");
  const drawOverlay = $("#drawOverlay");
  const drawCopy = $("#drawCopy");
  const submitButton = $("#submitButton");
  const fullName = $("#fullName");
  const documentId = $("#documentId");
  const documentDerived = $("#documentDerived");
  const phone = $("#phone");
  const personCategory = $("#personCategory");
  const city = $("#city");
  const consent = $("#consent");
  const weightRate = $("#weightRate");
  const weightAge = $("#weightAge");
  const weightCategory = $("#weightCategory");
  const weightCategoryValue = $("#weightCategoryValue");

  const resultNo = $("#resultNo");
  const resultName = $("#resultName");
  const resultPhone = $("#resultPhone");
  const resultIdMasked = $("#resultIdMasked");
  const resultCategory = $("#resultCategory");
  const resultProfile = $("#resultProfile");
  const resultRate = $("#resultRate");
  const denialRate = $("#denialRate");
  const resultCity = $("#resultCity");
  const resultCityLabel = $("#resultCityLabel");
  const resultBatch = $("#resultBatch");
  const resultBatchLabel = $("#resultBatchLabel");
  const resultUnit = $("#resultUnit");
  const passCode = $("#passCode");
  const passLabel = $("#passLabel");
  const passStrip = $("#passStrip");
  const assignedUnit = $("#assignedUnit");
  const denialPanel = $("#denialPanel");
  const resultKickerLabel = $("#resultKickerLabel");
  const resultTitle = $("#resultTitle");
  const resultSealApproved = $("#resultSealApproved");
  const resultSealDenied = $("#resultSealDenied");
  const resultNoteText = $("#resultNoteText");
  const resultSub = $("#resultSub");
  const cacheState = $("#cacheState");
  const passBarcode = $("#passBarcode");

  let currentApplication = null;
  let isDrawing = false;
  let drawingTimer = null;
  let drawingCopyTimers = [];

  function randomInt(max) {
    if (!Number.isFinite(max) || max <= 0) return 0;
    if (window.crypto?.getRandomValues) {
      const values = new Uint32Array(1);
      window.crypto.getRandomValues(values);
      return values[0] % Math.floor(max);
    }
    return Math.floor(Math.random() * max);
  }

  function normalizeDigits(value) {
    return value.replace(/[０-９]/g, (character) =>
      String.fromCharCode(character.charCodeAt(0) - 0xfee0)
    );
  }

  function normalizePhone(value) {
    return normalizeDigits(value).replace(/[\s-]/g, "").replace(/^\+?86/, "");
  }

  function maskPhone(value) {
    if (!value) return "";
    if (value.length >= 7) return `${value.slice(0, 3)}****${value.slice(-4)}`;
    return value.replace(/.(?=.{2})/g, "*");
  }

  function maskDocument(value) {
    const clean = String(value || "").trim().toUpperCase();
    if (clean.length < 10) return clean.replace(/.(?=.{2})/g, "*");
    return `${clean.slice(0, 6)}${"*".repeat(clean.length - 10)}${clean.slice(-4)}`;
  }

  function deriveAgeFromDocument(value) {
    const clean = String(value || "").trim().toUpperCase();
    if (!/^\d{17}[\dX]$/.test(clean)) return null;

    const year = Number(clean.slice(6, 10));
    const month = Number(clean.slice(10, 12));
    const day = Number(clean.slice(12, 14));
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;

    const birthDate = new Date(year, month - 1, day);
    if (
      birthDate.getFullYear() !== year ||
      birthDate.getMonth() !== month - 1 ||
      birthDate.getDate() !== day
    ) {
      return null;
    }

    const today = new Date();
    if (birthDate > today) return null;

    let age = today.getFullYear() - year;
    const birthdayPending =
      today.getMonth() < month - 1 ||
      (today.getMonth() === month - 1 && today.getDate() < day);
    if (birthdayPending) age -= 1;

    return {
      age,
      birthDate: `${year}-${pad(month)}-${pad(day)}`,
    };
  }

  function selectedOption(select) {
    return select?.selectedOptions?.[0] || null;
  }

  function optionBonus(select) {
    const option = selectedOption(select);
    const bonus = Number(option?.dataset.bonus || 0);
    return Number.isFinite(bonus) ? bonus : 0;
  }

  function optionLabel(select, fallback = "—") {
    const option = selectedOption(select);
    if (!option || !option.value) return fallback;
    return option.textContent.split("·")[0].trim();
  }

  function calculateWeight() {
    const derived = deriveAgeFromDocument(documentId?.value);
    const ageBonus = derived && derived.age >= 18 && derived.age < 50 ? AGE_BONUS : 0;
    const categoryBonus = optionBonus(personCategory);
    const personalRate = Math.min(96, BASE_RATE + ageBonus + categoryBonus);

    return { ageBonus, categoryBonus, personalRate, derived };
  }

  function pickCity(cityKey) {
    if (cityKey !== "auto") return CITIES[cityKey] || null;
    const keys = Object.keys(CITIES);
    return CITIES[keys[randomInt(keys.length)]];
  }

  function createApplication(profile) {
    const selectedCity = pickCity(profile.cityKey);
    const randomDigits = randomInt(10000);
    const queueNo = `${selectedCity.code}·${ROUND}·${pad(randomDigits, 4)}`;
    const { ageBonus, categoryBonus, personalRate } = profile.weight;
    const admitted = randomInt(100) < personalRate;
    const batch = admitted ? ["A", "B", "C"][randomInt(3)] : "";
    const zone = selectedCity.zones[randomInt(selectedCity.zones.length)];
    const floor = randomInt(24) + 4;
    const unit = admitted ? randomInt(240) + 1 : 0;
    const pass = `${admitted ? "UEG-DC" : "UEG-LOT"}-${ROUND}-${selectedCity.code}-${pad(randomDigits, 4)}`;

    return {
      version: 1,
      round: ROUND,
      outcome: admitted ? "admitted" : "not-selected",
      name: profile.name,
      phoneMasked: maskPhone(profile.normalizedPhone),
      documentMasked: maskDocument(profile.document),
      age: profile.age,
      category: profile.categoryLabel,
      personalRate,
      ageBonus,
      categoryBonus,
      cityName: selectedCity.name,
      cityArea: selectedCity.area,
      queueNo,
      batch,
      unit: admitted ? `${zone}-${pad(floor, 2)}-${pad(unit, 3)}` : "",
      passCode: pass,
      createdAt: new Date().toISOString(),
    };
  }

  function setFieldError(fieldName, message) {
    const field = $(`[data-field="${fieldName}"]`);
    const input = {
      name: fullName,
      document: documentId,
      phone,
      category: personCategory,
      city,
      consent,
    }[fieldName];
    const error = {
      name: $("#nameError"),
      document: $("#documentError"),
      phone: $("#phoneError"),
      category: $("#categoryError"),
      city: $("#cityError"),
      consent: $("#consentError"),
    }[fieldName];

    if (error) error.textContent = message || "";
    if (field) field.classList.toggle("has-error", Boolean(message));
    if (input) {
      if (message) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
  }

  function clearAllErrors() {
    ["name", "document", "phone", "category", "city", "consent"].forEach((field) =>
      setFieldError(field, "")
    );
  }

  function validateForm() {
    clearAllErrors();
    let firstInvalid = null;

    const name = fullName.value.trim().replace(/\s+/g, " ");
    const nameLength = Array.from(name).length;
    if (nameLength < 2) {
      setFieldError("name", "请输入至少 2 个字符的姓名。");
      firstInvalid ||= fullName;
    } else if (nameLength > 20) {
      setFieldError("name", "姓名不能超过 20 个字符。");
      firstInvalid ||= fullName;
    } else if (!/^[\p{L}\p{M}·•.\-\s'’]+$/u.test(name)) {
      setFieldError("name", "姓名仅支持文字、空格、点或间隔号。");
      firstInvalid ||= fullName;
    }

    const documentNumber = documentId.value.trim().toUpperCase();
    let derived = null;
    if (!/^\d{17}[\dX]$/.test(documentNumber)) {
      setFieldError("document", "请输入有效的 18 位身份证号，末位可为 X。");
      firstInvalid ||= documentId;
    } else {
      derived = deriveAgeFromDocument(documentNumber);
      if (!derived) {
        setFieldError("document", "身份证号中的出生日期无效。");
        firstInvalid ||= documentId;
      } else if (derived.age < 18 || derived.age > 120) {
        setFieldError("document", "身份证号显示年龄不在 18–120 岁登记范围内。");
        firstInvalid ||= documentId;
      }
    }

    const normalizedPhone = normalizePhone(phone.value);
    if (!/^1[3-9]\d{9}$/.test(normalizedPhone)) {
      setFieldError("phone", "请输入有效的 11 位中国大陆手机号码。");
      firstInvalid ||= phone;
    }

    if (!personCategory.value) {
      setFieldError("category", "请选择人员类别。");
      firstInvalid ||= personCategory;
    }

    if (!city.value || (city.value !== "auto" && !CITIES[city.value])) {
      setFieldError("city", "请选择一个意向地下城。");
      firstInvalid ||= city;
    }

    if (!consent.checked) {
      setFieldError("consent", "请确认信息真实有效后再提交。");
      firstInvalid ||= consent;
    }

    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: false });
      return null;
    }

    return {
      name,
      document: documentNumber,
      normalizedPhone,
      age: derived?.age ?? null,
      categoryLabel: optionLabel(personCategory),
      cityKey: city.value,
      weight: calculateWeight(),
    };
  }

  function updateWeightPreview() {
    if (!weightRate) return;

    const weight = calculateWeight();
    weightRate.textContent = String(weight.personalRate);
    weightAge?.classList.toggle("is-active", weight.ageBonus > 0);
    weightCategory?.classList.toggle("is-active", weight.categoryBonus > 0);
    if (weightCategoryValue) {
      weightCategoryValue.textContent = `+${weight.categoryBonus}%`;
    }
  }

  function updateDocumentDerived() {
    if (!documentDerived) return;

    const derived = deriveAgeFromDocument(documentId?.value);
    if (!derived) {
      documentDerived.hidden = true;
      documentDerived.textContent = "";
      documentDerived.classList.remove("is-warning");
      return;
    }

    const inRange = derived.age >= 18 && derived.age <= 120;
    const ageNote =
      !inRange ? " · 不在登记年龄范围" : derived.age < 50 ? " · 年龄权重生效" : "";
    documentDerived.hidden = false;
    documentDerived.textContent = `出生日期 ${derived.birthDate} · 年龄 ${derived.age} 岁${ageNote}`;
    documentDerived.classList.toggle("is-warning", !inRange);
  }

  function createBarcode(value) {
    if (!passBarcode) return;
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }

    let state = hash >>> 0;
    const next = () => {
      state += 0x6d2b79f5;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const fragment = document.createDocumentFragment();
    const widths = [1, 1, 2, 2, 3, 1, 2];
    for (let index = 0; index < 35; index += 1) {
      const bar = document.createElement("i");
      const barWidth = widths[Math.floor(next() * widths.length)];
      const barHeight = 42 + Math.floor(next() * 59);
      bar.style.width = `${barWidth}px`;
      bar.style.height = `${barHeight}%`;
      if (next() > 0.84) bar.style.opacity = "0.4";
      fragment.appendChild(bar);
    }
    passBarcode.replaceChildren(fragment);
  }

  function setResultLoading(active) {
    isDrawing = active;
    submitButton.setAttribute("aria-busy", String(active));
    formView.inert = active;
    drawOverlay.hidden = !active;
    if (active) {
      drawOverlay.setAttribute("aria-live", "polite");
      drawOverlay.setAttribute("tabindex", "-1");
      drawOverlay.focus({ preventScroll: true });
    } else {
      drawOverlay.removeAttribute("aria-live");
      drawOverlay.removeAttribute("tabindex");
    }
  }

  function renderResult(application, { restored = false, saved = true } = {}) {
    const admitted = application.outcome !== "not-selected";

    formView.hidden = true;
    resultView.hidden = false;
    resultView.classList.toggle("is-denied", !admitted);
    resultView.setAttribute(
      "aria-label",
      admitted ? "地下城入住抽号结果：已中签" : "地下城入住抽号结果：未中签"
    );

    resultNo.textContent = application.queueNo;
    resultName.textContent = application.name;
    resultPhone.textContent = application.phoneMasked;
    resultIdMasked.textContent = application.documentMasked || "—";
    resultCategory.textContent = application.category || "—";
    resultCity.textContent = `${application.cityName} · ${application.cityArea}`;
    passCode.textContent = application.passCode;

    const profileParts = [];
    if (Number.isFinite(Number(application.age))) profileParts.push(`年龄 ${application.age} 岁`);
    resultProfile.textContent = profileParts.length ? profileParts.join(" · ") : "历史登记记录";

    const storedRate = Number(application.personalRate);
    const rateLabel = Number.isFinite(storedRate) && storedRate > 0 ? `${storedRate}%` : "—";
    resultRate.textContent = rateLabel;
    denialRate.textContent = rateLabel;

    resultSealApproved.hidden = !admitted;
    resultSealDenied.hidden = admitted;
    assignedUnit.hidden = !admitted;
    passStrip.hidden = !admitted;
    denialPanel.hidden = admitted;

    if (admitted) {
      resultKickerLabel.textContent = "REGISTRATION COMPLETE";
      resultTitle.textContent = "入住资格已确认";
      resultSub.textContent = restored
        ? "已从本机缓存恢复上次登记结果。你已获得本轮入住资格。"
        : "本轮已按资格权重完成抽取，以下为你的预分配信息。";
      resultCityLabel.textContent = "分配地下城";
      resultBatchLabel.textContent = "入住批次";
      resultBatch.textContent = `第 ${application.round} 轮 · ${application.batch} 批次`;
      resultUnit.textContent = application.unit;
      passLabel.textContent = "UEG · DIGITAL PASS";
      resultNoteText.textContent = "请于 72 小时内完成身份核验";
      printButton.textContent = "打印入住凭证";
      copyButton.textContent = "复制凭证编号";
      createBarcode(application.passCode);
    } else {
      resultKickerLabel.textContent = "LOTTERY COMPLETE · NOT SELECTED";
      resultTitle.textContent = "本轮未中签";
      resultSub.textContent = restored
        ? "已从本机缓存恢复上次抽签结果。本轮未获得入住资格。"
        : "本轮已按资格权重完成抽取。很遗憾，你未获得本轮地下城入住资格。";
      resultCityLabel.textContent = "意向地下城";
      resultBatchLabel.textContent = "抽签结果";
      resultBatch.textContent = `第 ${application.round} 轮 · 未中签`;
      resultNoteText.textContent = "请关注全球公报获取下一轮开放信息";
      printButton.textContent = "打印结果通知";
      copyButton.textContent = "复制抽签编号";
    }

    cacheState.textContent = restored ? "已从本机缓存恢复" : saved ? "已保存至本机缓存" : "本机缓存不可用";
    if (!saved && !restored) cacheState.classList.add("is-warning");
    else cacheState.classList.remove("is-warning");

    requestAnimationFrame(() => {
      resultView.focus({ preventScroll: true });
    });
  }

  function resetApplicationCard() {
    resultView.hidden = true;
    formView.hidden = false;
    formView.inert = false;
    drawOverlay.hidden = true;
    form.reset();
    clearAllErrors();
    updateDocumentDerived();
    updateWeightPreview();
    setResultLoading(false);
    fullName.focus({ preventScroll: true });
  }

  function generateApplication(event) {
    event.preventDefault();
    if (isDrawing) return;

    const validated = validateForm();
    if (!validated) return;

    setResultLoading(true);
    drawCopy.textContent = "接入人口登记节点 · 校验身份信息";

    drawingCopyTimers = [
      window.setTimeout(() => {
        drawCopy.textContent = "正在按资格权重生成随机序列";
      }, 460),
      window.setTimeout(() => {
        drawCopy.textContent = "正在写入本机凭证 · 请勿关闭页面";
      }, 980),
    ];

    const duration = reduceMotion ? 260 : 1580;
    drawingTimer = window.setTimeout(() => {
      const application = createApplication(validated);
      const saved = persistApplication(application);
      currentApplication = application;

      // Do not leave raw phone or ID numbers in the hidden form DOM.
      form.reset();
      clearAllErrors();
      updateDocumentDerived();
      updateWeightPreview();
      setResultLoading(false);
      renderResult(application, { saved });
      resultView.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "nearest",
      });
    }, duration);
  }

  /* form listeners */
  if (form) form.addEventListener("submit", generateApplication);

  [
    [fullName, "name"],
    [documentId, "document"],
    [phone, "phone"],
    [personCategory, "category"],
    [city, "city"],
    [consent, "consent"],
  ].forEach(([element, field]) => {
    if (!element) return;
    const clear = () => {
      if (element.getAttribute("aria-invalid") === "true") setFieldError(field, "");
    };
    element.addEventListener("input", clear);
    element.addEventListener("change", clear);
  });

  if (personCategory) {
    personCategory.addEventListener("input", updateWeightPreview);
    personCategory.addEventListener("change", updateWeightPreview);
  }

  if (documentId) {
    documentId.addEventListener("input", () => {
      const cleaned = documentId.value.toUpperCase().replace(/[^0-9X]/g, "").slice(0, 18);
      if (documentId.value !== cleaned) documentId.value = cleaned;
      updateDocumentDerived();
      updateWeightPreview();
    });
  }

  if (phone) {
    phone.addEventListener("input", () => {
      const cleaned = normalizeDigits(phone.value).replace(/[^\d+\-\s]/g, "");
      if (phone.value !== cleaned) phone.value = cleaned;
    });
  }

  updateDocumentDerived();
  updateWeightPreview();

  /* ── Result actions ────────────────────────────────────────── */
  const printButton = $("#printButton");
  const copyButton = $("#copyButton");
  const clearButton = $("#clearButton");
  const confirmDialog = $("#confirmDialog");
  const confirmCancel = $("#confirmCancel");
  const confirmAccept = $("#confirmAccept");
  const toast = $("#toast");
  let toastTimer = 0;

  function showToast(message) {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  async function copyText(value) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      try {
        const helper = document.createElement("textarea");
        helper.value = value;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.left = "-9999px";
        helper.style.top = "0";
        document.body.appendChild(helper);
        helper.select();
        const copied = document.execCommand("copy");
        helper.remove();
        return copied;
      } catch {
        return false;
      }
    }
  }

  if (printButton) {
    printButton.addEventListener("click", () => {
      if (!currentApplication) return;
      window.print();
    });
  }

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      if (!currentApplication) return;
      const admitted = currentApplication.outcome !== "not-selected";
      const copied = await copyText(admitted ? currentApplication.passCode : currentApplication.queueNo);
      showToast(
        copied
          ? admitted
            ? "凭证编号已复制"
            : "抽签编号已复制"
          : "复制失败，请手动选择编号"
      );
    });
  }

  if (confirmDialog) {
    bindBackdropClose(confirmDialog);

    confirmCancel?.addEventListener("click", () => confirmDialog.close());

    clearButton?.addEventListener("click", () => {
      if (!currentApplication) return;
      openModal(confirmDialog);
      confirmAccept?.focus({ preventScroll: true });
    });

    confirmAccept?.addEventListener("click", () => {
      clearStoredApplication();
      currentApplication = null;
      confirmDialog.close();
      resetApplicationCard();
      showToast("本机登记记录已清除");
    });
  }

  /* ── Restore last application ──────────────────────────────── */
  const restoredApplication = loadApplication();
  if (restoredApplication) {
    currentApplication = restoredApplication;
    setResultLoading(false);
    renderResult(restoredApplication, { restored: true, saved: true });
  }

  /* Keep the modal state sane when navigating back/forward */
  window.addEventListener("pageshow", () => {
    if (!newsDialog?.open && !confirmDialog?.open && !disclaimerDialog?.open) {
      body.classList.remove("modal-open");
    }
  });
})();
