'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Nav } from '../../components/Nav';
import { apiFetch } from '../../lib/api';
import { downloadPdf } from '../../lib/downloadPdf';

type Document = { id: string; title: string; type: string; createdAt: string };
type Activity = { id: string; action: string; createdAt: string };

export default function DashboardPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [activity, setActivity] = useState<Activity[]>([]);

  useEffect(() => {
    apiFetch<{ documents: Document[] }>('/documents').then((res) => setDocuments(res.documents)).catch(() => setDocuments([]));
    apiFetch<{ activity: Activity[] }>('/activity').then((res) => setActivity(res.activity)).catch(() => setActivity([]));
  }, []);

  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-bold text-legal-700">মুহুরী ওয়ার্কস্পেস</p>
            <h1 className="text-4xl font-black">ড্যাশবোর্ড</h1>
          </div>
          <Link className="btn-primary" href="/documents/new">নতুন দলিল তৈরি</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <Stat label="সংরক্ষিত দলিল" value={documents.length.toString()} />
          <Stat label="ফ্রি প্ল্যান সীমা" value="৫/মাস" />
          <Stat label="PDF এক্সপোর্ট" value="প্রস্তুত" />
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_.8fr]">
          <div className="bangla-card">
            <h2 className="mb-4 text-2xl font-black">সাম্প্রতিক দলিল</h2>
            <div className="space-y-3">
              {documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between rounded-2xl border border-slate-100 p-4">
                  <div><p className="font-bold">{doc.title}</p><p className="text-sm text-slate-500">{doc.type}</p></div>
                  <button className="btn-secondary" onClick={() => downloadPdf(doc.id)}>PDF</button>
                </div>
              ))}
              {!documents.length && <p className="text-slate-500">এখনো কোনো দলিল নেই।</p>}
            </div>
          </div>
          <div className="bangla-card">
            <h2 className="mb-4 text-2xl font-black">Activity</h2>
            {activity.slice(0, 8).map((item) => <p key={item.id} className="border-b py-3 text-sm">{item.action}</p>)}
          </div>
        </div>
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return <div className="bangla-card"><p className="text-sm font-bold text-slate-500">{label}</p><p className="mt-2 text-3xl font-black">{value}</p></div>;
}
