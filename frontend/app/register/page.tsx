'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch } from '../../lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    try {
      const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
      const result = await apiFetch<{ token: string }>('/auth/register', { method: 'POST', body: JSON.stringify(payload) });
      localStorage.setItem('avarest_token', result.token);
      router.push('/dashboard');
    } catch (err) { setError(err instanceof Error ? err.message : 'সমস্যা হয়েছে'); }
  }
  return <AuthForm title="অ্যাকাউন্ট তৈরি করুন" onSubmit={submit} error={error} register />;
}

function AuthForm({ title, onSubmit, error, register }: { title: string; onSubmit: (event: FormEvent<HTMLFormElement>) => void; error: string; register?: boolean }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-4">
      <form onSubmit={onSubmit} className="bangla-card w-full space-y-4">
        <h1 className="text-3xl font-black">{title}</h1>
        {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {register && <input name="name" className="input" placeholder="নাম" required />}
        <input name="email" type="email" className="input" placeholder="ইমেইল" required />
        <input name="password" type="password" className="input" placeholder="পাসওয়ার্ড" required minLength={8} />
        {register && <input name="organization" className="input" placeholder="প্রতিষ্ঠান (ঐচ্ছিক)" />}
        <button className="btn-primary w-full">চালিয়ে যান</button>
      </form>
    </main>
  );
}
