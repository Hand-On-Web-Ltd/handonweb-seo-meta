const assert = require('assert');
const { generateMeta, validateMeta, generateJsonLd } = require('../index');

// Test 1: generateMeta returns all parts
const meta = generateMeta({
  title: 'Test Page Title for SEO',
  description: 'This is a test description for the page that should be long enough.',
  url: 'https://example.com/test',
  image: 'https://example.com/image.jpg',
  siteName: 'Example Site',
  twitterHandle: '@example'
});
assert.ok(meta.html.includes('<title>'), 'HTML has title tag');
assert.ok(meta.html.includes('og:title'), 'HTML has OG title');
assert.ok(meta.html.includes('twitter:card'), 'HTML has Twitter card');
assert.ok(meta.html.includes('application/ld+json'), 'HTML has JSON-LD');
assert.strictEqual(meta.og['og:title'], 'Test Page Title for SEO', 'OG title matches');
assert.strictEqual(meta.twitter['twitter:card'], 'summary_large_image', 'Large image card when image provided');
assert.strictEqual(meta.twitter['twitter:site'], '@example', 'Twitter handle set');
console.log('✓ Test 1: generateMeta returns correct output');

// Test 2: generateMeta without image uses summary card
const meta2 = generateMeta({ title: 'No Image', description: 'Desc' });
assert.strictEqual(meta2.twitter['twitter:card'], 'summary', 'Summary card without image');
console.log('✓ Test 2: Summary card when no image');

// Test 3: validateMeta - good values
const valid = validateMeta({
  title: 'This Is a Good Title That Hits the Sweet Spot Here',
  description: 'This is a well-written meta description that gives search engines and users a clear idea of what the page is about. It hits the ideal length for display in search results nicely.'
});
assert.strictEqual(valid.valid, true, 'Valid meta passes');
assert.strictEqual(valid.errors.length, 0, 'No errors');
console.log('✓ Test 3: Valid meta passes validation');

// Test 4: validateMeta - missing title
const missing = validateMeta({ title: '', description: 'Something' });
assert.strictEqual(missing.valid, false, 'Missing title fails');
assert.ok(missing.errors.some(e => e.includes('Title')), 'Error mentions title');
console.log('✓ Test 4: Missing title fails validation');

// Test 5: validateMeta - title too long
const longTitle = validateMeta({
  title: 'This title is way too long and will definitely be truncated by Google in search results because it exceeds the maximum length',
  description: 'OK description here.'
});
assert.ok(longTitle.errors.length > 0 || longTitle.warnings.length > 0, 'Long title flagged');
console.log('✓ Test 5: Long title gets warnings/errors');

// Test 6: generateJsonLd - LocalBusiness
const lb = generateJsonLd('LocalBusiness', {
  name: 'Test Business',
  url: 'https://test.com',
  phone: '+44 123 456 7890',
  address: { street: '1 High St', city: 'Chester', postcode: 'CH1 1AA' }
});
assert.ok(lb.includes('LocalBusiness'), 'Contains LocalBusiness type');
assert.ok(lb.includes('PostalAddress'), 'Contains address');
assert.ok(lb.includes('application/ld+json'), 'Wrapped in script tag');
console.log('✓ Test 6: generateJsonLd LocalBusiness works');

// Test 7: generateJsonLd - FAQ
const faq = generateJsonLd('FAQ', {
  questions: [
    { question: 'What is this?', answer: 'A test.' },
    { question: 'Is it good?', answer: 'Yes.' }
  ]
});
assert.ok(faq.includes('FAQPage'), 'Contains FAQPage type');
assert.ok(faq.includes('What is this?'), 'Contains question text');
console.log('✓ Test 7: generateJsonLd FAQ works');

// Test 8: generateJsonLd - BreadcrumbList
const bc = generateJsonLd('BreadcrumbList', {
  items: [
    { name: 'Home', url: 'https://example.com' },
    { name: 'Blog', url: 'https://example.com/blog' }
  ]
});
assert.ok(bc.includes('BreadcrumbList'), 'Contains BreadcrumbList');
assert.ok(bc.includes('"position": 1'), 'First position is 1');
console.log('✓ Test 8: generateJsonLd BreadcrumbList works');

// Test 9: HTML escaping
const escaped = generateMeta({ title: 'Title with "quotes" & <tags>', description: 'Desc' });
assert.ok(!escaped.html.includes('"quotes"'), 'Quotes are escaped');
assert.ok(escaped.html.includes('&amp;'), 'Ampersand is escaped');
console.log('✓ Test 9: HTML escaping works');

console.log('\nAll 9 tests passed ✅');
