export default async function handler(req, res) {
  try {
    const lang = (req.query.lang || 'fr').toString();
    const title = (req.query.title || '').toString();
    if (!title) return res.status(400).json({ error: 'title required' });
    const base = lang === 'fr' ? 'https://fr.wikipedia.org' : 'https://en.wikipedia.org';
    const url = `${base}/w/api.php?action=parse&page=${encodeURIComponent(title)}&prop=text|images|categories|properties|links|externallinks&formatversion=2&format=json&redirects=1&origin=*`;
    const r = await fetch(url);
    const j = await r.json();
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate');
    res.status(200).json(j);
  } catch (e) {
    res.status(500).json({ error: e?.message || 'unknown' });
  }
}
