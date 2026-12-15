(() => {
  "use strict";


  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  const kembaliKeAtas = () => {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo(0, 0);
  };

  document.addEventListener("DOMContentLoaded", () => {
    kembaliKeAtas();


    const header = document.getElementById("kepala-web");
    const perbaruiHeader = () => header?.classList.toggle("sudah-scroll", scrollY > 12);
    window.addEventListener("scroll", perbaruiHeader, { passive: true });
    perbaruiHeader();


    const semuaLinkMenu = [...document.querySelectorAll(".link-menu")];
    const semuaBagian = semuaLinkMenu.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

    if (semuaBagian.length && "IntersectionObserver" in window) {
      const pengamat = new IntersectionObserver(
        (daftar) => daftar.forEach((item) => {
          if (!item.isIntersecting) return;
          semuaLinkMenu.forEach((a) => a.classList.toggle("aktif", a.getAttribute("href") === `#${item.target.id}`));
        }),
        { rootMargin: "-30% 0px -55% 0px" }
      );
      semuaBagian.forEach((bagian) => pengamat.observe(bagian));
    }


    const semuaTab = document.querySelectorAll(".tombol-tab-menu");
    const semuaPanel = document.querySelectorAll(".panel-poster-menu");
    semuaTab.forEach((tab) => tab.addEventListener("click", () => {
      const idPanel = tab.dataset.targetPanel;
      semuaTab.forEach((t) => {
        const cocok = t === tab;
        t.classList.toggle("aktif", cocok);
        t.setAttribute("aria-selected", cocok);
      });
      semuaPanel.forEach((p) => {
        const cocok = p.id === idPanel;
        p.hidden = !cocok;
        p.classList.toggle("aktif", cocok);
      });
    }));


    const popup = document.getElementById("popup-whatsapp");
    if (popup) {
      const tutupPopup = () => {
        popup.hidden = true;
        document.body.style.overflow = "";
      };

      document.querySelectorAll('[data-buka-popup-wa="true"]').forEach((tombol) => {
        tombol.addEventListener("click", (event) => {
          event.preventDefault();
          popup.hidden = false;
          document.body.style.overflow = "hidden";
        });
      });

      popup.querySelectorAll('[data-tutup-popup-wa="true"]').forEach((tombol) => {
        tombol.addEventListener("click", tutupPopup);
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !popup.hidden) tutupPopup();
      });
    }

  
    const tombolMusik = document.getElementById("tombol-musik-bgm");
    const musikLatar = document.getElementById("musik-latar");
    if (tombolMusik && musikLatar) {
      musikLatar.volume = 0.35;
      tombolMusik.addEventListener("click", () => {
        const aktif = musikLatar.paused;
        if (aktif) musikLatar.play()?.catch(() => {});
        else musikLatar.pause();
        tombolMusik.textContent = aktif ? "Jeda Musik" : "Putar Musik";
        tombolMusik.classList.toggle("sedang-diputar", aktif);
        tombolMusik.setAttribute("aria-pressed", aktif);
      });
    }
  });

  window.addEventListener("load", kembaliKeAtas);
})();
