'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';

export default function Dashboard() {
    const [user, setUser] = useState(null);
    const [progress, setProgress] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [reload, setReload] = useState(0);
    const router = useRouter();

    useEffect(() => {
        if (!localStorage.getItem('token')) {
            router.push('/login');
            return;
        }
        let active = true;
        const load = async () => {
            setLoading(true);
            setError('');
            try {
                const [userResponse, progressResponse] = await Promise.all([
                    api.get('/auth/me'),
                    api.get('/roadmaps/my/progress')
                ]);
                if (!active) return;
                setUser(userResponse.data.user);
                setProgress(progressResponse.data.progress || []);
            } catch {
                if (active) setError('We could not load your dashboard. Please try again.');
            } finally {
                if (active) setLoading(false);
            }
        };
        load();
        return () => { active = false; };
    }, [router, reload]);

    if (loading) {
        return <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6"><div className="h-40 animate-pulse rounded-3xl bg-white" /><div className="mt-5 grid gap-4 sm:grid-cols-3">{[0, 1, 2].map((item) => <div key={item} className="h-28 animate-pulse rounded-2xl bg-white" />)}</div></div>;
    }

    if (error || !user) {
        return (
            <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-xl font-bold text-rose-700" aria-hidden="true">!</span>
                <h1 className="mt-5 text-2xl font-bold text-slate-950">Your dashboard could not load</h1>
                <p className="mt-2 text-slate-600">{error || 'Please sign in to continue.'}</p>
                <div className="mt-6 flex justify-center gap-3">
                    <button className="btn btn-secondary" onClick={() => setReload((value) => value + 1)}>Try again</button>
                    <Link href="/login" className="btn btn-primary">Sign in</Link>
                </div>
            </div>
        );
    }

    const activeRoadmaps = progress.filter((item) => !item.isCompleted).length;
    const firstName = user.name?.trim().split(/\s+/)[0] || 'there';

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-stone-50">
            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
                <header className="flex flex-col justify-between gap-5 rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-8">
                    <div>
                        <span className="auth-eyebrow">Your workspace</span>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Welcome, {firstName}</h1>
                        <p className="mt-2 text-sm leading-6 text-slate-600">Keep your ideas, plans, and progress moving in one place.</p>
                    </div>
                    <Link href="/ideas" className="btn btn-primary">Explore ideas <span aria-hidden="true">→</span></Link>
                </header>

                {!user.profileCompleted && (
                    <section className="mt-5 flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between" aria-labelledby="profile-setup-heading">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wide text-amber-800">Make it personal</span>
                            <h2 id="profile-setup-heading" className="mt-1 font-bold text-slate-900">Add your skills to get better-matched ideas</h2>
                            <p className="mt-1 text-sm text-slate-600">It only takes a moment, and you can update your choices later.</p>
                        </div>
                        <Link href="/assessment" className="btn shrink-0 bg-white text-amber-900 ring-1 ring-amber-200 hover:bg-amber-100">Choose my skills</Link>
                    </section>
                )}

                <section className="mt-5 grid gap-4 sm:grid-cols-3" aria-label="Your account at a glance">
                    {[
                        { label: 'Skills selected', value: user.skills?.length || 0, note: 'Strengths in your profile' },
                        { label: 'Saved ideas', value: user.bookmarks?.length || 0, note: 'Ideas to revisit' },
                        { label: 'Active roadmaps', value: activeRoadmaps, note: 'Plans in progress' }
                    ].map((item) => (
                        <article key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <p className="text-sm font-semibold text-slate-500">{item.label}</p>
                            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-950">{item.value}</p>
                            <p className="mt-1 text-xs text-slate-400">{item.note}</p>
                        </article>
                    ))}
                </section>

                <section className="mt-9" aria-labelledby="progress-heading">
                    <div className="flex items-end justify-between gap-4">
                        <div>
                            <span className="auth-eyebrow">Keep going</span>
                            <h2 id="progress-heading" className="mt-2 text-2xl font-bold tracking-tight text-slate-950">Your roadmaps</h2>
                        </div>
                        {progress.length > 0 && <Link href="/ideas" className="text-sm font-semibold text-emerald-700 hover:text-emerald-900">Find another idea →</Link>}
                    </div>

                    {progress.length === 0 ? (
                        <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
                            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-lg font-bold text-emerald-700" aria-hidden="true">1</span>
                            <h3 className="mt-4 font-bold text-slate-900">Your first roadmap starts with an idea</h3>
                            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">Browse the sample ideas, choose one that fits, and start a practical plan.</p>
                            <Link href="/ideas" className="btn btn-primary mt-5">Browse business ideas</Link>
                        </div>
                    ) : (
                        <div className="mt-4 grid gap-4 md:grid-cols-2">
                            {progress.map((item) => item.roadmap && (
                                <Link key={item._id} href={`/roadmaps/${item.roadmap._id}`} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <span className="text-xs font-bold uppercase tracking-wide text-emerald-700">{item.isCompleted ? 'Completed' : 'In progress'}</span>
                                            <h3 className="mt-2 font-bold text-slate-950 group-hover:text-emerald-800">{item.roadmap.title}</h3>
                                        </div>
                                        <span className="text-lg font-bold text-emerald-800">{item.completionPercentage || 0}%</span>
                                    </div>
                                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                                        <div className="h-full rounded-full bg-emerald-600 transition-all" style={{ width: `${item.completionPercentage || 0}%` }} />
                                    </div>
                                    <p className="mt-3 line-clamp-2 text-sm text-slate-500">{item.roadmap.description}</p>
                                </Link>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}
