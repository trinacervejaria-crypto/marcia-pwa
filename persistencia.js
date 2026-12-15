/* Persistência local básica: guarda o texto da conversa no aparelho
   da Marcia (localStorage) e restaura ao reabrir. Não envia nada
   para servidor nenhum. */
(function(){
  var KEY = "marcia.conversa.v1";
  window.__marciaRestore = function(messagesEl){
    try {
      var items = JSON.parse(localStorage.getItem(KEY) || "[]");
      items.slice(-60).forEach(function(it){
        var row = document.createElement("div");
        row.className = "row " + (it.who === "user" ? "user" : "bot");
        var b = document.createElement("div");
        b.className = "bubble";
        b.textContent = it.text;
        row.appendChild(b);
        messagesEl.appendChild(row);
      });
    } catch(e) {}
  };
  function observar(){
    var el = document.getElementById("messages");
    if (!el || !window.MutationObserver) return;
    var timer = null;
    function salvar(){
      try {
        var items = [];
        el.querySelectorAll(".row .bubble").forEach(function(b){
          if (b.classList.contains("typing")) return;
          var row = b.closest(".row");
          var text = (b.innerText || b.textContent || "").trim();
          if (!text) return;
          items.push({ who: row && row.classList.contains("user") ? "user" : "bot", text: text });
        });
        localStorage.setItem(KEY, JSON.stringify(items.slice(-120)));
      } catch(e) {}
    }
    new MutationObserver(function(){
      clearTimeout(timer); timer = setTimeout(salvar, 800);
    }).observe(el, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", observar);
  else observar();
})();
