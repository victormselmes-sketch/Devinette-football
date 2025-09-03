export default async function handler(req, res) {
  try {
    const lang = (req.query.lang || 'fr').toString();
    const base = lang === 'fr' ? 'https://fr.wikipedia.org' : 'https://en.wikipedia.org';
    const url = `${base}/w/api.php?action=query&generator=random&grnnamespace=0&grnlimit=1&prop=categories&format=json&origin=*`;
    const r = await fetch(url);
    const j = await r.json();
    const pages = j?.query?.pages || {};
    const page = Object.values(pages)[0];
    if (!page) return res.status(500).json({ error: 'No page' });
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate');
    res.status(200).json({ title: page.title, categories: page.categories || [] });
  } catch (e) {
    res.status(500).json({ error: e?.message || 'unknown' });
  }
}
