import connectDB from '../../../lib/mongodb';
import Link from '../../../models/Link';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

function getUserIdFromReq(req) {
  const cookie = req.headers.cookie || '';
  const match = cookie.match(/token=([^;]+)/);
  if (!match) return null;
  try {
    const data = jwt.verify(match[1], process.env.JWT_SECRET || 'dev');
    return data.sub;
  } catch (e) {
    return null;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  await connectDB();
  const userId = getUserIdFromReq(req);
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });
  const { url, slug, title } = req.body;
  if (!url) return res.status(400).json({ error: 'Missing url' });
  const finalSlug = slug || crypto.randomBytes(3).toString('hex');
  const exists = await Link.findOne({ slug: finalSlug });
  if (exists) return res.status(400).json({ error: 'Slug taken' });
  const link = await Link.create({ slug: finalSlug, url, owner: userId, title });
  res.json({ ok: true, link });
}
