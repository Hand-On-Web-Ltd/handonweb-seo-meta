/**
 * handonweb-seo-meta
 * Generate and validate SEO meta tags, Open Graph, Twitter Cards, and JSON-LD structured data.
 * Zero dependencies.
 */

/**
 * Escape HTML special characters.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Generate a full set of SEO meta tags including Open Graph, Twitter Card, and JSON-LD.
 *
 * @param {Object} options
 * @param {string} options.title - Page title
 * @param {string} options.description - Page description
 * @param {string} [options.url] - Canonical URL
 * @param {string} [options.image] - Image URL for social sharing
 * @param {string} [options.type='website'] - Open Graph type
 * @param {string} [options.siteName] - Site name
 * @param {string} [options.twitterHandle] - Twitter handle (e.g. @example)
 * @param {string} [options.locale='en_GB'] - Locale string
 * @returns {{ html: string, og: Object, twitter: Object, jsonLd: Object }}
 *
 * @example
 * const { html } = generateMeta({
 *   title: 'My Page',
 *   description: 'A page about things.',
 *   url: 'https://example.com/page',
 *   image: 'https://example.com/image.jpg',
 *   siteName: 'Example Site'
 * });
 * // Insert html into your <head>
 */
function generateMeta(options = {}) {
  const title = options.title || '';
  const description = options.description || '';
  const url = options.url || '';
  const image = options.image || '';
  const type = options.type || 'website';
  const siteName = options.siteName || '';
  const twitterHandle = options.twitterHandle || '';
  const locale = options.locale || 'en_GB';

  // Open Graph tags
  const og = {
    'og:title': title,
    'og:description': description,
    'og:type': type,
    'og:locale': locale
  };
  if (url) og['og:url'] = url;
  if (image) og['og:image'] = image;
  if (siteName) og['og:site_name'] = siteName;

  // Twitter Card tags
  const twitter = {
    'twitter:card': image ? 'summary_large_image' : 'summary',
    'twitter:title': title,
    'twitter:description': description
  };
  if (image) twitter['twitter:image'] = image;
  if (twitterHandle) twitter['twitter:site'] = twitterHandle;

  // JSON-LD WebPage
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description: description
  };
  if (url) jsonLd.url = url;
  if (image) jsonLd.image = image;

  // Build HTML string
  const lines = [];
  lines.push(`<title>${escapeHtml(title)}</title>`);
  lines.push(`<meta name="description" content="${escapeHtml(description)}">`);
  if (url) lines.push(`<link rel="canonical" href="${escapeHtml(url)}">`);

  Object.entries(og).forEach(([prop, content]) => {
    lines.push(`<meta property="${prop}" content="${escapeHtml(content)}">`);
  });

  Object.entries(twitter).forEach(([name, content]) => {
    lines.push(`<meta name="${name}" content="${escapeHtml(content)}">`);
  });

  lines.push(`<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`);

  return {
    html: lines.join('\n'),
    og,
    twitter,
    jsonLd
  };
}

/**
 * Validate SEO meta tag values and return warnings/errors.
 *
 * @param {Object} options
 * @param {string} options.title - Page title to validate
 * @param {string} options.description - Meta description to validate
 * @returns {{ valid: boolean, warnings: string[], errors: string[] }}
 *
 * @example
 * const result = validateMeta({ title: 'Hi', description: 'Short.' });
 * // result.warnings → ['Title is too short...']
 */
function validateMeta(options = {}) {
  const warnings = [];
  const errors = [];

  const title = options.title || '';
  const description = options.description || '';

  // Title checks
  if (!title) {
    errors.push('Title is missing.');
  } else {
    if (title.length < 30) warnings.push(`Title is quite short (${title.length} chars). Aim for 50-60 characters.`);
    else if (title.length < 50) warnings.push(`Title could be longer (${title.length} chars). Ideal is 50-60 characters.`);
    if (title.length > 60) warnings.push(`Title may be truncated in search results (${title.length} chars). Keep it under 60.`);
    if (title.length > 70) errors.push(`Title is too long (${title.length} chars). Google will cut it off.`);
  }

  // Description checks
  if (!description) {
    errors.push('Description is missing.');
  } else {
    if (description.length < 70) warnings.push(`Description is quite short (${description.length} chars). Aim for 150-160 characters.`);
    else if (description.length < 150) warnings.push(`Description could be longer (${description.length} chars). Ideal is 150-160 characters.`);
    if (description.length > 160) warnings.push(`Description may be truncated (${description.length} chars). Keep it under 160.`);
    if (description.length > 200) errors.push(`Description is too long (${description.length} chars). Google will cut it off.`);
  }

  return {
    valid: errors.length === 0,
    warnings,
    errors
  };
}

/**
 * Generate a JSON-LD structured data string for a given schema type.
 *
 * @param {string} type - Schema type: Organization, LocalBusiness, Article, Product, FAQ, BreadcrumbList
 * @param {Object} data - Data for the schema
 * @returns {string} JSON-LD script tag string
 *
 * @example
 * const jsonLd = generateJsonLd('LocalBusiness', {
 *   name: 'My Shop',
 *   url: 'https://myshop.com',
 *   phone: '+44 1234 567890',
 *   address: { street: '1 High St', city: 'Chester', postcode: 'CH1 1AA', country: 'GB' }
 * });
 */
function generateJsonLd(type, data = {}) {
  let schema = { '@context': 'https://schema.org' };

  switch (type) {
    case 'Organization':
      schema['@type'] = 'Organization';
      if (data.name) schema.name = data.name;
      if (data.url) schema.url = data.url;
      if (data.logo) schema.logo = data.logo;
      if (data.description) schema.description = data.description;
      if (data.email) schema.email = data.email;
      if (data.phone) schema.telephone = data.phone;
      if (data.sameAs) schema.sameAs = data.sameAs;
      break;

    case 'LocalBusiness':
      schema['@type'] = 'LocalBusiness';
      if (data.name) schema.name = data.name;
      if (data.url) schema.url = data.url;
      if (data.phone) schema.telephone = data.phone;
      if (data.email) schema.email = data.email;
      if (data.description) schema.description = data.description;
      if (data.image) schema.image = data.image;
      if (data.priceRange) schema.priceRange = data.priceRange;
      if (data.address) {
        schema.address = {
          '@type': 'PostalAddress',
          streetAddress: data.address.street,
          addressLocality: data.address.city,
          postalCode: data.address.postcode,
          addressCountry: data.address.country || 'GB'
        };
      }
      if (data.geo) {
        schema.geo = { '@type': 'GeoCoordinates', latitude: data.geo.lat, longitude: data.geo.lng };
      }
      if (data.openingHours) schema.openingHoursSpecification = data.openingHours;
      break;

    case 'Article':
      schema['@type'] = 'Article';
      if (data.headline) schema.headline = data.headline;
      if (data.description) schema.description = data.description;
      if (data.author) schema.author = { '@type': 'Person', name: data.author };
      if (data.datePublished) schema.datePublished = data.datePublished;
      if (data.dateModified) schema.dateModified = data.dateModified;
      if (data.image) schema.image = data.image;
      if (data.url) schema.mainEntityOfPage = data.url;
      if (data.publisher) {
        schema.publisher = { '@type': 'Organization', name: data.publisher };
        if (data.publisherLogo) schema.publisher.logo = { '@type': 'ImageObject', url: data.publisherLogo };
      }
      break;

    case 'Product':
      schema['@type'] = 'Product';
      if (data.name) schema.name = data.name;
      if (data.description) schema.description = data.description;
      if (data.image) schema.image = data.image;
      if (data.brand) schema.brand = { '@type': 'Brand', name: data.brand };
      if (data.sku) schema.sku = data.sku;
      if (data.price !== undefined) {
        schema.offers = {
          '@type': 'Offer',
          price: data.price,
          priceCurrency: data.currency || 'GBP',
          availability: data.availability || 'https://schema.org/InStock'
        };
        if (data.url) schema.offers.url = data.url;
      }
      break;

    case 'FAQ':
      schema['@type'] = 'FAQPage';
      if (Array.isArray(data.questions)) {
        schema.mainEntity = data.questions.map(q => ({
          '@type': 'Question',
          name: q.question,
          acceptedAnswer: { '@type': 'Answer', text: q.answer }
        }));
      }
      break;

    case 'BreadcrumbList':
      schema['@type'] = 'BreadcrumbList';
      if (Array.isArray(data.items)) {
        schema.itemListElement = data.items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          item: item.url
        }));
      }
      break;

    default:
      schema['@type'] = type;
      Object.assign(schema, data);
  }

  return `<script type="application/ld+json">${JSON.stringify(schema, null, 2)}</script>`;
}

module.exports = { generateMeta, validateMeta, generateJsonLd };
