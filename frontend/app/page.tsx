import Link from 'next/link';
import { Nav } from '../components/Nav';

const modules = ['AI দলিল জেনারেটর', 'স্ট্যাম্প পেপার PDF', 'দাগ/খতিয়ান সার্চ', 'সাবস্ক্রিপশন প্রস্তুত'];

export default function HomePage() {
  return (
    <main>
      <Nav />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.1fr_.9fr] md:items-center">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-legal-50 px-4 py-2 text-sm font-bold text-legal-700">বাংলাদেশের মুহুরীদের জন্য SaaS</p>
          <h1 className="text-4xl font-black leading-tight text-ink md:text-6xl">AI দিয়ে পেশাদার বাংলা দলিল তৈরি করুন।</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">Avarest Legal মুহুরী, আইন সহকারী ও ডিজিটাল সেবা কেন্দ্রের জন্য দ্রুত দলিল খসড়া, সুরক্ষিত সংরক্ষণ এবং প্রিন্ট-রেডি PDF ওয়ার্কফ্লো দেয়।</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register" className="btn-primary">ফ্রি শুরু করুন</Link>
            <Link href="/login" className="btn-secondary">লগইন</Link>
          </div>
        </div>
        <div className="bangla-card">
          <h2 className="text-2xl font-black">MVP মডিউল</h2>
          <div className="mt-6 grid gap-3">
            {modules.map((item) => <div key={item} className="rounded-2xl bg-slate-50 p-4 font-semibold">✓ {item}</div>)}
          </div>
        </div>
      </section>
    </main>
  );
}
