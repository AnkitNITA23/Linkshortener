import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import { HiBolt, HiChartBar, HiLockClosed } from 'react-icons/hi';

export default function Home() {
  return (
    <>
      <Hero />

      <section id="features" className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-white mb-6">Powerful features that scale with you</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard Icon={HiBolt} title="Fast & Reliable" description="Shorten links with instant redirects and minimal latency." />
          <FeatureCard Icon={HiChartBar} title="Analytics" description="Real-time reporting: visits, referrers, and user agents." />
          <FeatureCard Icon={HiLockClosed} title="Secure" description="Secure user accounts, JWT auth, and safe redirect handling." />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white/3 p-8 rounded-lg container-card">
          <h3 className="text-xl font-semibold text-white mb-3">Get started in seconds</h3>
          <p className="text-slate-300">Sign up for a free account and start shortening links with detailed analytics.</p>
        </div>
      </section>
    </>
  );
}
