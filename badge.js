/* art50-badge — standalone open-source snippet (no hosting, no logging).
 *
 * Renders an EU AI Act Article 50 disclosure badge next to the <script> tag
 * that loads it. Zero dependencies, no network requests, no cookies.
 * All text is inserted with textContent — nothing is ever injected as HTML.
 *
 * Usage:
 *   <script src="badge.js" data-kind="chat" data-lang="en" async></script>
 *
 * data-kind: chat | voice | content | text
 * data-lang: en | de | fr | es | it | nl
 *
 * This static version shows the disclosure only. It does NOT create an
 * evidence log — if you want a tamper-evident record that the badge was
 * live, use the hosted version (see README).
 */
(function () {
  "use strict";
  var TEXTS = {
    chat: {
      label: { en: "AI assistant", de: "KI-Assistent", fr: "Assistant IA", es: "Asistente de IA", it: "Assistente IA", nl: "AI-assistent" },
      notice: { en: "You are interacting with an AI system.", de: "Sie interagieren mit einem KI-System.", fr: "Vous interagissez avec un système d'IA.", es: "Estás interactuando con un sistema de IA.", it: "Stai interagendo con un sistema di IA.", nl: "U communiceert met een AI-systeem." }
    },
    voice: {
      label: { en: "AI voice agent", de: "KI-Sprachassistent", fr: "Agent vocal IA", es: "Agente de voz de IA", it: "Agente vocale IA", nl: "AI-spraakassistent" },
      notice: { en: "This call is handled by an AI voice agent.", de: "Dieser Anruf wird von einem KI-Sprachassistenten geführt.", fr: "Cet appel est géré par un agent vocal IA.", es: "Esta llamada es atendida por un agente de voz de IA.", it: "Questa chiamata è gestita da un agente vocale IA.", nl: "Dit gesprek wordt gevoerd door een AI-spraakassistent." }
    },
    content: {
      label: { en: "AI-generated content", de: "KI-generierter Inhalt", fr: "Contenu généré par IA", es: "Contenido generado por IA", it: "Contenuto generato dall'IA", nl: "Door AI gegenereerde inhoud" },
      notice: { en: "This content was artificially generated or manipulated.", de: "Dieser Inhalt wurde künstlich erzeugt oder verändert.", fr: "Ce contenu a été généré ou modifié artificiellement.", es: "Este contenido fue generado o manipulado artificialmente.", it: "Questo contenuto è stato generato o manipolato artificialmente.", nl: "Deze inhoud is kunstmatig gegenereerd of bewerkt." }
    },
    text: {
      label: { en: "AI-generated text", de: "KI-generierter Text", fr: "Texte généré par IA", es: "Texto generado por IA", it: "Testo generato dall'IA", nl: "Door AI gegenereerde tekst" },
      notice: { en: "This text was generated with AI.", de: "Dieser Text wurde mit KI erstellt.", fr: "Ce texte a été généré par une IA.", es: "Este texto fue generado con IA.", it: "Questo testo è stato generato con l'IA.", nl: "Deze tekst is gegenereerd met AI." }
    }
  };
  try {
    var s = document.currentScript;
    var kind = (s && s.getAttribute("data-kind")) || "chat";
    var lang = (s && s.getAttribute("data-lang")) || "en";
    if (!TEXTS[kind]) kind = "chat";
    if (!TEXTS[kind].label[lang]) lang = "en";
    var d = document.createElement("div");
    d.setAttribute("role", "note");
    d.setAttribute("aria-label", TEXTS[kind].label[lang]);
    d.style.cssText = "display:inline-flex;align-items:center;gap:.45em;border:1px solid #b6c2cf;border-radius:999px;padding:.28em .8em;font:13px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#16232e;background:#ffffff;box-shadow:0 1px 2px rgba(16,42,67,.10);margin:.4em 0";
    var dot = document.createElement("span");
    dot.textContent = "●";
    dot.style.cssText = "color:#0a4d8c;font-size:.7em";
    var tx = document.createElement("span");
    tx.textContent = TEXTS[kind].label[lang] + " — " + TEXTS[kind].notice[lang];
    d.appendChild(dot);
    d.appendChild(tx);
    if (s && s.parentNode) { s.parentNode.insertBefore(d, s.nextSibling); }
    else { document.body.appendChild(d); }
  } catch (e) { /* a badge must never break the host page */ }
})();
