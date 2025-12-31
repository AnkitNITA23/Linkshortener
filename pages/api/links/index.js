import connectDB from '../../../lib/mongodb';
import Link from '../../../models/Link';
import jwt from 'jsonwebtoken';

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
  await connectDB();
  const userId = getUserIdFromReq(req);
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });
  const links = await Link.find({ owner: userId }).sort({ createdAt: -1 });
  res.json({ ok: true, links });
}
