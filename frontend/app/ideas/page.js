'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';

const currency = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
});

function IdeaCard({ idea, matchScore }) {
    const difficultyClass = {
        Beginner: 'bg-emerald-50 text-emerald-800',
        Intermediate: 'bg-amber-50 text-amber-800',
        Advanced: 'bg-rose-50 text-rose-800'
    }[idea.difficulty] || 'bg-slate-100 text-slate-700';

    return (
        <Link href={`/ideas/${idea._id}`} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-950/5">
            <div className="flex items-start justify-between gap-3">
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">{idea.category}</span>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${difficultyClass}`}>{idea.difficulty}</span>
            </div>
            {matchScore !== undefined && (
                <span className="mt-4 text-xs font-semibold text-amber-700">{matchScore}% skill match</span>
            )}
            <h3 className="mt-4 text-lg font-bold leading-snug text-slate-950 group-hover:text-emerald-800">{idea.title}</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">{idea.description}</p>

            {idea.requiredSkills?.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                    {idea.requiredSkills.slice(0, 3).map((skill) => (
                        <span key={skill._id} className="rounded-lg bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-600">{skill.name}</span>
                    ))}
                </div>
            )}

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                <div>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">Starting cost</p>
                    <p className="mt-1 text-sm font-bold text-slate-800">{currency.format(idea.estimatedStartupCost || 0)}</p>
                </div>
                <div>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">Time to start</p>
                    <p className="mt-1 text-sm font-bold text-slate-800">{idea.timeToStart || 'Plan at your pace'}</p>
                </div>
            </div>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">View idea <span className="transition group-hover:translate-x-1" aria-hidden="true">→</span></span>
        </Link>
    );
}

function IdeaSkeleton() {
    return <div className="h-72 animate-pulse rounded-2xl border border-slate-100 bg-white p-5"><div className="h-5 w-24 rounded bg-slate-100" /><div className="mt-7 h-6 w-3/4 rounded bg-slate-100" /><div className="mt-3 h-4 w-full rounded bg-slate-50" /><div className="mt-2 h-4 w-5/6 rounded bg-slate-50" /><div className="mt-8 h-12 rounded-xl bg-slate-50" /></div>;
}

export default function Ideas() {
    const [ideas, setIdeas] = useState([]);
    const [recommended, setRecommended] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [reload, setReload] = useState(0);

    useEffect(() => {
        let active = true;
        const load = async () => {
            setLoading(true);
            setError('');
            try {
                const { data } = await api.get('/ideas');
                if (!active) return;
                setIdeas(data.ideas || []);
                if (localStorage.getItem('token')) {
                    try {
                        const rec = await api.get('/users/recommendations');
                        if (active) setRecommended(rec.data.recommendations || []);
                    } catch {
                        if (active) setRecommended([]);
                    }
                }
            } catch {
                if (active) setError('We could not load ideas right now. Check your connection and try again.');
            } finally {
                if (active) setLoading(false);
            }
        };
        load();
        return () => { active = false; };
    }, [reload]);

    const categories = useMemo(() => ['All', ...new Set(ideas.map((idea) => idea.category).filter(Boolean))], [ideas]);
    const filteredIdeas = useMemo(() => {
        const query = search.trim().toLowerCase();
        return ideas.filter((idea) => {
            const matchesCategory = category === 'All' || idea.category === category;
            const searchable = `${idea.title} ${idea.description} ${idea.category} ${(idea.requiredSkills || []).map((skill) => skill.name).join(' ')}`.toLowerCase();
            return matchesCategory && (!query || searchable.includes(query));
        });
    }, [ideas, search, category]);

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-stone-50">
            <section className="border-b border-slate-100 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <span className="auth-eyebrow">Explore what is possible</span>
                    <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div className="max-w-2xl">
                            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Business ideas for your next step</h1>
                            <p className="mt-3 text-base leading-7 text-slate-600">Browse practical starting points, compare the basics, and find a roadmap that fits your skills.</p>
                        </div>
                        <div className="flex gap-2 text-xs font-semibold text-slate-600">
                            <span className="rounded-xl bg-stone-50 px-3 py-2 ring-1 ring-slate-200">{loading ? '…' : ideas.length} ideas</span>
                            <Link href="/register" className="rounded-xl bg-emerald-50 px-3 py-2 text-emerald-800 ring-1 ring-emerald-100 hover:bg-emerald-100">Get personalized ideas →</Link>
                        </div>
                    </div>
                    <p className="mt-5 max-w-3xl text-xs leading-5 text-slate-400">Startup costs and income figures are planning examples. Your results will depend on your location, offer, experience, and customers.</p>
                </div>
            </section>

            <main className="mx-auto max-w-6xl px-4 py-9 sm:px-6 lg:px-8">
                {recommended.length > 0 && (
                    <section className="mb-10" aria-labelledby="recommended-heading">
                        <div className="mb-4 flex items-end justify-between gap-4">
                            <div>
                                <span className="auth-eyebrow">Made for your profile</span>
                                <h2 id="recommended-heading" className="mt-2 text-xl font-bold text-slate-950">Recommended for you</h2>
                            </div>
                            <Link href="/assessment" className="text-sm font-semibold text-emerald-700 hover:text-emerald-900">Update skills →</Link>
                        </div>
                        <div className="stagger-cards grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {recommended.slice(0, 3).map((idea) => <IdeaCard key={idea._id} idea={idea} matchScore={idea.matchScore} />)}
                        </div>
                    </section>
                )}

                <section aria-labelledby="all-ideas-heading">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <span className="auth-eyebrow">Find a starting point</span>
                            <h2 id="all-ideas-heading" className="mt-2 text-xl font-bold text-slate-950">Explore business ideas</h2>
                        </div>
                        <label className="w-full sm:max-w-sm">
                            <span className="sr-only">Search business ideas</span>
                            <input
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search ideas, skills, or categories"
                                className="field-input"
                            />
                        </label>
                    </div>

                    {!loading && !error && categories.length > 1 && (
                        <div className="mt-5 flex flex-wrap gap-2" aria-label="Filter by category">
                            {categories.map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setCategory(item)}
                                    aria-pressed={category === item}
                                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${category === item ? 'bg-emerald-800 text-white shadow-sm' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-emerald-50 hover:text-emerald-800'}`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    )}

                    {error ? (
                        <div className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 p-6" role="alert">
                            <h3 className="font-semibold text-rose-900">Ideas are taking a moment to load</h3>
                            <p className="mt-1 text-sm text-rose-800">{error}</p>
                            <button className="btn mt-4 bg-white text-rose-900 ring-1 ring-rose-200" onClick={() => setReload((value) => value + 1)}>Try again</button>
                        </div>
                    ) : loading ? (
                        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading business ideas">
                            {[0, 1, 2, 3, 4, 5].map((item) => <IdeaSkeleton key={item} />)}
                        </div>
                    ) : filteredIdeas.length ? (
                        <div className="stagger-cards mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {filteredIdeas.map((idea) => <IdeaCard key={idea._id} idea={idea} />)}
                        </div>
                    ) : (
                        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-lg font-bold text-emerald-700" aria-hidden="true">?</span>
                            <h3 className="mt-4 font-bold text-slate-900">No ideas match those filters</h3>
                            <p className="mt-2 text-sm text-slate-500">Try a different search or clear the category filter.</p>
                            <button className="btn btn-secondary mt-5" onClick={() => { setSearch(''); setCategory('All'); }}>Clear filters</button>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}
