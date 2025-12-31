import connectDB from '../../../lib/mongodb';
import Link from '../../../models/Link';

export default async function handler(req, res) {
  const { slug } = req.query;
  await connectDB();
  const link = await Link.findOne({ slug });
  if (!link) return res.status(404).json({ error: 'Not found' });
  // record visit
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const ref = req.headers.referer || req.headers.referrer || '';
  const ua = req.headers['user-agent'] || '';
  link.visits.push({ ip, referrer: ref, ua });
  await link.save();
  // redirect
  res.writeHead(307, { Location: link.url });
  res.end();
}
