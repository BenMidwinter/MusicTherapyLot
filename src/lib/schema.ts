export function siteOrigin(site: URL | undefined) {
  return (site?.href ?? 'https://thatmusictherapylot.uk/').replace(/\/$/, '');
}

export function canonicalHref(site: URL | undefined, pathname: string) {
  const origin = siteOrigin(site);
  const path = !pathname || pathname === '/' ? '/' : pathname.endsWith('/') ? pathname : `${pathname}/`;
  return new URL(path, `${origin}/`).href;
}

const areaServed = [
  { '@type': 'Place', name: 'Walthamstow' },
  { '@type': 'AdministrativeArea', name: 'Waltham Forest' },
  { '@type': 'Place', name: 'East London' },
  { '@type': 'Country', name: 'United Kingdom' },
];

export function serviceJsonLd(input: {
  siteUrl: string;
  canonical: string;
  name: string;
  serviceType: string;
  description: string;
}) {
  const { siteUrl, canonical, name, serviceType, description } = input;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${canonical}#service`,
    name,
    serviceType,
    description,
    url: canonical,
    provider: [{ '@id': `${siteUrl}/#practice` }, { '@id': `${siteUrl}/#practitioner` }],
    areaServed,
    inLanguage: 'en-GB',
  };
}

export function blogPostingJsonLd(input: {
  siteUrl: string;
  canonical: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
}) {
  const { siteUrl, canonical, title, description, datePublished, dateModified } = input;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${canonical}#article`,
    headline: title,
    description,
    datePublished,
    dateModified,
    inLanguage: 'en-GB',
    author: { '@id': `${siteUrl}/#practitioner` },
    publisher: { '@id': `${siteUrl}/#practice` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${canonical}#webpage` },
    url: canonical,
  };
}
