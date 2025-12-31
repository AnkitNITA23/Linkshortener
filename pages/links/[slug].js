import { useEffect, useState } from 'react';
import { Line, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend } from 'chart.js';
import Link from 'next/link';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend);

export default function LinkDetails({ querySlug }) {
  const [link, setLink] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    async function load() {
      const res1 = await fetch(`/api/links`);
      // try to load link by fetching all user's links and find by slug
      if (res1.ok) {
        const data1 = await res1.json();
        const found = (data1.links || []).find(l => l.slug === querySlug);
        setLink(found || null);
      }
      const res = await fetch(`/api/links/analytics/${querySlug}`);
      if (res.ok) {
        const d = await res.json();
        setStats(d.stats);
      }
    }
    load();
  }, [querySlug]);

  if (!link && !stats) return <div className="p-8">Loading...</div>;

  const lineData = {
    labels: (stats?.byDay || []).map(x => x.day),
    datasets: [{ label: 'Visits', data: (stats?.byDay || []).map(x => x.count), borderColor: '#4f46e5', backgroundColor: 'rgba(79,70,229,0.12)' }]
  };

  const pieData = {
    labels: (stats?.topReferrers || []).map(r => r.referrer),
    datasets: [{ data: (stats?.topReferrers || []).map(r => r.count), backgroundColor: ['#6366f1','#60a5fa','#34d399','#f97316','#f43f5e'] }]
  };

  return (
    <div className="min-h-screen p-8 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Link: {querySlug}</h1>
          <Link href="/dashboard" className="text-slate-600">Back</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Traffic Over Time</h3>
            <Line data={lineData} />
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Top Referrers</h3>
            <Pie data={pieData} />
          </div>
        </div>

        <div className="mt-6 bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Summary</h3>
          <div>Total visits: {stats?.total || 0}</div>
        </div>
      </div>
    </div>
  );
}

// server-side to read slug from URL
export async function getServerSideProps(ctx) {
  const { slug } = ctx.params;
  return { props: { querySlug: slug } };
}
