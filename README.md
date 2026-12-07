# art50-badge (open-source snippet)

A tiny, dependency-free disclosure badge for the transparency obligations in
**Article 50 of the EU AI Act** (Regulation (EU) 2024/1689):

- **Art. 50(1)** — users of an interactive AI system (chatbot, voice agent) must be
  informed that they are interacting with an AI system.
- **Art. 50(4)** — deepfakes and certain AI-generated public-interest texts must be
  disclosed as artificially generated or manipulated.

Badge texts in English, Deutsch, Français, Español, Italiano and Nederlands.

## Usage

```html
<script src="badge.js" data-kind="chat" data-lang="en" async></script>
```

| Attribute   | Values                              | Meaning                                  |
|-------------|-------------------------------------|------------------------------------------|
| `data-kind` | `chat`, `voice`, `content`, `text`  | Which disclosure the badge shows         |
| `data-lang` | `en`, `de`, `fr`, `es`, `it`, `nl`  | Badge language (default `en`)            |

The badge renders next to the script tag. It makes **no network requests**,
sets **no cookies**, and inserts all text with `textContent` (never HTML), so it
cannot inject markup into your page.

## What this is not

- **Not legal advice**, and using the badge does not by itself guarantee
  compliance. Article 50(5) also requires the information to be clear and
  distinguishable at the latest at the first interaction or exposure — placement
  and visibility on your page are your responsibility.
- **Not an evidence log.** This static snippet only *shows* the disclosure. If you
  need to be able to *prove later* that the disclosure was live on your site from
  a given date, that requires a hosted, timestamped record — see the hosted
  version at https://art50-badge.art50badge.workers.dev (SHA-256 hash-chained log, no visitor data stored).
- **Not a substitute for Art. 50(2) marking.** Providers of generative AI systems
  must mark outputs in a machine-readable format; a visible badge does not
  replace that.

## The human-review exemption (Art. 50(4), text)

For AI-generated text published to inform the public on matters of public
interest, the disclosure duty does **not** apply where the content has undergone
a process of human review or editorial control **and** a natural or legal person
holds editorial responsibility for the publication. If both hold, a label is
voluntary — many publishers use one anyway for reader trust.

## Fines, honestly

Article 50 breaches fall under Art. 99(4)(g): up to EUR 15,000,000 or 3% of
worldwide annual turnover, whichever is **higher** — that is the large-enterprise
cap. Under Art. 99(6), for SMEs (including start-ups) the fine is capped at
whichever is **lower**. We think tools in this space should quote both numbers.

## Licence

MIT. The badge texts are short functional phrases; use them anywhere.
