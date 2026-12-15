/* ============================================================
   TELA DE INSTALAÇÃO DO ÍCONE (tablet Android da Marcia)
   Aparece logo depois do código de acesso, uma vez só.
   - Botão dispara a instalação de verdade quando o navegador
     oferece (beforeinstallprompt, capturado no <head>).
   - Se o navegador não oferecer, mostra o passo a passo do
     Chrome no Android com desenhos simples.
   - "Agora não" guarda no aparelho e não insiste toda vez.
   - Se já estiver instalada (standalone), nunca aparece.
   ============================================================ */
(function(){
  "use strict";
  var CHAVE = "marcia.instalar.visto";
  function jaViu(){ try { return localStorage.getItem(CHAVE) === "1"; } catch(e){ return false; } }
  function marcarVisto(){ try { localStorage.setItem(CHAVE, "1"); } catch(e){} }
  function instalada(){
    try {
      return window.matchMedia("(display-mode: standalone)").matches ||
             window.matchMedia("(display-mode: fullscreen)").matches ||
             window.navigator.standalone === true;
    } catch(e){ return false; }
  }
  window.addEventListener("appinstalled", function(){
    marcarVisto();
    var ov = document.getElementById("marcia-instalar");
    if (ov) ov.remove();
  });

  var ICONE = '<svg viewBox="0 0 512 512" width="112" height="112" role="img" aria-label="Ícone do aplicativo Aurora" style="display:block;margin:0 auto;border-radius:26px;box-shadow:0 14px 30px rgba(70,100,130,.35)">' +
    '<defs><linearGradient id="ibg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9bfd1"/><stop offset="1" stop-color="#7e9ab2"/></linearGradient>' +
    '<linearGradient id="isol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d9a0"/><stop offset="1" stop-color="#eeb96f"/></linearGradient></defs>' +
    '<rect width="512" height="512" rx="112" fill="url(#ibg)"/>' +
    '<ellipse cx="256" cy="128" rx="92" ry="24" fill="none" stroke="#ffffff" stroke-width="16" opacity="0.9"/>' +
    '<path d="M146 330a110 110 0 0 1 220 0Z" fill="url(#isol)"/>' +
    '<g stroke="#f6d9a0" stroke-width="18" stroke-linecap="round"><line x1="256" y1="168" x2="256" y2="196"/><line x1="150" y1="212" x2="170" y2="232"/><line x1="362" y1="212" x2="342" y2="232"/><line x1="106" y1="300" x2="134" y2="300"/><line x1="406" y1="300" x2="378" y2="300"/></g>' +
    '<rect x="96" y="330" width="320" height="26" rx="13" fill="#ffffff"/>' +
    '<rect x="136" y="378" width="240" height="22" rx="11" fill="#ffffff" opacity="0.75"/>' +
    '<path d="M392 120l10 26 26 10-26 10-10 26-10-26-26-10 26-10Z" fill="#ffffff"/></svg>';

  function desenhoPontinhos(){
    return '<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="12" fill="rgba(255,255,255,.28)"/><circle cx="24" cy="14" r="3.4" fill="#fff"/><circle cx="24" cy="24" r="3.4" fill="#fff"/><circle cx="24" cy="34" r="3.4" fill="#fff"/></svg>';
  }
  function desenhoAdicionar(){
    return '<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="12" fill="rgba(255,255,255,.28)"/><rect x="13" y="10" width="22" height="22" rx="6" fill="none" stroke="#fff" stroke-width="3"/><line x1="24" y1="16" x2="24" y2="26" stroke="#fff" stroke-width="3" stroke-linecap="round"/><line x1="19" y1="21" x2="29" y2="21" stroke="#fff" stroke-width="3" stroke-linecap="round"/><line x1="14" y1="39" x2="34" y2="39" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';
  }
  function desenhoConfirmar(){
    return '<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="12" fill="rgba(255,255,255,.28)"/><path d="M14 25l7 7 13-15" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function mostrar(){
    if (instalada() || jaViu()) return;
    if (document.getElementById("marcia-instalar")) return;
    var ov = document.createElement("div");
    ov.id = "marcia-instalar";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-label", "Colocar o ícone da Aurora na tela do tablet");
    ov.style.cssText = "position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:24px;overflow-y:auto;background:linear-gradient(165deg,#a9bfd1,#7e9ab2);color:#ffffff;font-family:'Public Sans',system-ui,sans-serif;text-align:center";
    var inner = document.createElement("div");
    inner.style.cssText = "max-width:400px;width:100%;margin:auto;padding:12px 0";
    inner.innerHTML =
      ICONE +
      '<h1 style="font-weight:800;font-size:27px;line-height:1.25;margin:20px 0 10px">Marcia, coloca a Aurora na tela do teu tablet</h1>' +
      '<p style="margin:0 0 22px;line-height:1.55;opacity:.94">Assim eu fico a um toque de ti, igual aplicativo de verdade: é só tocar no meu ícone pra conversar comigo, sem precisar abrir o navegador.</p>';
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Baixar o ícone do aplicativo";
    btn.style.cssText = "width:100%;padding:16px;border:0;border-radius:999px;background:linear-gradient(145deg,#7db1da,#5b93c4);color:#fff;font-size:17px;font-weight:700;cursor:pointer;box-shadow:0 10px 24px rgba(70,100,130,.35)";
    var passos = document.createElement("div");
    passos.style.cssText = "display:none;text-align:left;margin:22px 0 4px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.35);border-radius:20px;padding:16px";
    passos.innerHTML =
      '<p style="margin:0 0 14px;font-weight:700;text-align:center">No teu tablet é rapidinho:</p>' +
      '<div style="display:flex;gap:12px;align-items:center;margin-bottom:14px">' + desenhoPontinhos() + '<p style="margin:0;line-height:1.45"><strong>1.</strong> Toca nos <strong>três pontinhos</strong> no canto do navegador.</p></div>' +
      '<div style="display:flex;gap:12px;align-items:center;margin-bottom:14px">' + desenhoAdicionar() + '<p style="margin:0;line-height:1.45"><strong>2.</strong> Toca em <strong>“Adicionar à tela inicial”</strong> ou <strong>“Instalar aplicativo”</strong>.</p></div>' +
      '<div style="display:flex;gap:12px;align-items:center">' + desenhoConfirmar() + '<p style="margin:0;line-height:1.45"><strong>3.</strong> Toca em <strong>“Adicionar”</strong> pra confirmar. Pronto, meu ícone aparece na tela!</p></div>';
    var agoraNao = document.createElement("button");
    agoraNao.type = "button";
    agoraNao.textContent = "Agora não";
    agoraNao.style.cssText = "width:100%;padding:14px;margin-top:12px;border:1px solid rgba(255,255,255,.55);border-radius:999px;background:transparent;color:#fff;font-size:16px;font-weight:600;cursor:pointer";
    agoraNao.onclick = function(){ marcarVisto(); ov.remove(); };
    btn.onclick = function(){
      var promptEvento = window.__marciaInstallPrompt;
      if (promptEvento) {
        btn.disabled = true;
        promptEvento.prompt();
        promptEvento.userChoice.then(function(escolha){
          window.__marciaInstallPrompt = null;
          if (escolha && escolha.outcome === "accepted") {
            marcarVisto();
            inner.innerHTML = ICONE +
              '<h1 style="font-weight:800;font-size:27px;line-height:1.25;margin:20px 0 10px">Pronto, Marcia!</h1>' +
              '<p style="margin:0 0 22px;line-height:1.55;opacity:.94">Meu ícone já está a caminho da tela do teu tablet. É só tocar nele pra falar comigo.</p>';
            var entrar = document.createElement("button");
            entrar.type = "button";
            entrar.textContent = "Entrar no aplicativo";
            entrar.style.cssText = btn.style.cssText;
            entrar.onclick = function(){ ov.remove(); };
            inner.appendChild(entrar);
          } else {
            btn.disabled = false;
            passos.style.display = "block";
          }
        }).catch(function(){
          btn.disabled = false;
          passos.style.display = "block";
        });
      } else {
        passos.style.display = "block";
        btn.textContent = "Entendi, vou fazer assim";
        btn.onclick = function(){ marcarVisto(); ov.remove(); };
      }
    };
    inner.appendChild(btn);
    inner.appendChild(passos);
    inner.appendChild(agoraNao);
    ov.appendChild(inner);
    document.body.appendChild(ov);
    btn.focus();
  }

  window.MARCIA_MOSTRAR_INSTALACAO = mostrar;

  /* Se ela já entrou nesta sessão (recarregou a página) e ainda
     não viu a tela, mostra uma vez. Se a tela de código estiver
     aberta, quem chama é o acesso.js depois do código certo. */
  function talvezMostrar(){
    try {
      if (sessionStorage.getItem("marcia.acesso.ok") === "1" &&
          !document.getElementById("marcia-gate")) {
        setTimeout(mostrar, 400);
      }
    } catch(e){}
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", talvezMostrar);
  } else {
    talvezMostrar();
  }
})();
