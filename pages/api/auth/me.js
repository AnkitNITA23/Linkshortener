import connectDB from '../../../lib/mongodb';
import User from '../../../models/User';
import jwt from 'jsonwebtoken';

export default async function handler(req, res) {
  try {
    await connectDB();
  } catch (err) {
    console.error('DB connect error (me):', err);
    return res.status(500).json({ error: 'Database connection error' });
  }

  const cookie = req.headers.cookie || '';
  const match = cookie.match(/token=([^;]+)/);
  if (!match) return res.status(200).json({ user: null });

  try {
    const data = jwt.verify(match[1], process.env.JWT_SECRET || 'dev');
    const user = await User.findById(data.sub).select('-password');
    if (!user) return res.status(200).json({ user: null });
    res.json({ user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error('Auth me error:', err);
    res.status(200).json({ user: null });
  }
}
