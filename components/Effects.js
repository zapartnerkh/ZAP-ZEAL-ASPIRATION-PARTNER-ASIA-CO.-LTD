"use client";
import { useEffect } from "react";
import site from "../lib/site.json";

const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "2560a11b-0545-405b-8d7a-5f9ed088c434";
const PAUSE = { ja: ["Ⅱ 一時停止", "▶ 再生"], en: ["Ⅱ Pause", "▶ Play"], zh: ["Ⅱ 暂停", "▶ 播放"] };

// Re-attaches the draft's small interactions (hero reel, reveal animations, tour details, form posting).
export default function Effects({ locale, slug }) {
  useEffect(() => {
    const cleanups = [];
    const body = document.body;
    body.classList.toggle("service-information-active", slug === "service-information");
    body.classList.toggle("pricing-view-active", slug === "service-japan");
    body.classList.toggle("about-view-active", slug === "why-foundation" || slug === "our-team");
    cleanups.push(() => body.classList.remove("service-information-active", "pricing-view-active", "about-view-active"));

    // Reveal the Japan service pricing panel as it enters the viewport.
    const pricingPanels = [...document.querySelectorAll(".pricing-motion-panel")];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (pricingPanels.length) {
      if (reduceMotion || !("IntersectionObserver" in window)) {
        pricingPanels.forEach((panel) => panel.classList.add("pricing-motion-in"));
      } else {
        const pricingObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("pricing-motion-in");
            observer.unobserve(entry.target);
          });
        }, { threshold: 0.16, rootMargin: "0px 0px -4% 0px" });
        pricingPanels.forEach((panel) => pricingObserver.observe(panel));
        cleanups.push(() => pricingObserver.disconnect());
      }
    }

    // hero reel (home): matches each of the 5 chapters to its dedicated video and advances when the video finishes
    const slides = [...document.querySelectorAll("[data-slide]")];
    const btns = [...document.querySelectorAll("[data-chapter]")];
    const chapters = site.chapters[locale] || [];
    if (btns.length && slides.length && chapters.length) {
      let cur = 0, paused = false;
      const sub = document.getElementById("hero-chapter-sub"), title = document.getElementById("hero-dynamic-title"), desc = document.getElementById("hero-dynamic-desc");
      const on = ["bg-white", "text-zap-red", "font-bold", "shadow-sm"], off = ["text-white/90", "font-medium"];
      const setChapter = (i) => {
        cur = ((i % chapters.length) + chapters.length) % chapters.length;
        const exact = slides.find((s) => parseInt(s.dataset.slide, 10) === cur);
        const targetSlide = exact || slides[cur % slides.length];
        slides.forEach((s) => {
          const isActive = s === targetSlide;
          s.classList.toggle("active", isActive);
          const v = s.querySelector("video");
          if (!v) return;
          v.muted = true;
          v.defaultMuted = true;
          v.loop = slides.length === 1;
          if (isActive) {
            try { v.currentTime = 0; } catch {}
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        });
        const nextSlide = slides[(cur + 1) % slides.length];
        const nextV = nextSlide?.querySelector("video");
        if (nextV && nextV.preload !== "auto") nextV.preload = "auto";
        btns.forEach((b, k) => { on.forEach((c) => b.classList.toggle(c, k === cur)); off.forEach((c) => b.classList.toggle(c, k !== cur)); });
        const c = chapters[cur]; if (!c) return;
        if (sub && c.sub) sub.textContent = c.sub;
        if (title) title.innerHTML = c.titleHtml;
        if (desc) desc.textContent = c.desc;
      };
      const videoCleanups = slides.map((s) => {
        const v = s.querySelector("video");
        if (!v) return () => {};
        const slideIdx = parseInt(s.dataset.slide, 10);
        const onEnded = () => {
          if (!paused && slideIdx === cur) setChapter((cur + 1) % chapters.length);
        };
        const onError = () => {
          if (!paused && slideIdx === cur) setChapter((cur + 1) % chapters.length);
        };
        v.addEventListener("ended", onEnded);
        v.addEventListener("error", onError);
        return () => {
          v.removeEventListener("ended", onEnded);
          v.removeEventListener("error", onError);
        };
      });
      setChapter(0);
      const btnCleanups = btns.map((b) => {
        const onClick = () => {
          setChapter(parseInt(b.dataset.chapter, 10) || 0);
        };
        b.addEventListener("click", onClick);
        return () => b.removeEventListener("click", onClick);
      });
      const pb = document.getElementById("reel-pause-btn");
      const onPause = () => {
        paused = !paused;
        pb.textContent = PAUSE[locale][paused ? 1 : 0];
        const activeV = slides.find((s) => s.classList.contains("active"))?.querySelector("video");
        if (activeV) {
          if (paused) activeV.pause();
          else activeV.play().catch(() => {});
        }
      };
      if (pb) {
        pb.textContent = PAUSE[locale][0];
        pb.addEventListener("click", onPause);
      }
      cleanups.push(() => {
        videoCleanups.forEach((fn) => fn());
        btnCleanups.forEach((fn) => fn());
        if (pb) pb.removeEventListener("click", onPause);
      });
    } else if (slides.length) {
      slides.forEach((s, k) => {
        const v = s.querySelector("video");
        if (!v) return;
        v.muted = true;
        v.defaultMuted = true;
        if (k === 0) v.play().catch(() => {});
      });
    }

    // reveal-on-scroll (team page)
    const targets = document.querySelectorAll(".team-member-card, .team-section-header, .team-value-item");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); o.unobserve(e.target); } }), { threshold: 0.18 });
      targets.forEach((t) => io.observe(t)); cleanups.push(() => io.disconnect());
    } else targets.forEach((t) => t.classList.add("is-visible"));


    // scroll-in motion (v3): sections and grid items rise in as they enter the screen; big numbers count up
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && "IntersectionObserver" in window) {
      const items = [];
      document.querySelectorAll(".page-view > *").forEach((el, i) => {
        if (el.querySelector("[data-slide]") || (slug === "home" && i === 0)) return;
        items.push(el);
        el.querySelectorAll(":scope .grid > *").forEach((c, k) => { c.style.transitionDelay = Math.min(k, 5) * 80 + "ms"; items.push(c); });
      });
      const io2 = new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("zap-in"); o.unobserve(e.target); } }), { threshold: 0, rootMargin: "0px 0px -8% 0px" });
      items.forEach((el) => { el.classList.add("zap-reveal"); io2.observe(el); });
      cleanups.push(() => io2.disconnect());
      const nums = [...document.querySelectorAll(".page-view *")].filter((el) => el.children.length === 0 && !el.hasAttribute("data-count-to") && /^\s*(\d{1,3}(,\d{3})+|\d{1,3})\+?\s*$/.test(el.textContent) && !/^(19|20)\d\d$/.test(el.textContent.trim()));
      const io3 = new IntersectionObserver((es, o) => es.forEach((e) => {
        if (!e.isIntersecting) return; o.unobserve(e.target);
        const raw = e.target.textContent.trim(), plus = raw.endsWith("+"), end = parseInt(raw.replace(/[^\d]/g, ""), 10), t0 = performance.now();
        const tick = (t) => { const k = Math.min((t - t0) / 1400, 1), v = Math.round(end * (1 - Math.pow(1 - k, 3))); e.target.textContent = v.toLocaleString("en-US") + (plus ? "+" : ""); if (k < 1) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      }), { threshold: 0.6 });
      nums.forEach((el) => io3.observe(el)); cleanups.push(() => io3.disconnect());

      const achievementNums = [...document.querySelectorAll("#zap-about-extra .text-4xl")].filter((el) => el.firstChild && el.firstChild.nodeType === 3 && /^\s*[\d,]+\s*$/.test(el.firstChild.nodeValue));
      if (achievementNums.length) {
        const io4 = new IntersectionObserver((es, o) => es.forEach((e) => {
          if (!e.isIntersecting) return; o.unobserve(e.target);
          const textNode = e.target.firstChild;
          const raw = textNode.nodeValue.trim();
          const useComma = raw.includes(",");
          const end = parseInt(raw.replace(/[^\d]/g, ""), 10);
          const t0 = performance.now();
          const tick = (t) => {
            const k = Math.min((t - t0) / 1400, 1);
            const v = Math.round(end * (1 - Math.pow(1 - k, 3)));
            textNode.nodeValue = useComma ? v.toLocaleString("en-US") : String(v);
            if (k < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }), { threshold: 0.3 });
        achievementNums.forEach((el) => io4.observe(el));
        cleanups.push(() => io4.disconnect());
      }

      // Data-driven count-up numbers (e.g. Service Highlights ¥8,000 / 2,000 / 6 / 24)
      const countEls = [...document.querySelectorAll("[data-count-to]")];
      if (countEls.length) {
        const io5 = new IntersectionObserver((es, o) => es.forEach((e) => {
          if (!e.isIntersecting) return;
          o.unobserve(e.target);
          const el = e.target;
          const end = parseInt(el.dataset.countTo || "0", 10);
          const useComma = el.dataset.countComma === "true";
          if (!Number.isFinite(end)) return;
          const t0 = performance.now();
          const duration = end >= 1000 ? 1350 : 950;
          const tick = (t) => {
            const k = Math.min((t - t0) / duration, 1);
            const v = Math.round(end * (1 - Math.pow(1 - k, 4)));
            el.textContent = useComma ? v.toLocaleString("en-US") : String(v);
            if (k < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }), { threshold: 0.25 });
        countEls.forEach((el) => io5.observe(el));
        cleanups.push(() => io5.disconnect());
      }

      // Automatic highlight spotlight cycle for Service Highlights cards
      document.querySelectorAll(".service-highlights-grid").forEach((grid) => {
        const cards = [...grid.querySelectorAll(".service-highlight-card")];
        if (cards.length < 2) return;
        let activeIdx = 0;
        let paused = false;
        let cycleTimer = null;
        const setActive = (idx) => {
          activeIdx = idx;
          cards.forEach((card, i) => card.classList.toggle("is-featured", i === idx));
        };
        const startCycle = () => {
          if (cycleTimer) return;
          setActive(0);
          cycleTimer = setInterval(() => {
            if (!paused) setActive((activeIdx + 1) % cards.length);
          }, 2800);
        };
        const ioGrid = new IntersectionObserver((es, o) => {
          if (es.some((e) => e.isIntersecting)) {
            startCycle();
            o.disconnect();
          }
        }, { threshold: 0.2 });
        ioGrid.observe(grid);
        const listeners = cards.map((card, i) => {
          const onEnter = () => { paused = true; setActive(i); };
          const onLeave = () => { paused = false; };
          card.addEventListener("mouseenter", onEnter);
          card.addEventListener("mouseleave", onLeave);
          card.addEventListener("focusin", onEnter);
          card.addEventListener("focusout", onLeave);
          return () => {
            card.removeEventListener("mouseenter", onEnter);
            card.removeEventListener("mouseleave", onLeave);
            card.removeEventListener("focusin", onEnter);
            card.removeEventListener("focusout", onLeave);
          };
        });
        cleanups.push(() => {
          ioGrid.disconnect();
          if (cycleTimer) clearInterval(cycleTimer);
          listeners.forEach((fn) => fn());
        });
      });
    }

    // tour detail toggles
    document.querySelectorAll("[data-tour-details]").forEach((b) => b.addEventListener("click", () => {
      const d = b.closest(".p-6")?.querySelector(".tour-extra"); if (!d) return;
      const opening = d.classList.contains("hidden"); d.classList.toggle("hidden", !opening); b.setAttribute("aria-expanded", String(opening));
    }));

    // temple tour galleries: progressively reveal extra photos and open each photo in the viewer
    const galleries = [...document.querySelectorAll(".tour-temple-gallery")];
    galleries.forEach((gallery, galleryIndex) => {
      const photos = [...gallery.querySelectorAll("img")];
      let galleryColumn = gallery.closest(".tour-detail-gallery-column");
      let createdGalleryColumn = false;
      let originalParent = null;
      let originalNextSibling = null;
      const originalGalleryId = gallery.id;

      if (photos.length > 3) {
        gallery.classList.add("tour-temple-gallery--progressive");
        if (!gallery.id) gallery.id = `tour-photo-gallery-${galleryIndex + 1}`;

        if (!galleryColumn) {
          originalParent = gallery.parentElement;
          originalNextSibling = gallery.nextSibling;
          galleryColumn = document.createElement("div");
          galleryColumn.className = "tour-detail-gallery-column";
          originalParent.insertBefore(galleryColumn, gallery);
          galleryColumn.appendChild(gallery);
          createdGalleryColumn = true;
        }

        let fullViewBtn = galleryColumn.querySelector(".gallery-full-view-btn");
        let createdFullViewBtn = false;
        const labels = ({
          en: [`View all ${photos.length} photos`, "Show fewer photos"],
          ja: [`写真をすべて表示（${photos.length}枚）`, "写真を折りたたむ"],
          zh: [`查看全部 ${photos.length} 张照片`, "收起照片"],
        })[locale] || [`View all ${photos.length} photos`, "Show fewer photos"];

        if (!fullViewBtn) {
          fullViewBtn = document.createElement("button");
          fullViewBtn.type = "button";
          fullViewBtn.className = "gallery-full-view-btn";
          fullViewBtn.dataset.labelCollapsed = labels[0];
          fullViewBtn.dataset.labelExpanded = labels[1];
          fullViewBtn.textContent = labels[0];
          fullViewBtn.setAttribute("aria-expanded", "false");
          fullViewBtn.setAttribute("aria-controls", gallery.id);
          fullViewBtn.id = `${gallery.id}-toggle`;
          galleryColumn.appendChild(fullViewBtn);
          createdFullViewBtn = true;
        }

        const collapsedLabel = fullViewBtn.dataset.labelCollapsed || labels[0];
        const expandedLabel = fullViewBtn.dataset.labelExpanded || labels[1];
        const onFullViewClick = () => {
          const expanded = gallery.classList.toggle("gallery-expanded");
          fullViewBtn.setAttribute("aria-expanded", String(expanded));
          fullViewBtn.textContent = expanded ? expandedLabel : collapsedLabel;
        };
        fullViewBtn.addEventListener("click", onFullViewClick);

        cleanups.push(() => {
          fullViewBtn.removeEventListener("click", onFullViewClick);
          if (createdFullViewBtn) fullViewBtn.remove();
          gallery.classList.remove("gallery-expanded", "tour-temple-gallery--progressive");
          if (originalGalleryId) gallery.id = originalGalleryId;
          else gallery.removeAttribute("id");
          if (createdGalleryColumn) {
            originalParent.insertBefore(gallery, originalNextSibling);
            galleryColumn.remove();
          }
        });
      }

      const viewer = document.createElement("div");
      viewer.className = "tour-photo-viewer";
      viewer.hidden = true;
      viewer.setAttribute("role", "dialog");
      viewer.setAttribute("aria-modal", "true");
      viewer.setAttribute("aria-label", ({ en: "Tour photo viewer", ja: "ツアー写真ビューア", zh: "旅游照片查看器" })[locale] || "Tour photo viewer");
      viewer.innerHTML = '<button class="tour-photo-viewer__close" type="button" aria-label="Close image">×</button><button class="tour-photo-viewer__prev" type="button" aria-label="Previous image">‹</button><img alt=""/><button class="tour-photo-viewer__next" type="button" aria-label="Next image">›</button><p class="tour-photo-viewer__count" aria-live="polite"></p><a class="tour-photo-viewer__credit" target="_blank" rel="noopener noreferrer" hidden></a>';
      const viewImage = viewer.querySelector("img");
      const counter = viewer.querySelector(".tour-photo-viewer__count");
      const photoCredit = viewer.querySelector(".tour-photo-viewer__credit");
      const closeButton = viewer.querySelector(".tour-photo-viewer__close");
      const previousButton = viewer.querySelector(".tour-photo-viewer__prev");
      const nextButton = viewer.querySelector(".tour-photo-viewer__next");
      const labels = ({ en: ["Close image", "Previous image", "Next image"], ja: ["画像を閉じる", "前の画像", "次の画像"], zh: ["关闭图片", "上一张图片", "下一张图片"] })[locale] || ["Close image", "Previous image", "Next image"];
      [closeButton, previousButton, nextButton].forEach((button, index) => button.setAttribute("aria-label", labels[index]));
      let current = 0;
      let opener = null;
      const show = (index) => {
        current = (index + photos.length) % photos.length;
        const photo = photos[current];
        viewImage.src = photo.currentSrc || photo.src;
        viewImage.alt = photo.alt;
        counter.textContent = `${current + 1} / ${photos.length}`;
        photoCredit.href = photo.dataset.creditHref || "";
        photoCredit.textContent = photo.dataset.credit || "";
        photoCredit.hidden = !photo.dataset.credit;
      };
      const open = (index) => {
        opener = photos[index];
        show(index);
        viewer.hidden = false;
        document.body.classList.add("tour-photo-viewer-open");
        closeButton.focus();
      };
      const close = () => {
        viewer.hidden = true;
        document.body.classList.remove("tour-photo-viewer-open");
        opener?.focus();
      };
      const onKey = (event) => {
        if (viewer.hidden) return;
        if (event.key === "Escape") close();
        if (event.key === "ArrowLeft") show(current - 1);
        if (event.key === "ArrowRight") show(current + 1);
      };
      const photoHandlers = photos.map((photo, index) => {
        photo.tabIndex = 0;
        photo.setAttribute("role", "button");
        const fullScreenLabel = locale === "zh" ? "查看大图" : locale === "ja" ? "拡大表示" : "View full screen";
        photo.setAttribute("aria-label", `${photo.alt} — ${fullScreenLabel}`);
        const onClick = () => open(index);
        const onPhotoKey = (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(index); } };
        photo.addEventListener("click", onClick);
        photo.addEventListener("keydown", onPhotoKey);
        return () => { photo.removeEventListener("click", onClick); photo.removeEventListener("keydown", onPhotoKey); photo.removeAttribute("tabindex"); photo.removeAttribute("role"); photo.removeAttribute("aria-label"); };
      });
      closeButton.addEventListener("click", close);
      previousButton.addEventListener("click", () => show(current - 1));
      nextButton.addEventListener("click", () => show(current + 1));
      viewer.addEventListener("click", (event) => { if (event.target === viewer) close(); });
      document.addEventListener("keydown", onKey);
      document.body.appendChild(viewer);
      cleanups.push(() => {
        photoHandlers.forEach((cleanup) => cleanup());
        document.removeEventListener("keydown", onKey);
        viewer.remove();
        document.body.classList.remove("tour-photo-viewer-open");
      });
    });

    // tour "view details" toggles on the generated tour cards (event delegation)
    const onDetailsClick = (e) => {
      const sgBtn = e.target.closest("[data-sg-details]");
      if (sgBtn) {
        const x = sgBtn.closest(".zap-sg-panel")?.querySelector(".zap-sg-extra");
        if (!x) return;
        const open = x.classList.contains("hidden");
        x.classList.toggle("hidden", !open);
        sgBtn.setAttribute("aria-expanded", String(open));
        return;
      }
      const tourBtn = e.target.closest("[data-tour-details]");
      if (tourBtn) {
        const d = tourBtn.closest(".p-6")?.querySelector(".tour-extra");
        if (!d) return;
        const opening = d.classList.contains("hidden");
        d.classList.toggle("hidden", !opening);
        tourBtn.setAttribute("aria-expanded", String(opening));
      }
    };
    document.addEventListener("click", onDetailsClick);
    cleanups.push(() => document.removeEventListener("click", onDetailsClick));

    // service-tours page: live search + region + type filter bar (persists across View Details -> Back)
    const TOUR_FILTER_KEY = "zap_tour_filter";
    const tourSearch = document.getElementById("tour-filter-search");
    const tourRegion = document.getElementById("tour-filter-region");
    const tourType = document.getElementById("tour-filter-type");
    if (tourSearch && tourRegion && tourType) {
      const tourSections = [
        { el: document.getElementById("siem-reap-shared"), region: "siem-reap" },
        { el: document.getElementById("siem-reap-private"), region: "siem-reap" },
        { el: document.getElementById("phnom-penh-tours"), region: "phnom-penh" },
        { el: document.getElementById("koh-rong-tours"), region: "south-coast" },
      ].filter((s) => s.el);
      const emptyBox = document.getElementById("tour-filter-empty");
      const resetBtn = document.getElementById("tour-filter-reset");

      const classifyTypes = (card, sectionEl) => {
        if (sectionEl.id === "siem-reap-shared") return ["shared"];
        if (sectionEl.id === "siem-reap-private") return ["private"];
        if (sectionEl.id === "phnom-penh-tours" || sectionEl.id === "koh-rong-tours") return ["shared", "private"];
        return ["private"];
      };

      const syncFilterState = (q, region, type) => {
        const hasFilter = Boolean(q || region !== "all" || type !== "all");
        try {
          if (hasFilter) sessionStorage.setItem(TOUR_FILTER_KEY, JSON.stringify({ q, region, type }));
          else sessionStorage.removeItem(TOUR_FILTER_KEY);
        } catch {}
        try {
          const url = new URL(window.location.href);
          if (q) url.searchParams.set("q", q); else url.searchParams.delete("q");
          if (region !== "all") url.searchParams.set("region", region); else url.searchParams.delete("region");
          if (type !== "all") url.searchParams.set("type", type); else url.searchParams.delete("type");
          const next = url.pathname + (url.search || "") + (url.hash || "");
          window.history.replaceState(null, "", next);
        } catch {}
      };

      const applyTourFilters = (persist = true) => {
        const rawQ = (tourSearch.value || "").trim();
        const q = rawQ.toLowerCase();
        const region = tourRegion.value || "all";
        const type = tourType.value || "all";
        let totalVisible = 0;

        tourSections.forEach(({ el, region: secRegion }) => {
          const cards = [...el.querySelectorAll(".zap-tour-card")];
          let secVisible = 0;
          cards.forEach((card) => {
            const regionMatch = region === "all" || secRegion === region;
            const types = classifyTypes(card, el);
            const typeMatch = type === "all" || types.includes(type);
            const text = ((card.textContent || "") + " " + (card.querySelector("[data-nav]")?.getAttribute("data-nav") || "")).toLowerCase();
            const searchMatch = !q || text.includes(q);
            const show = regionMatch && typeMatch && searchMatch;
            card.classList.toggle("hidden", !show);
            card.style.display = show ? "" : "none";
            if (show) { secVisible += 1; totalVisible += 1; }
          });
          el.classList.toggle("hidden", secVisible === 0);
          el.style.display = secVisible === 0 ? "none" : "";
        });

        if (emptyBox) emptyBox.classList.toggle("hidden", totalVisible > 0);
        if (persist) syncFilterState(rawQ, region, type);
      };

      const resetTourFilters = () => {
        tourSearch.value = "";
        tourRegion.value = "all";
        tourType.value = "all";
        applyTourFilters(true);
      };

      // Restore filters from URL query params (used by "Back to tours" & browser Back)
      const params = new URLSearchParams(window.location.search);
      const initQ = params.get("q") || "";
      const initRegion = params.get("region") || "all";
      const initType = params.get("type") || "all";
      if (initQ || initRegion !== "all" || initType !== "all") {
        tourSearch.value = initQ;
        if ([...tourRegion.options].some((o) => o.value === initRegion)) tourRegion.value = initRegion;
        if ([...tourType.options].some((o) => o.value === initType)) tourType.value = initType;
        applyTourFilters(true);
        if (window.location.hash === "#tours-experiences-bar") {
          setTimeout(() => {
            document.getElementById("tours-experiences-bar")?.scrollIntoView({ behavior: "auto", block: "start" });
          }, 60);
        }
      } else {
        try { sessionStorage.removeItem(TOUR_FILTER_KEY); } catch {}
      }

      const onFilterInput = () => applyTourFilters(true);
      tourSearch.addEventListener("input", onFilterInput);
      tourRegion.addEventListener("change", onFilterInput);
      tourType.addEventListener("change", onFilterInput);
      if (resetBtn) resetBtn.addEventListener("click", resetTourFilters);

      const quickLinks = [...document.querySelectorAll('#view-service-tours a[href^="#"]')];
      const onQuickJump = (e) => {
        const href = e.currentTarget.getAttribute("href");
        if (href === "#siem-reap-shared") {
          e.preventDefault();
          tourSearch.value = "";
          tourRegion.value = "siem-reap";
          tourType.value = "shared";
          applyTourFilters(true);
          document.getElementById("tours-experiences-bar")?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (href === "#siem-reap-private") {
          e.preventDefault();
          tourSearch.value = "";
          tourRegion.value = "siem-reap";
          tourType.value = "private";
          applyTourFilters(true);
          document.getElementById("tours-experiences-bar")?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (href === "#phnom-penh-tours") {
          e.preventDefault();
          tourSearch.value = "";
          tourRegion.value = "phnom-penh";
          tourType.value = "all";
          applyTourFilters(true);
          document.getElementById("tours-experiences-bar")?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (href === "#koh-rong-tours") {
          e.preventDefault();
          tourSearch.value = "";
          tourRegion.value = "south-coast";
          tourType.value = "all";
          applyTourFilters(true);
          document.getElementById("tours-experiences-bar")?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (tourSearch.value || tourRegion.value !== "all" || tourType.value !== "all") {
          resetTourFilters();
        }
      };
      quickLinks.forEach((a) => a.addEventListener("click", onQuickJump));

      cleanups.push(() => {
        tourSearch.removeEventListener("input", onFilterInput);
        tourRegion.removeEventListener("change", onFilterInput);
        tourType.removeEventListener("change", onFilterInput);
        if (resetBtn) resetBtn.removeEventListener("click", resetTourFilters);
        quickLinks.forEach((a) => a.removeEventListener("click", onQuickJump));
      });
    }

    // tour detail pages: preserve active service-tours filter on "Back to tours" links
    if (slug && slug.startsWith("tour-")) {
      try {
        const savedRaw = sessionStorage.getItem(TOUR_FILTER_KEY);
        if (savedRaw) {
          const saved = JSON.parse(savedRaw);
          const qs = new URLSearchParams();
          if (saved.q) qs.set("q", saved.q);
          if (saved.region && saved.region !== "all") qs.set("region", saved.region);
          if (saved.type && saved.type !== "all") qs.set("type", saved.type);
          const query = qs.toString();
          if (query) {
            document.querySelectorAll('.tour-detail-topbar a[data-nav="service-tours"], a.tour-booking-card__back[data-nav="service-tours"]').forEach((link) => {
              const base = (link.getAttribute("href") || `/${locale}/service-tours`).split("?")[0].split("#")[0];
              link.setAttribute("href", `${base}?${query}#tours-experiences-bar`);
            });
          }
        }
      } catch {}
    }

    // stays page: country filter chips
    const chips = [...document.querySelectorAll(".zap-stay-filters .zap-chip")];
    if (chips.length) {
      const cards = [...document.querySelectorAll(".zap-stay-card")];
      chips.forEach((c, i) => c.addEventListener("click", () => {
        chips.forEach((o) => o.classList.toggle("on", o === c));
        const key = c.textContent.trim();
        cards.forEach((card) => { const m = card.querySelector(".zap-stay-meta")?.textContent || ""; card.style.display = i === 0 || m.includes(key) ? "" : "none"; });
      }));
    }
    // business network page: country, city & category filter chips
    const bnChips = [...document.querySelectorAll(".zap-bn-filters .zap-chip")];
    if (bnChips.length) {
      const bnCards = [...document.querySelectorAll(".zap-bn-card")];
      bnChips.forEach((c) => c.addEventListener("click", () => {
        bnChips.forEach((o) => {
          const active = o === c;
          o.classList.toggle("on", active);
          o.classList.toggle("bg-zap-red", active);
          o.classList.toggle("text-white", active);
          o.classList.toggle("bg-white", !active);
          o.classList.toggle("text-neutral-700", !active);
        });
        const key = c.dataset.bnFilter || "all";
        bnCards.forEach((card) => {
          const tags = card.dataset.bnTags || "";
          card.style.display = key === "all" || tags.includes(key) ? "" : "none";
        });
      }));
    }
    // business network map: clicking a country goes to the stays page
    document.querySelectorAll(".zap-net-node").forEach((n) => {
      const go = () => { window.location.href = `/${locale}/` + (/partner|パートナー|合作/i.test(n.textContent) ? "partnerships" : "stays"); };
      n.addEventListener("click", go); n.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") go(); });
      n.style.cursor = "pointer";
    });

    // interactive marquee gallery: auto-scrolls smoothly and supports forward/back arrows + drag/swipe
    const marqueeTrack = document.querySelector(".marquee-track");
    if (marqueeTrack && marqueeTrack.parentElement) {
      const outer = marqueeTrack.parentElement;
      outer.classList.add("relative");
      const viewport = document.createElement("div");
      viewport.className = "marquee-viewport";
      outer.insertBefore(viewport, marqueeTrack);
      viewport.appendChild(marqueeTrack);

      const prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "marquee-nav-btn marquee-nav-btn--prev";
      prevBtn.setAttribute("aria-label", ({ en: "Previous slide", ja: "前へ", zh: "上一个" })[locale] || "Previous slide");
      prevBtn.textContent = "‹";

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "marquee-nav-btn marquee-nav-btn--next";
      nextBtn.setAttribute("aria-label", ({ en: "Next slide", ja: "次へ", zh: "下一个" })[locale] || "Next slide");
      nextBtn.textContent = "›";

      outer.appendChild(prevBtn);
      outer.appendChild(nextBtn);

      let paused = false;
      let pauseTimer = null;
      let rafId = 0;
      let dragging = false;
      let startX = 0;
      let startScroll = 0;
      let moved = false;

      const getHalf = () => marqueeTrack.scrollWidth / 2;
      const pauseTemporarily = (ms = 1400) => {
        paused = true;
        clearTimeout(pauseTimer);
        pauseTimer = setTimeout(() => { paused = false; }, ms);
      };

      const stepSlide = (dir) => {
        const half = getHalf();
        const card = marqueeTrack.querySelector(".gallery-link");
        const step = card ? card.offsetWidth + 24 : 360;
        pauseTemporarily();
        if (dir < 0 && viewport.scrollLeft < step) {
          viewport.scrollLeft += half;
        } else if (dir > 0 && viewport.scrollLeft >= half) {
          viewport.scrollLeft -= half;
        }
        viewport.scrollBy({ left: dir * step, behavior: "smooth" });
      };

      const onPrev = () => stepSlide(-1);
      const onNext = () => stepSlide(1);
      prevBtn.addEventListener("click", onPrev);
      nextBtn.addEventListener("click", onNext);

      const onEnter = () => { paused = true; };
      const onLeave = () => { if (!dragging) paused = false; };
      outer.addEventListener("mouseenter", onEnter);
      outer.addEventListener("mouseleave", onLeave);

      const onDown = (e) => {
        if (e.button !== 0) return;
        dragging = true;
        moved = false;
        paused = true;
        startX = e.pageX;
        startScroll = viewport.scrollLeft;
      };
      const onMove = (e) => {
        if (!dragging) return;
        const dx = e.pageX - startX;
        if (Math.abs(dx) > 4) moved = true;
        viewport.scrollLeft = startScroll - dx;
      };
      const onUp = () => {
        if (!dragging) return;
        dragging = false;
        pauseTemporarily(900);
      };
      const onClickCapture = (e) => {
        if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
      };

      viewport.addEventListener("mousedown", onDown);
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
      viewport.addEventListener("click", onClickCapture, true);

      const tick = () => {
        const half = getHalf();
        if (half > 0) {
          if (!paused && !dragging && !reduceMotion) {
            viewport.scrollLeft += 0.65;
          }
          if (viewport.scrollLeft >= half) {
            viewport.scrollLeft -= half;
          } else if (viewport.scrollLeft <= 0 && dragging) {
            viewport.scrollLeft += half;
            startScroll += half;
          }
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);

      cleanups.push(() => {
        cancelAnimationFrame(rafId);
        clearTimeout(pauseTimer);
        prevBtn.removeEventListener("click", onPrev);
        nextBtn.removeEventListener("click", onNext);
        outer.removeEventListener("mouseenter", onEnter);
        outer.removeEventListener("mouseleave", onLeave);
        viewport.removeEventListener("mousedown", onDown);
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        viewport.removeEventListener("click", onClickCapture, true);
        prevBtn.remove();
        nextBtn.remove();
        outer.insertBefore(marqueeTrack, viewport);
        viewport.remove();
        outer.classList.remove("relative");
      });
    }

    // Auto-tag contact links from tour/service pages and pre-select the matching topic on /contact
    const detectTopic = (link, pageSlug) => {
      const ds = (link.dataset.service || "").toLowerCase();
      const txt = (link.textContent || "").toLowerCase();
      if (
        pageSlug === "service-tours" ||
        pageSlug.startsWith("tour-") ||
        link.hasAttribute("data-sg-inquiry") ||
        /tour|zap tours|ツアー|旅游|行程|angkor|siem reap|phnom penh|koh rong|sihanoukville|transfer|guide/.test(ds) ||
        /zap tours|zap ツアー|zap 旅游/.test(txt)
      ) return "tours";
      if (pageSlug === "service-global" || /global|世界|全球/.test(txt)) return "global";
      if (pageSlug === "service-consulting" || /consulting|カンボジア資産|柬埔寨/.test(txt)) return "consulting";
      if (pageSlug === "partnerships" || pageSlug === "business-network" || /partner|提携|合作/.test(txt)) return "partnerships";
      if (pageSlug === "service-japan" || /japan|日本/.test(txt)) return "japan";
      return "";
    };

    if (slug !== "contact") {
      document.querySelectorAll('.page-view a[href$="/contact"]').forEach((link) => {
        const topic = detectTopic(link, slug);
        if (!topic) return;
        const params = new URLSearchParams();
        params.set("topic", topic);
        if (topic === "tours") {
          const cardTitle = link.closest(".tour-card")?.querySelector("h3")?.textContent?.trim();
          const pageTitle = slug.startsWith("tour-") ? document.querySelector(".page-view h1")?.textContent?.trim() : "";
          const tourName = (link.dataset.service || cardTitle || pageTitle || "").trim();
          if (tourName) params.set("tour", tourName);
        }
        link.setAttribute("href", `/${locale}/contact?${params.toString()}`);
      });
    } else {
      const params = new URLSearchParams(window.location.search);
      let topic = (params.get("topic") || "").toLowerCase();
      const serviceParam = (params.get("service") || "").toLowerCase();
      if (!topic && serviceParam) {
        if (/tour|travel|ツアー|旅游/.test(serviceParam)) topic = "tours";
        else if (/partner|business|提携|合作/.test(serviceParam)) topic = "partnerships";
        else if (/global|世界|全球/.test(serviceParam)) topic = "global";
        else if (/cambodia|consult|カンボジア|柬埔寨/.test(serviceParam)) topic = "consulting";
      }
      if (!topic && document.referrer) {
        try {
          const refPath = new URL(document.referrer).pathname;
          if (/\/(service-tours|tour-)/.test(refPath)) topic = "tours";
          else if (/\/service-global/.test(refPath)) topic = "global";
          else if (/\/service-consulting/.test(refPath)) topic = "consulting";
          else if (/\/(partnerships|business-network)/.test(refPath)) topic = "partnerships";
        } catch {}
      }
      const topicIndex = { japan: 0, global: 1, consulting: 2, tours: 3, partnerships: 4 };
      const selectEl = document.getElementById("contact-category");
      if (selectEl && topic in topicIndex && selectEl.options[topicIndex[topic]]) {
        selectEl.selectedIndex = topicIndex[topic];
      }
      const nameEl = document.getElementById("contact-name");
      const emailEl = document.getElementById("contact-email");
      const msgEl = document.getElementById("contact-message");
      if (nameEl && params.get("name") && !nameEl.value) nameEl.value = params.get("name");
      if (emailEl && params.get("email") && !emailEl.value) emailEl.value = params.get("email");
      if (msgEl && !msgEl.value) {
        const presetMsg = params.get("message");
        const tourName = params.get("tour");
        if (presetMsg) {
          msgEl.value = presetMsg;
        } else if (tourName) {
          const templates = {
            en: `Tour: ${tourName}\nPreferred date: \nNumber of guests: `,
            ja: `ご希望のツアー：${tourName}\nご希望日程：\n参加人数：`,
            zh: `咨询行程：${tourName}\n计划出行日期：\n人数：`,
          };
          msgEl.value = templates[locale] || templates.en;
        }
      }
    }

    // Web3Forms free-tier submissions must be sent from the browser.
    const forms = [...document.querySelectorAll("#contact-form, .partner-form")];
    const formCleanups = forms.map((f) => {
      const onSubmit = async (e) => {
        e.preventDefault();
        const btn = f.querySelector('button[type="submit"]');
        const data = Object.fromEntries(new FormData(f));
        data.page = slug;
        data.lang = locale;
        const ok = f.querySelector(".partner-ok") || document.getElementById("contact-success");
        const err = f.querySelector(".partner-err") || document.getElementById("contact-error");
        if (btn) btn.disabled = true;
        try {
          if (data.botcheck) {
            f.reset();
            if (ok) ok.classList.remove("hidden"); else alert("OK");
            if (err) err.classList.add("hidden");
            return;
          }

          const sender = data.name || data.contact_name || data.property_name || "Website Visitor";
          const topic = data.category || "Business Partnership Application";
          const r = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...data,
              access_key: WEB3FORMS_ACCESS_KEY,
              subject: `[ZAP Inquiry] ${topic} — ${sender}`,
              from_name: "ZAP Partner Asia | Inquiry Desk",
              replyto: data.email,
            }),
          });
          const result = await r.json().catch(() => ({}));
          if (!r.ok || result.success !== true) {
            console.error(`[contact] Web3Forms returned ${r.status}`);
            throw new Error("Web3Forms submission failed");
          }

          try {
            const mirror = await fetch("/api/contact", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(data),
            });
            if (!mirror.ok) console.error(`[contact] n8n mirror returned ${mirror.status}`);
          } catch {
            console.error("[contact] n8n mirror request failed");
          }

          f.reset();
          if (ok) ok.classList.remove("hidden"); else alert("OK");
          if (err) err.classList.add("hidden");
        } catch {
          console.error("[contact] Form submission failed");
          if (err) {
            if (!err.textContent.trim()) err.textContent = "Failed to send. Please email info@zapartner-kh.com.";
            err.classList.remove("hidden");
          } else {
            alert("Error");
          }
        } finally {
          if (btn) btn.disabled = false;
        }
      };
      f.addEventListener("submit", onSubmit);
      return () => f.removeEventListener("submit", onSubmit);
    });
    cleanups.push(() => formCleanups.forEach((fn) => fn()));
    return () => cleanups.forEach((c) => c());
  }, [locale, slug]);
  return null;
}
