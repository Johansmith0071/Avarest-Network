'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch } from '../../lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    try {
      const result = await apiFetch<{ token: string }>('/auth/login', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget).entries())) });
      localStorage.setItem('avarest_token', result.token);
      router.push('/dashboard');
    } catch (err) { setError(err instanceof Error ? err.message : 'সমস্যা হয়েছে'); }
  }
  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-4">
      <form onSubmit={submit} className="bangla-card w-full space-y-4">
        <h1 className="text-3xl font-black">লগইন</h1>
        {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <input name="email" type="email" className="input" placeholder="ইমেইল" required />
        <input name="password" type="password" className="input" placeholder="পাসওয়ার্ড" required />
        <button className="btn-primary w-full">লগইন করুন</button>
      </form>
    </main>
  );
}
