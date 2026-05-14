import Link from 'next/link';

export function Nav() {
  return (
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
      <Link href="/" className="text-xl font-black text-legal-900">Avarest Legal</Link>
      <div className="flex items-center gap-3 text-sm font-semibold">
        <Link href="/dashboard" className="text-slate-700">ড্যাশবোর্ড</Link>
        <Link href="/documents/new" className="btn-primary">নতুন দলিল</Link>
      </div>
    </nav>
  );
}
