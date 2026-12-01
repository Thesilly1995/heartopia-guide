import Head from 'expo-router/head';

const BASE_URL = 'https://heartopia-guide-nine.vercel.app';

/**
 * Per-pagina titel/omschrijving/canonical voor de web-export. Zonder dit erft elke
 * route de site-brede defaults uit `app/+html.tsx` (incl. een canonical die altijd
 * naar "/" wijst) — dat vertelt zoekmachines dat elke pagina een kopie van de
 * homepage is. Werkt alleen client-side (geen SSR bij `web.output: "static"`),
 * maar Google's renderer pikt dit alsnog op in de tweede (JS-)crawl-fase.
 */
export function SeoHead({ path, title, description }: { path: string; title: string; description: string }) {
  const url = `${BASE_URL}${path}`;
  const fullTitle = `${title} — Heartopedia`;
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
    </Head>
  );
}
