export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-800 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between text-slate-400">
        <div className="flex items-center gap-3 mb-4 md:mb-0">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">FL</div>
          <div>
            <div className="text-white font-semibold">FastLinks</div>
            <div className="text-xs">Short links, smart analytics</div>
          </div>
        </div>

        <div className="text-sm">© {new Date().getFullYear()} FastLinks. All rights reserved.</div>
      </div>
    </footer>
  );
}
