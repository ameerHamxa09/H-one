(function(){
  "use strict";

  /* ---------------------------------------------------------------------
     Helpers
     --------------------------------------------------------------------- */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const countByCategory = (key) =>
    key === "all" ? SERVICES.length : SERVICES.filter(s => s.category === key).length;

  const body = document.body;
  const currentPage = body.getAttribute("data-page"); // "home" | "about" | "services" | "blog" | "contacts" | "booking"

  /* ---------------------------------------------------------------------
     Nav active state (mirrors current page; links are real hrefs now)
     --------------------------------------------------------------------- */
  $$("[data-nav]").forEach(el => {
    el.classList.toggle("is-active", el.getAttribute("data-nav") === currentPage);
  });

  /* ---------------------------------------------------------------------
     Header style
     Only the Home page sits over a full-bleed hero, so only Home needs the
     transparent-to-solid transition on scroll. Every other page is solid
     from the start (set directly in each page's header class).
     --------------------------------------------------------------------- */
  const header = $("#siteHeader");
  if(currentPage === "home" && header){
    function updateHeaderStyle(){
      const scrolled = window.scrollY > 60;
      header.classList.toggle("is-solid", scrolled);
      header.classList.toggle("is-light", !scrolled);
      header.classList.toggle("is-dark", scrolled);
    }
    window.addEventListener("scroll", updateHeaderStyle, { passive: true });
    updateHeaderStyle();
  }

  /* ---------------------------------------------------------------------
     Mobile nav toggle
     --------------------------------------------------------------------- */
  const navToggle = $("#navToggle");
  const navLinks = $("#navLinks");
  const navScrim = $("#navScrim");

  if(navToggle && navLinks && navScrim){
    /* On mobile the "Book an Appointment" button is hidden from the header,
       so mirror it inside the drawer. */
    if(!navLinks.querySelector(".nav-drawer-cta")){
      const cta = document.createElement("a");
      cta.href = "booking.html";
      cta.className = "nav-drawer-cta btn";
      cta.textContent = "Book an Appointment";
      navLinks.appendChild(cta);
    }

    const openMobileNav = () => {
      navLinks.classList.add("is-open");
      navScrim.classList.add("is-open");
      navToggle.classList.add("is-open");
      if(header) header.classList.add("nav-is-open");
      document.body.classList.add("nav-open");
      navToggle.setAttribute("aria-expanded", "true");
    };
    const closeMobileNav = () => {
      navLinks.classList.remove("is-open");
      navScrim.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      if(header) header.classList.remove("nav-is-open");
      document.body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    };
    navToggle.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      navLinks.classList.contains("is-open") ? closeMobileNav() : openMobileNav();
    });
    navScrim.addEventListener("click", closeMobileNav);
    /* Tapping any link inside the drawer should close it (same-page anchors too) */
    $$("a", navLinks).forEach(link => link.addEventListener("click", closeMobileNav));
    document.addEventListener("keydown", (e) => {
      if(e.key === "Escape") closeMobileNav();
    });
    /* Reset state when resizing back up to desktop */
    window.addEventListener("resize", () => {
      if(window.innerWidth > 760 && navLinks.classList.contains("is-open")) closeMobileNav();
    });
  }

  /* ---------------------------------------------------------------------
     Icons for category tiles / tabs
     --------------------------------------------------------------------- */
  function iconFor(key){
    if(key === "all") return "○";
    if(key === "skin-care") return "✕";
    if(key === "body-rituals") return "▢";
    if(key === "hair-treatments") return "✕";
    return "○";
  }

  /* ---------------------------------------------------------------------
     HOME — services preview tiles
     --------------------------------------------------------------------- */
  const previewTiles = $("#previewTiles");
  if(previewTiles){
    const cats = CATEGORIES.filter(c => c.key !== "all");
    previewTiles.innerHTML = cats.map(c => `
      <a href="services.html?cat=${c.key}" class="tile">
        <img src="${c.img}" alt="${c.label}" loading="lazy">
        <div class="tile__scrim"></div>
        <span class="tile__icon">${iconFor(c.key)}</span>
        <div class="tile__label">
          <strong>${c.label}</strong>
          <span>${countByCategory(c.key)} services</span>
        </div>
      </a>
    `).join("");
  }

  /* ---------------------------------------------------------------------
     ABOUT — dynamic stats
     --------------------------------------------------------------------- */
  const statServices = $("#statServices");
  if(statServices){
    statServices.textContent = SERVICES.length;
    const catCount = CATEGORIES.filter(c => c.key !== "all").length;
    $("#statCategories").textContent = catCount;
    const avg = SERVICES.reduce((sum, s) => sum + parseFloat(s.rating), 0) / SERVICES.length;
    $("#statRating").textContent = avg.toFixed(1);
  }

  /* ---------------------------------------------------------------------
     SERVICES — tabs, category detail, grid, modal
     --------------------------------------------------------------------- */
  const tabGrid = $("#tabGrid");
  if(tabGrid){
    let activeCategory = "all";

    function renderTabs(){
      tabGrid.innerHTML = CATEGORIES.map(c => `
        <button class="tab-card" data-category="${c.key}" type="button">
          ${c.img ? `<span class="tab-card__bg" style="background-image:url('${c.img}')"></span><span class="tab-card__scrim"></span>` : ""}
          <span class="tab-card__icon">${iconFor(c.key)}</span>
          <span class="tab-card__meta">
            <strong>${c.label}</strong>
            <span>${countByCategory(c.key)} services</span>
          </span>
        </button>
      `).join("");

      $$(".tab-card", tabGrid).forEach(btn => {
        btn.addEventListener("click", () => setCategory(btn.getAttribute("data-category"), true));
      });
    }

    function setCategory(key, updateUrl){
      activeCategory = key;
      $$(".tab-card", tabGrid).forEach(btn => {
        btn.classList.toggle("is-active", btn.getAttribute("data-category") === key);
      });
      const cat = CATEGORIES.find(c => c.key === key) || CATEGORIES[0];
      $("#categoryTitle").textContent = cat.title;
      $("#categoryCopy").innerHTML = cat.copy;
      renderGrid(key);

      if(updateUrl && window.history && window.history.replaceState){
        const url = new URL(window.location.href);
        if(key === "all"){ url.searchParams.delete("cat"); }
        else { url.searchParams.set("cat", key); }
        window.history.replaceState({}, "", url);
      }
    }

    function renderGrid(key){
      const wrap = $("#servicesGrid");
      const list = key === "all" ? SERVICES : SERVICES.filter(s => s.category === key);

      let html = "";
      list.forEach(svc => {
        if(svc.featured){
          html += `
            <article class="svc-card svc-card--feature" data-id="${svc.id}">
              <img src="${svc.img1}" alt="${svc.name}" loading="lazy">
              <div class="svc-card__body">
                <h4 class="svc-card__name">${svc.name}</h4>
                <div class="svc-card__meta"><span>${svc.price}</span><span class="dur">🕐 ${svc.duration}</span></div>
                <p class="svc-card__desc">${svc.short}</p>
                <div class="svc-card__actions">
                  <button class="btn btn--solid btn--small" data-open="${svc.id}" type="button">Book Now</button>
                  <button class="link-underline" data-open="${svc.id}" type="button" style="font-size:.85rem;">Learn More</button>
                </div>
              </div>
            </article>`;
          html += `
            <div class="services-grid__center">
              <span class="qmark">❝</span>
              <span>Our Services</span>
              <span class="qmark">❞</span>
            </div>`;
        } else {
          html += `
            <article class="svc-card" data-id="${svc.id}">
              <h4 class="svc-card__name">${svc.name}</h4>
              <div class="svc-card__meta"><span>${svc.price}</span></div>
              <p class="svc-card__desc">${svc.short}</p>
              <div class="svc-card__meta"><span class="dur">🕐 ${svc.duration}</span></div>
            </article>`;
        }
      });

      wrap.innerHTML = html;

      $$(".svc-card", wrap).forEach(card => {
        card.addEventListener("click", () => {
          const id = card.getAttribute("data-id");
          if(id) openModal(id);
        });
      });
      // Buttons inside the featured card stop propagation so the card's own
      // click handler above doesn't also fire and open the modal twice.
      $$("[data-open]", wrap).forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          openModal(btn.getAttribute("data-open"));
        });
      });
    }

    /* ---- Modal ---- */
    const overlay = $("#modalOverlay");
    function openModal(id){
      const svc = SERVICES.find(s => s.id === id);
      if(!svc) return;

      $("#modalImg1").src = svc.img1;
      $("#modalImg1").alt = svc.name;
      $("#modalImg2").src = svc.img2;
      $("#modalImg2").alt = svc.name + " detail";
      $("#modalRating").textContent = svc.rating;
      $("#modalTitle").textContent = svc.name;
      $("#modalPrice").textContent = svc.price;
      $("#modalDuration").textContent = svc.duration;
      $("#modalDesc").textContent = svc.short;
      $("#modalIdeal").textContent = svc.idealFor;

      const involvedWrap = $("#modalInvolved");
      involvedWrap.innerHTML = svc.involved.map((item, i) => `
        <li style="animation-delay:${i * 90}ms">
          <strong>${item.title}</strong>
          <span>${item.text}</span>
        </li>
      `).join("");

      const bookLink = $("#modalBook");
      if(bookLink) bookLink.href = "contacts.html?service=" + encodeURIComponent(svc.id);

      overlay.classList.add("is-open");
      document.documentElement.style.overflow = "hidden";
    }
    function closeModal(){
      overlay.classList.remove("is-open");
      document.documentElement.style.overflow = "";
    }
    $("#modalClose").addEventListener("click", closeModal);
    overlay.addEventListener("click", (e) => { if(e.target === overlay) closeModal(); });
    document.addEventListener("keydown", (e) => { if(e.key === "Escape") closeModal(); });

    /* ---- Init services page ---- */
    renderTabs();
    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get("cat");
    const validCat = CATEGORIES.some(c => c.key === initialCat);
    setCategory(validCat ? initialCat : "all", false);
  }

  /* ---------------------------------------------------------------------
     BLOG — post preview grid
     --------------------------------------------------------------------- */
  const postGrid = $("#postGrid");
  if(postGrid){
    postGrid.innerHTML = BLOG_POSTS.map(post => `
      <article class="post-card">
        <div class="post-card__img"><img src="${post.img}" alt="${post.title}" loading="lazy"></div>
        <div class="post-card__body">
          <span class="post-card__tag">${post.tag}</span>
          <h3 class="post-card__title">${post.title}</h3>
          <p class="post-card__excerpt">${post.excerpt}</p>
          <span class="post-card__meta">${post.readTime}</span>
        </div>
      </article>
    `).join("");
  }

  /* ---------------------------------------------------------------------
     BOOKING PAGE — form, service dropdown, WhatsApp quick-book
     --------------------------------------------------------------------- */
  const bookingForm = $("#bookingForm");
  if(bookingForm){
    const select = $("#fService");
    CATEGORIES.filter(c => c.key !== "all").forEach(cat => {
      const group = document.createElement("optgroup");
      group.label = cat.label;
      SERVICES.filter(s => s.category === cat.key).forEach(s => {
        const opt = document.createElement("option");
        opt.value = s.id;
        opt.textContent = `${s.name} — ${s.price}`;
        group.appendChild(opt);
      });
      select.appendChild(group);
    });

    const params = new URLSearchParams(window.location.search);
    const preselect = params.get("service");
    if(preselect && Array.from(select.options).some(o => o.value === preselect)){
      select.value = preselect;
    }

    /* WhatsApp quick-book: builds a prefilled wa.me link, kept in sync with the
       service dropdown so switching services updates the message too. */
    const whatsappBtn = $("#whatsappBtn");
    function updateWhatsappLink(){
      if(!whatsappBtn) return;
      const svc = SERVICES.find(s => s.id === select.value);
      const base = "Hi Hone! I'd like to book an appointment";
      const text = svc ? `${base} for ${svc.name}.` : `${base}.`;
      whatsappBtn.href = `https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    }
    updateWhatsappLink();
    select.addEventListener("change", updateWhatsappLink);

    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = $("#bookingNote");
      const name = $("#fName").value.trim();
      const email = $("#fEmail").value.trim();
      const methodInput = bookingForm.querySelector('input[name="contactMethod"]:checked');
      const method = methodInput ? methodInput.value : "Email";

      if(!name || !email){
        note.textContent = "Please add your name and email so we can confirm your visit.";
        note.classList.remove("is-success");
        return;
      }

      const via = method === "Email" ? `email ${email}` : `${method.toLowerCase()}`;
      note.textContent = `Thanks, ${name.split(" ")[0]} — we'll reach out via ${via} to confirm your appointment shortly.`;
      note.classList.add("is-success");
      e.target.reset();
      updateWhatsappLink();
    });
  }

  /* ---------------------------------------------------------------------
     Footer year (present on every page)
     --------------------------------------------------------------------- */
  const yearEl = $("#year");
  if(yearEl) yearEl.textContent = new Date().getFullYear();

})();
