import { motion } from 'framer-motion';

export default function FeatureCard({ title, description, Icon }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 200 }} className="bg-white/3 p-6 rounded-lg border border-white/6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-md bg-indigo-500/90 text-white flex items-center justify-center text-lg font-bold">
          {Icon ? <Icon className="w-6 h-6" /> : null}
        </div>
        <div>
          <div className="font-semibold text-white">{title}</div>
          <div className="text-slate-300 mt-1 text-sm">{description}</div>
        </div>
      </div>
    </motion.div>
  );
}
