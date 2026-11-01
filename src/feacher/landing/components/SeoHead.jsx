import { Helmet } from 'react-helmet-async';

import { OG_IMAGE, SITE_NAME, SITE_URL } from '../../../config/site';

const clean = (text = '') => String(text).replace(/\s+/g, ' ').trim();

/**
 * تگ‌های سئوی یک صفحه‌ی عمومی؛ مقدارها از فیلدهای سئوی بک‌اند می‌آیند
 * و اگر خالی بودند، مقدار پیش‌فرض (fallback) استفاده می‌شود.
 *
 * - entity     : پاسخ API (seo_title, seo_description, seo_keywords, canonical_url, image, is_index)
 * - path       : مسیر صفحه در فرانت، مثل /classified-exam (برای canonical پیش‌فرض)
 * - fallback   : { title, description }
 * - breadcrumb : [{ name, path }] بعد از «خانه»
 */
export default function SeoHead({ entity, path, fallback, breadcrumb = [], type = 'CollectionPage' }) {
  const url = `${SITE_URL}${path}`;

  const title = clean(entity?.seo_title) || `${fallback.title} | ${SITE_NAME}`;
  const description = clean(entity?.seo_description) || fallback.description;
  const keywords = clean(entity?.seo_keywords);
  const canonical = entity?.canonical_url || url;
  const image = entity?.image || OG_IMAGE;
  const robots =
    entity?.is_index === false
      ? 'noindex,follow'
      : 'index,follow,max-image-preview:large';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': type,
      name: title,
      description,
      inLanguage: 'fa',
      url: canonical,
      publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        ...breadcrumb.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 2,
          name: item.name,
          item: `${SITE_URL}${item.path}`,
        })),
      ],
    },
  ];

  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />

      {keywords && <meta name="keywords" content={keywords} />}

      <link rel="canonical" href={canonical} />

      <meta name="robots" content={robots} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="fa_IR" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
}
