/* Language switcher for the privacy policies and terms of use.
   One address per page: the page holds every language and shows one of them.
   privacy.html#es opens the Spanish text. Without a language in the address, the browser's own
   language decides, then English. Nothing is stored and nothing is sent. Without JavaScript, all
   languages are shown one below the other. */
(function () {
  'use strict';
  var LANGUAGES = ['en', 'es', 'de', 'fr', 'pt'];
  // The words around the text, in the order of LANGUAGES. Add a line here when a page needs another one.
  var WORDS = [
    ['Home', 'Inicio', 'Startseite', 'Accueil', 'Início'],
    ['Privacy', 'Privacidad', 'Datenschutz', 'Confidentialité', 'Privacidade'],
    ['Terms', 'Términos', 'Bedingungen', 'Conditions', 'Termos'],
    ['Privacy policy', 'Política de privacidad', 'Datenschutzerklärung', 'Politique de confidentialité', 'Política de privacidade'],
    ['Terms of use', 'Términos de uso', 'Nutzungsbedingungen', 'Conditions d’utilisation', 'Termos de uso'],
    ['Skip to content', 'Saltar al contenido', 'Zum Inhalt springen', 'Aller au contenu', 'Pular para o conteúdo'],
    ['Main', 'Principal', 'Hauptmenü', 'Principal', 'Principal'],
    ['Language', 'Idioma', 'Sprache', 'Langue', 'Idioma']
  ];
  var root = document.documentElement;

  /* "#es" and "#es-children" are Spanish, "#children" is English. */
  function fromAddress() {
    var name = location.hash.slice(1).split('-')[0];
    if (LANGUAGES.indexOf(name) >= 0) return name;
    return location.hash.length > 1 && location.hash !== '#main' ? 'en' : null;
  }

  function fromBrowser() {
    var wanted = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < wanted.length; i++) {
      var name = String(wanted[i]).toLowerCase().split('-')[0];
      if (LANGUAGES.indexOf(name) >= 0) return name;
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
      if (/^(privacy|terms)\.html/.test(address)) link.setAttribute('href', address.split('#')[0] + '#' + name);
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
