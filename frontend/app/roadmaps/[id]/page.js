'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';

export default function RoadmapDetail() {
    const params = useParams();
    const router = useRouter();
    const roadmapId = params.id;
    const [roadmap, setRoadmap] = useState(null);
    const [progress, setProgress] = useState(null);
    const [completed, setCompleted] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [reload, setReload] = useState(0);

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
                await api.post(`/roadmaps/${roadmapId}/start`);
                const { data } = await api.get(`/roadmaps/${roadmapId}`);
                if (!active) return;
                setRoadmap(data.roadmap);
                setProgress(data.progress);
                setCompleted(data.progress?.completedSteps || []);
            } catch (requestError) {
                if (active) setError(requestError.response?.status === 404 ? 'This roadmap could not be found.' : 'We could not load your roadmap. Please try again.');
            } finally {
                if (active) setLoading(false);
            }
        };
        load();
        return () => { active = false; };
    }, [roadmapId, router, reload]);

    const toggleStep = async (order) => {
        if (saving) return;
        const previous = completed;
        const updated = previous.includes(order)
            ? previous.filter((item) => item !== order)
            : [...previous, order].sort((a, b) => a - b);
        setCompleted(updated);
        setSaving(true);
        setError('');
        try {
            const { data } = await api.put(`/roadmaps/${roadmapId}/progress`, { completedSteps: updated });
            setProgress(data.progress);
        } catch {
            setCompleted(previous);
            setError('Your progress could not be saved. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6"><div className="h-36 animate-pulse rounded-3xl bg-white p-7 shadow-sm"><div className="h-5 w-24 rounded bg-slate-100" /><div className="mt-7 h-8 w-3/4 rounded bg-slate-100" /></div><div className="mt-5 space-y-4">{[0, 1, 2].map((item) => <div key={item} className="h-36 animate-pulse rounded-2xl bg-white" />)}</div></div>;
    }

    if (error && !roadmap) {
        return (
            <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-xl font-bold text-rose-700" aria-hidden="true">!</span>
                <h1 className="mt-5 text-2xl font-bold text-slate-950">We could not open your roadmap</h1>
                <p className="mt-2 text-slate-600">{error}</p>
                <div className="mt-6 flex justify-center gap-3">
                    <button className="btn btn-secondary" onClick={() => setReload((value) => value + 1)}>Try again</button>
                    <Link className="btn btn-primary" href="/ideas">Browse ideas</Link>
                </div>
            </div>
        );
    }

    const total = roadmap?.steps?.length || 0;
    const percent = progress?.completionPercentage ?? (total ? Math.round((completed.length / total) * 100) : 0);

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-stone-50">
            <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
                <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950"><span aria-hidden="true">←</span> Your dashboard</Link>
                <header className="mt-5 rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                    <span className="auth-eyebrow">Your business roadmap</span>
                    <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{roadmap?.title}</h1>
                    <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">{roadmap?.description}</p>
                    <div className="mt-7 rounded-2xl bg-emerald-50/80 p-4 sm:p-5">
                        <div className="flex items-end justify-between gap-4">
                            <div>
                                <p className="text-sm font-bold text-slate-900">Your progress</p>
                                <p className="mt-1 text-xs text-slate-500">{completed.length} of {total} steps complete</p>
                            </div>
                            <span className="text-2xl font-bold text-emerald-800">{percent}%</span>
                        </div>
                        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-emerald-100" role="progressbar" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100" aria-label="Roadmap completion">
                            <div className="h-full rounded-full bg-emerald-600 transition-all duration-300" style={{ width: `${percent}%` }} />
                        </div>
                    </div>
                </header>

                {error && <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800" role="alert">{error}</p>}

                <section className="mt-7 space-y-4" aria-label="Roadmap steps">
                    {roadmap?.steps?.map((step) => {
                        const isDone = completed.includes(step.order);
                        return (
                            <article key={step.order} className={`rounded-2xl border bg-white p-5 shadow-sm transition sm:p-6 ${isDone ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200'}`}>
                                <div className="flex items-start gap-4">
                                    <label className="mt-0.5 flex shrink-0 items-center justify-center">
                                        <input
                                            type="checkbox"
                                            checked={isDone}
                                            onChange={() => toggleStep(step.order)}
                                            disabled={saving}
                                            aria-label={`Mark step ${step.order} ${isDone ? 'incomplete' : 'complete'}`}
                                            className="h-5 w-5 cursor-pointer rounded border-slate-300 accent-emerald-700 focus-visible:ring-emerald-500 disabled:cursor-wait"
                                        />
                                    </label>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-xs font-bold text-emerald-700">STEP {String(step.order).padStart(2, '0')}</span>
                                            <span className="rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600">{step.category}</span>
                                            {step.estimatedTime && <span className="text-xs text-slate-400">{step.estimatedTime}</span>}
                                        </div>
                                        <h2 className={`mt-3 text-lg font-bold ${isDone ? 'text-emerald-900' : 'text-slate-950'}`}>{step.title}</h2>
                                        <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>

                                        {step.checklist?.length > 0 && (
                                            <div className="mt-5 rounded-xl bg-stone-50 p-4">
                                                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">A few things to do</h3>
                                                <ul className="mt-3 space-y-2">
                                                    {step.checklist.map((item, index) => <li key={`${step.order}-${index}`} className="flex gap-2.5 text-sm text-slate-600"><span className="mt-0.5 text-emerald-700" aria-hidden="true">✓</span><span>{item}</span></li>)}
                                                </ul>
                                            </div>
                                        )}

                                        {step.resources?.length > 0 && (
                                            <div className="mt-4 flex flex-wrap gap-2">
                                                {step.resources.map((resource) => <a key={resource._id} href={resource.url} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-white px-3 py-2 text-sm font-semibold text-emerald-800 ring-1 ring-slate-200 hover:bg-emerald-50">{resource.title} ↗</a>)}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </section>
            </main>
        </div>
    );
}
