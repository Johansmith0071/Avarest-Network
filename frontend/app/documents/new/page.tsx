'use client';

import { FormEvent, useState } from 'react';
import { Nav } from '../../../components/Nav';
import { apiFetch } from '../../../lib/api';
import { downloadPdf } from '../../../lib/downloadPdf';

const fields = [
  ['buyerName', 'ক্রেতার নাম'], ['sellerName', 'বিক্রেতার নাম'], ['fatherOrHusbandName', 'পিতা/স্বামীর নাম'], ['nid', 'NID'],
  ['address', 'ঠিকানা'], ['dagNumber', 'দাগ নম্বর'], ['khotianNumber', 'খতিয়ান নম্বর'], ['mouza', 'মৌজা'],
  ['landType', 'জমির ধরন'], ['landArea', 'জমির পরিমাণ'], ['totalPrice', 'মোট মূল্য'], ['date', 'তারিখ']
];

type CreatedDoc = { id: string; title: string; generatedText: string };

export default function NewDocumentPage() {
  const [doc, setDoc] = useState<CreatedDoc | null>(null);
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    try {
      const res = await apiFetch<{ document: CreatedDoc }>('/documents', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget).entries())) });
      setDoc(res.document);
    } catch (err) { setError(err instanceof Error ? err.message : 'সমস্যা হয়েছে'); }
  }
  return (
    <main>
      <Nav />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[.9fr_1.1fr]">
        <form onSubmit={submit} className="bangla-card grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2"><p className="font-bold text-legal-700">৩–৪ ধাপের দ্রুত ওয়ার্কফ্লো</p><h1 className="text-3xl font-black">AI দলিল জেনারেটর</h1></div>
          {error && <p className="md:col-span-2 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          {fields.map(([name, label]) => <input key={name} name={name} className="input" placeholder={label} />)}
          <button className="btn-primary md:col-span-2">দলিল তৈরি করুন</button>
        </form>
        <article className="bangla-card min-h-[520px]">
          <h2 className="text-2xl font-black">খসড়া প্রিভিউ</h2>
          <pre className="mt-5 whitespace-pre-wrap rounded-2xl bg-slate-50 p-5 font-sans leading-8 text-slate-700">{doc?.generatedText ?? 'তথ্য পূরণ করে AI দলিল তৈরি করুন। অনুপস্থিত তথ্য [তথ্য প্রয়োজন] হিসেবে দেখানো হবে।'}</pre>
          {doc && <button className="btn-primary mt-5 inline-block" onClick={() => downloadPdf(doc.id)}>PDF ডাউনলোড</button>}
        </article>
      </section>
    </main>
  );
}
