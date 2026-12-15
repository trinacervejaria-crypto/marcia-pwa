(function(){
  var cfg = window.MARCIA_CONFIG || {};
  var placeholder = !cfg.codigoAcesso || cfg.codigoAcesso === "TROCAR-ESTE-CODIGO";
  if (!placeholder && sessionStorage.getItem("marcia.acesso.ok") === "1") return;
  function montar(){
    var ov = document.createElement("div");
    ov.id = "marcia-gate";
    ov.setAttribute("role","dialog");
    ov.setAttribute("aria-label","Código de acesso da Marcia");
    ov.style.cssText = "position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:24px;background:linear-gradient(165deg,#a9bfd1,#7e9ab2);color:#ffffff;font-family:'Public Sans',system-ui,sans-serif;text-align:center";
    var inner = document.createElement("div");
    inner.style.cssText = "max-width:340px;width:100%";
    var h = document.createElement("h1");
    h.textContent = "Oi, Marcia";
    h.style.cssText = "font-family:'Public Sans',system-ui,sans-serif;font-weight:800;font-size:32px;margin:0 0 8px";
    var p = document.createElement("p");
    p.style.cssText = "margin:0 0 20px;line-height:1.5;opacity:.92";
    inner.appendChild(h); inner.appendChild(p);
    if (placeholder) {
      p.textContent = "Este aplicativo foi feito pra ti pelo Marcelo. O código de acesso pessoal ainda não foi definido, então por enquanto dá pra entrar e testar.";
      var btn = document.createElement("button");
      btn.textContent = "Entrar para testar";
      btn.style.cssText = "width:100%;padding:14px;border:0;border-radius:999px;background:linear-gradient(145deg,#7db1da,#5b93c4);color:#fff;font-size:16px;font-weight:700;cursor:pointer";
      btn.onclick = function(){ ov.remove(); if (window.MARCIA_MOSTRAR_INSTALACAO) window.MARCIA_MOSTRAR_INSTALACAO(); };
      inner.appendChild(btn);
    } else {
      p.textContent = "Este cantinho é só teu. Digita o teu código de acesso pra entrar.";
      var input = document.createElement("input");
      input.type = "password"; input.inputMode = "numeric"; input.autocomplete = "off";
      input.placeholder = "Teu código";
      input.style.cssText = "width:100%;box-sizing:border-box;padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.55);background:rgba(255,255,255,.22);color:#ffffff;font-size:18px;text-align:center;margin-bottom:12px";
      var erro = document.createElement("p");
      erro.style.cssText = "color:#ffe1d6;min-height:20px;margin:0 0 8px;font-size:14px";
      var btn2 = document.createElement("button");
      btn2.textContent = "Entrar";
      btn2.style.cssText = "width:100%;padding:14px;border:0;border-radius:999px;background:linear-gradient(145deg,#7db1da,#5b93c4);color:#fff;font-size:16px;font-weight:700;cursor:pointer";
      function tentar(){
        if (input.value.trim() === String(cfg.codigoAcesso)) {
          try { sessionStorage.setItem("marcia.acesso.ok","1"); } catch(e) {}
          ov.remove();
          if (window.MARCIA_MOSTRAR_INSTALACAO) window.MARCIA_MOSTRAR_INSTALACAO();
        } else {
          erro.textContent = "Esse código não é o teu. Tenta de novo, sem pressa.";
          input.value = ""; input.focus();
        }
      }
      btn2.onclick = tentar;
      input.addEventListener("keydown", function(e){ if (e.key === "Enter") tentar(); });
      inner.appendChild(input); inner.appendChild(erro); inner.appendChild(btn2);
      setTimeout(function(){ input.focus(); }, 50);
    }
    ov.appendChild(inner);
    document.body.appendChild(ov);
  }
  if (document.body) montar();
  else document.addEventListener("DOMContentLoaded", montar);
})();
