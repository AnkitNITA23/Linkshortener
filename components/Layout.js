import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <Header />
      <main className="max-w-6xl mx-auto px-6">{children}</main>
      <Footer />
    </div>
  );
}
