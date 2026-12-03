/*
  Google Analytics 4 com consentimento (RGPD).
  1. Cole o ID de medição (começa por "G-") em GA_ID abaixo.
  2. O banner de cookies só aparece quando GA_ID estiver preenchido.
  3. O Analytics só é carregado depois de o visitante clicar em "Aceitar".
     A escolha fica guardada no navegador do visitante.
*/
(function () {
  var GA_ID = 'G-SK8Y0BXNVW';
  var KEY = 'ls-cookie-consent';
  if (!/^G-[A-Z0-9]+$/.test(GA_ID)) return;

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadGA() {
    if (window.__lsGaLoaded) return;
    window.__lsGaLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
  }

  function showBanner() {
    var b = document.createElement('div');
    b.className = 'cookie-banner';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookies');
    b.innerHTML =
      '<p>Usamos cookies de análise (Google Analytics) para perceber como o site é usado. ' +
      'Só são ativados se aceitar. <a href="privacidade.html">Saber mais</a></p>' +
      '<div class="cookie-actions">' +
      '<button type="button" class="cookie-no">Recusar</button>' +
      '<button type="button" class="cookie-yes">Aceitar</button>' +
      '</div>';
    document.body.appendChild(b);
    b.querySelector('.cookie-yes').addEventListener('click', function () { setChoice('granted'); b.remove(); loadGA(); });
    b.querySelector('.cookie-no').addEventListener('click', function () { setChoice('denied'); b.remove(); });
  }

  var choice = getChoice();
  if (choice === 'granted') loadGA();
  else if (choice !== 'denied') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showBanner);
    else showBanner();
  }
})();
