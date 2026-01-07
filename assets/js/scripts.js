// modales de los formularios
(() => {
  let currentModal = null;

  const openModal = (modalId) => {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    currentModal = modal;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.documentElement.style.overflow = "hidden";
  };

  const closeModal = (modal) => {
    if (!modal) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.documentElement.style.overflow = "";
    if (currentModal === modal) currentModal = null;
  };

  // Abrir (botón puede estar en cualquier parte del DOM)
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".js-open-modal");
    if (!btn) return;
    openModal(btn.dataset.modal);
  });

  // Cerrar (overlay o botón X)
  document.addEventListener("click", (e) => {
    const closeEl = e.target.closest(".js-close-modal");
    if (!closeEl) return;
    closeModal(closeEl.closest(".modal"));
  });

  // ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && currentModal) closeModal(currentModal);
  });
})();


/* ================================ BOTON INFO TIPO PILL ======================================== */
(function initInfoPills(){
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.info-pill__btn');
    if (btn) {
      const pill = btn.closest('.info-pill');
      const open = pill.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
      const panel = pill.querySelector('.info-pill__panel');
      if (panel) panel.setAttribute('aria-hidden', String(!open));
      return;
    }

    document.querySelectorAll('.info-pill.is-open').forEach(p => {
      p.classList.remove('is-open');
      const b = p.querySelector('.info-pill__btn');
      const panel = p.querySelector('.info-pill__panel');
      if (b) b.setAttribute('aria-expanded', 'false');
      if (panel) panel.setAttribute('aria-hidden', 'true');
    });
  });

  // Escape: cerrar todos
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.info-pill.is-open').forEach(p => p.classList.remove('is-open'));
  });
})();

/* ================================  volver arriba  ======================================== */
$(document).ready(function () {
    
    window.onscroll = function() {scrollFunction()};

    function scrollFunction() {
        var btnVolverArriba = document.getElementById("btnVolverArriba");
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            btnVolverArriba.style.display = "block";
        } else {
            btnVolverArriba.style.display = "none";
        }

        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
            btnVolverArriba.style.left = "20px";
        } else {
            btnVolverArriba.style.left = "-100px";
        }
    }

    document.getElementById("btnVolverArriba").onclick = function() {
        document.body.scrollTop = 0; /* Para navegadores que no sean Chrome */
        document.documentElement.scrollTop = 0; /* Para Chrome, Firefox, IE y Opera */
    }
});
