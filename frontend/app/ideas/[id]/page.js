'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export default function IdeaDetail() {
    const params = useParams();
    const router = useRouter();
    const ideaId = params.id;
    const [idea, setIdea] = useState(null);
    const [bookmarked, setBookmarked] = useState(false);
    const [loading, setLoading] = useState(true);
    const [savingBookmark, setSavingBookmark] = useState(false);
    const [starting, setStarting] = useState(false);
    const [error, setError] = useState('');
    const [actionError, setActionError] = useState('');
    const [reload, setReload] = useState(0);

    useEffect(() => {
        let active = true;
        const load = async () => {
            setLoading(true);
            setError('');
            try {
                const { data } = await api.get(`/ideas/${ideaId}`);
                if (active) setIdea(data.idea);
            } catch (requestError) {
                if (active) setError(requestError.response?.status === 404 ? 'This business idea could not be found.' : 'We could not load this idea. Please try again.');
            } finally {
                if (active) setLoading(false);
            }
        };
        load();
        return () => { active = false; };
    }, [ideaId, reload]);

    useEffect(() => {
        try {
            const savedUser = JSON.parse(localStorage.getItem('user') || 'null');
            const savedIds = (savedUser?.bookmarks || []).map((bookmark) => String(bookmark?._id || bookmark));
            setBookmarked(savedIds.includes(String(ideaId)));
        } catch {
            setBookmarked(false);
        }
    }, [ideaId]);

    const bookmark = async () => {
        if (!localStorage.getItem('token')) {
            router.push('/login');
            return;
        }
        if (savingBookmark) return;
        setSavingBookmark(true);
        setActionError('');
        try {
            const { data } = await api.post(`/users/bookmarks/${ideaId}`);
            setBookmarked((data.bookmarks || []).some((id) => String(id) === String(ideaId)));
        } catch {
            setActionError('We could not update your saved ideas. Please try again.');
        } finally {
            setSavingBookmark(false);
        }
    };

    const startRoadmap = async () => {
        if (!idea?.roadmap?._id) return;
        if (!localStorage.getItem('token')) {
            router.push('/login');
            return;
        }
        if (starting) return;
        setStarting(true);
        setActionError('');
        try {
            await api.post(`/roadmaps/${idea.roadmap._id}/start`);
            router.push(`/roadmaps/${idea.roadmap._id}`);
        } catch {
            setActionError('We could not start this roadmap. Please try again.');
            setStarting(false);
        }
    };

    if (loading) {
        return <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6"><div className="h-96 animate-pulse rounded-3xl bg-white p-7 shadow-sm"><div className="h-5 w-24 rounded bg-slate-100" /><div className="mt-8 h-9 w-3/4 rounded bg-slate-100" /><div className="mt-5 h-4 w-full rounded bg-slate-50" /><div className="mt-2 h-4 w-5/6 rounded bg-slate-50" /></div></div>;
    }

    if (error || !idea) {
        return (
            <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-xl font-bold text-rose-700" aria-hidden="true">!</span>
                <h1 className="mt-5 text-2xl font-bold text-slate-950">We could not open that idea</h1>
                <p className="mt-2 text-slate-600">{error || 'Please return to the idea list and choose another.'}</p>
                <div className="mt-6 flex justify-center gap-3">
                    <button className="btn btn-secondary" onClick={() => setReload((value) => value + 1)}>Try again</button>
                    <Link className="btn btn-primary" href="/ideas">Browse ideas</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-stone-50">
            <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
                <Link href="/ideas" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950"><span aria-hidden="true">←</span> All business ideas</Link>

                <section className="mt-5 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-100 bg-gradient-to-br from-emerald-50 via-white to-amber-50 px-5 py-8 sm:px-8 sm:py-10">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                            <div className="max-w-3xl">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-100">{idea.category}</span>
                                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">{idea.difficulty}</span>
                                </div>
                                <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{idea.title}</h1>
                                <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{idea.description}</p>
                            </div>
                            <button onClick={bookmark} disabled={savingBookmark} className="btn btn-secondary shrink-0">
                                {savingBookmark ? 'Saving…' : bookmarked ? 'Saved to your list' : 'Save this idea'}
                            </button>
                        </div>
                    </div>

                    <div className="px-5 py-6 sm:px-8 sm:py-8">
                        {actionError && <p className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800" role="alert">{actionError}</p>}

                        <div className="grid gap-3 sm:grid-cols-3">
                            {[
                                { label: 'Estimated startup cost', value: currency.format(idea.estimatedStartupCost || 0) },
                                { label: 'Possible monthly income', value: idea.estimatedMonthlyIncome ? currency.format(idea.estimatedMonthlyIncome) : 'Depends on your plan' },
                                { label: 'Typical time to start', value: idea.timeToStart || 'Plan at your pace' }
                            ].map((item) => (
                                <div key={item.label} className="rounded-2xl bg-stone-50 p-4 ring-1 ring-slate-100">
                                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{item.label}</p>
                                    <p className="mt-2 text-lg font-bold text-slate-900">{item.value}</p>
                                </div>
                            ))}
                        </div>

                        <p className="mt-4 text-xs leading-5 text-slate-400">These are planning examples, not guaranteed results. Actual costs and income depend on your offer, location, experience, and customers.</p>

                        {idea.requiredSkills?.length > 0 && (
                            <div className="mt-8">
                                <h2 className="text-sm font-bold text-slate-900">Skills that can help</h2>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {idea.requiredSkills.map((skill) => <span key={skill._id} className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-900">{skill.name}</span>)}
                                </div>
                            </div>
                        )}

                        {idea.tags?.length > 0 && (
                            <div className="mt-6 flex flex-wrap gap-2">
                                {idea.tags.map((tag) => <span key={tag} className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs text-slate-500">#{tag}</span>)}
                            </div>
                        )}

                        {idea.roadmap?._id && (
                            <div className="mt-8 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 sm:flex sm:items-center sm:justify-between sm:gap-5">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">A plan for getting started</p>
                                    <h2 className="mt-2 text-lg font-bold text-slate-950">{idea.roadmap.title}</h2>
                                    <p className="mt-1 text-sm leading-6 text-slate-600">{idea.roadmap.steps?.length || 0} clear steps to help you move from idea to action.</p>
                                </div>
                                <button onClick={startRoadmap} disabled={starting} className="btn btn-primary mt-4 shrink-0 sm:mt-0">
                                    {starting ? 'Opening roadmap…' : 'Start this roadmap'}
                                </button>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}
