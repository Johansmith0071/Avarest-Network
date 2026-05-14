'use client';

import { FormEvent, useState } from 'react';
import { Nav } from '../../components/Nav';
import { apiFetch } from '../../lib/api';

type LandRecord = { dagNumber: string; khotianNumber: string; mouza: string; ownerName: string; landSize: string; landType: string };

export default function LandSearchPage() {
  const [records, setRecords] = useState<LandRecord[]>([]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams(Object.fromEntries(new FormData(event.currentTarget).entries()) as globalThis.Record<string, string>);
    const res = await apiFetch<{ records: LandRecord[] }>(`/land/search?${params.toString()}`);
    setRecords(res.records);
  }
  return (
    <main><Nav /><section className="mx-auto max-w-4xl px-4 py-8"><form onSubmit={submit} className="bangla-card grid gap-4 md:grid-cols-3"><h1 className="text-3xl font-black md:col-span-3">দাগ ও খতিয়ান সার্চ</h1><input name="dagNumber" className="input" placeholder="দাগ নম্বর" /><input name="khotianNumber" className="input" placeholder="খতিয়ান নম্বর" /><button className="btn-primary">সার্চ</button></form><div className="mt-6 space-y-3">{records.map((record) => <div key={`${record.dagNumber}-${record.khotianNumber}`} className="bangla-card"><p className="font-black">{record.ownerName}</p><p>{record.mouza} · {record.landSize} · {record.landType}</p></div>)}</div></section></main>
  );
}
