/* Language switcher for the privacy policies, terms of use and help pages.
   One address per page: the page holds every language and shows one of them.
   privacy.html#es opens the Spanish text. Without a language in the address, the browser's own
   language decides, then English. Nothing is stored and nothing is sent. Without JavaScript, all
   languages are shown one below the other. */
(function () {
  'use strict';
  var LANGUAGES = ['en', 'es', 'de', 'fr', 'pt', 'ru', 'pl', 'it', 'ja', 'ko', 'id'];
  // The words around the text, in the order of LANGUAGES. Add a line here when a page needs another one.
  var WORDS = [
    ['Home', 'Inicio', 'Startseite', 'Accueil', 'Início',
     'Главная', 'Strona główna', 'Home', 'ホーム', '홈', 'Beranda'],
    ['Privacy', 'Privacidad', 'Datenschutz', 'Confidentialité', 'Privacidade',
     'Конфиденциальность', 'Prywatność', 'Privacy', 'プライバシー', '개인정보', 'Privasi'],
    ['Terms', 'Términos', 'Bedingungen', 'Conditions', 'Termos',
     'Условия', 'Warunki', 'Termini', '規約', '약관', 'Ketentuan'],
    ['Help', 'Ayuda', 'Hilfe', 'Aide', 'Ajuda',
     'Помощь', 'Pomoc', 'Guida', 'ヘルプ', '도움말', 'Bantuan'],
    ['Privacy policy', 'Política de privacidad', 'Datenschutzerklärung', 'Politique de confidentialité', 'Política de privacidade',
     'Политика конфиденциальности', 'Polityka prywatności', 'Norme sulla privacy', 'プライバシーポリシー', '개인정보처리방침', 'Kebijakan privasi'],
    ['Terms of use', 'Términos de uso', 'Nutzungsbedingungen', 'Conditions d’utilisation', 'Termos de uso',
     'Условия использования', 'Warunki korzystania', 'Termini di utilizzo', '利用規約', '이용약관', 'Ketentuan penggunaan'],
    ['Skip to content', 'Saltar al contenido', 'Zum Inhalt springen', 'Aller au contenu', 'Pular para o conteúdo',
     'Перейти к содержанию', 'Przejdź do treści', 'Vai al contenuto', '本文へスキップ', '본문으로 건너뛰기', 'Langsung ke konten'],
    ['Main', 'Principal', 'Hauptmenü', 'Principal', 'Principal',
     'Главное меню', 'Menu główne', 'Principale', 'メインメニュー', '주 메뉴', 'Menu utama'],
    ['Language', 'Idioma', 'Sprache', 'Langue', 'Idioma',
     'Язык', 'Język', 'Lingua', '言語', '언어', 'Bahasa']
  ];
  var root = document.documentElement;
  // The languages of this page. Every page names its own: <html data-languages="de en es">.
  var HERE = (root.getAttribute('data-languages') || 'en').split(' ');

  /* "#es" and "#es-children" are Spanish, "#children" is English. */
  function fromAddress() {
    var name = location.hash.slice(1).split('-')[0];
    if (HERE.indexOf(name) >= 0) return name;
    return location.hash.length > 1 && location.hash !== '#main' ? 'en' : null;
  }

  function fromBrowser() {
    var wanted = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < wanted.length; i++) {
      var name = String(wanted[i]).toLowerCase().split('-')[0];
      if (HERE.indexOf(name) >= 0) return name;
    }
    return 'en';
  }

  // Set before the page is drawn, so no other language flashes up first.
  root.setAttribute('data-language', fromAddress() || fromBrowser());

  function translate(words) {
    for (var i = 0; i < WORDS.length; i++) {
      if (WORDS[i][0] === words) return WORDS[i][LANGUAGES.indexOf(root.getAttribute('data-language'))];
    }
    return words;
  }

  function show(name) {
    var section = document.getElementById(name);
    if (!section) return;
    root.setAttribute('data-language', name);
    root.lang = section.lang;
    document.title = section.querySelector('h1').textContent;
    document.querySelectorAll('.languages a').forEach(function (link) {
      if (link.getAttribute('href') === '#' + name) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    document.querySelectorAll('.skip, header.site nav a, footer.site a').forEach(function (link) {
      var original = link.getAttribute('data-words') || link.textContent;
      link.setAttribute('data-words', original);
      link.textContent = translate(original);
      var address = link.getAttribute('href');
      if (/^(help|privacy|terms)\.html/.test(address)) link.setAttribute('href', address.split('#')[0] + '#' + name);
    });
    document.querySelectorAll('nav[aria-label]').forEach(function (nav) {
      var original = nav.getAttribute('data-words') || nav.getAttribute('aria-label');
      nav.setAttribute('data-words', original);
      nav.setAttribute('aria-label', translate(original));
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var name = root.getAttribute('data-language');
    show(document.getElementById(name) ? name : 'en');
    document.querySelectorAll('.languages a').forEach(function (link) {
      link.addEventListener('click', function (event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        history.replaceState(null, '', link.getAttribute('href'));
        show(link.getAttribute('href').slice(1));
      });
    });
  });
  window.addEventListener('hashchange', function () {
    var name = fromAddress();
    if (!name) return;
    show(name);
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  });
})();
