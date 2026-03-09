# handonweb-seo-meta

Generate and validate SEO meta tags, Open Graph, Twitter Cards, and JSON-LD structured data. Zero dependencies.

## Install

```bash
npm install handonweb-seo-meta
```

## Usage

### Generate Meta Tags

```js
const { generateMeta } = require('handonweb-seo-meta');

const { html, og, twitter, jsonLd } = generateMeta({
  title: 'AI Chatbots for Small Business',
  description: 'We build custom AI chatbots that handle customer questions, book appointments, and save you time.',
  url: 'https://www.handonweb.com',
  image: 'https://www.handonweb.com/og-image.jpg',
  siteName: 'Hand On Web',
  twitterHandle: '@handonweb',
  locale: 'en_GB'
});

// Insert `html` into your page's <head>
```

### Validate Meta Tags

```js
const { validateMeta } = require('handonweb-seo-meta');

const result = validateMeta({
  title: 'My Page',
  description: 'Short.'
});

console.log(result);
// { valid: true, warnings: ['Title is quite short...', 'Description is quite short...'], errors: [] }
```

### Generate JSON-LD Structured Data

```js
const { generateJsonLd } = require('handonweb-seo-meta');

// LocalBusiness
const jsonLd = generateJsonLd('LocalBusiness', {
  name: 'Hand On Web',
  url: 'https://www.handonweb.com',
  phone: '+44 7471 487274',
  email: 'outreach@handonweb.com',
  address: {
    street: 'Riverside Innovation Centre, 1 Castle Dr',
    city: 'Chester',
    postcode: 'CH1 1SL',
    country: 'GB'
  }
});

// FAQ page
const faq = generateJsonLd('FAQ', {
  questions: [
    { question: 'How much does a chatbot cost?', answer: 'Prices start from £500.' },
    { question: 'How long does setup take?', answer: 'Usually 1-2 weeks.' }
  ]
});
```

## Supported JSON-LD Types

- `Organization` — company info, logo, social links
- `LocalBusiness` — address, phone, opening hours, geo coordinates
- `Article` — blog posts with author, dates, publisher
- `Product` — name, price, brand, availability
- `FAQ` — question and answer pairs
- `BreadcrumbList` — navigation breadcrumbs

## API

### `generateMeta(options)` → `{ html, og, twitter, jsonLd }`

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `title` | string | '' | Page title |
| `description` | string | '' | Meta description |
| `url` | string | '' | Canonical URL |
| `image` | string | '' | Social sharing image URL |
| `type` | string | 'website' | Open Graph type |
| `siteName` | string | '' | Site name for OG |
| `twitterHandle` | string | '' | Twitter @handle |
| `locale` | string | 'en_GB' | Locale string |

### `validateMeta({ title, description })` → `{ valid, warnings, errors }`

Checks title length (ideal: 50-60 chars) and description length (ideal: 150-160 chars).

### `generateJsonLd(type, data)` → `string`

Returns a `<script type="application/ld+json">` tag string.

## About Hand On Web
We build AI chatbots, voice agents, and automation tools for businesses.
- 🌐 [handonweb.com](https://www.handonweb.com)
- 📧 outreach@handonweb.com
- 📍 Chester, UK

## Licence
MIT
