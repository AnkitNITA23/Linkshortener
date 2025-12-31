import mongoose from 'mongoose';

const VisitSchema = new mongoose.Schema({
  ts: { type: Date, default: Date.now },
  ip: String,
  referrer: String,
  ua: String
});

const LinkSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  url: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
  visits: [VisitSchema]
}, { timestamps: true });

export default mongoose.models.Link || mongoose.model('Link', LinkSchema);
