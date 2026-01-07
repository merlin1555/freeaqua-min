(function(){
  const faq = document.querySelector("#faq-freeaqua");
  if(!faq) return;

  const items = faq.querySelectorAll(".faq__item");

  function close(item){
    const btn = item.querySelector(".faq__q");
    const panel = item.querySelector(".faq__a");
    btn.setAttribute("aria-expanded","false");
    panel.classList.remove("is-open");
    panel.hidden = true;
  }

  function open(item){
    const btn = item.querySelector(".faq__q");
    const panel = item.querySelector(".faq__a");
    btn.setAttribute("aria-expanded","true");
    panel.hidden = false;
    requestAnimationFrame(() => panel.classList.add("is-open"));
  }

  items.forEach(item => {
    const btn = item.querySelector(".faq__q");
    const panel = item.querySelector(".faq__a");

    panel.hidden = true;

    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";

      // cerrar los demás (quita este bloque si quieres múltiples abiertos)
      items.forEach(i => { if(i !== item) close(i); });

      isOpen ? close(item) : open(item);
    });
  });
})();
