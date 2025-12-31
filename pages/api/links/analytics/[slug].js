import connectDB from '../../../../lib/mongodb';
import Link from '../../../../models/Link';

function groupByDay(visits) {
  const map = {};
  visits.forEach(v => {
    const d = new Date(v.ts).toISOString().slice(0, 10);
    map[d] = (map[d] || 0) + 1;
  });
  const entries = Object.entries(map).sort((a,b) => a[0].localeCompare(b[0]));
  return entries.map(([day, count]) => ({ day, count }));
}

export default async function handler(req, res) {
  const { slug } = req.query;
  await connectDB();
  const link = await Link.findOne({ slug });
  if (!link) return res.status(404).json({ error: 'Not found' });
  const visits = link.visits || [];
  const byDay = groupByDay(visits);
  const refMap = {};
  const uaMap = {};
  visits.forEach(v => {
    const r = v.referrer || 'direct';
    refMap[r] = (refMap[r] || 0) + 1;
    const ua = (v.ua || 'unknown').split(' ')[0];
    uaMap[ua] = (uaMap[ua] || 0) + 1;
  });
  const topReferrers = Object.entries(refMap).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([k,v])=>({ referrer:k, count:v }));
  const topUserAgents = Object.entries(uaMap).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([k,v])=>({ ua:k, count:v }));
  res.json({ ok: true, stats: { total: visits.length, byDay, topReferrers, topUserAgents } });
}
