'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';

const avatarStyles = [
    'bg-emerald-100 text-emerald-800',
    'bg-amber-100 text-amber-800',
    'bg-sky-100 text-sky-800',
    'bg-violet-100 text-violet-800'
];

function MentorCard({ mentor, index }) {
    const name = mentor.user?.name || 'Entrepreneur mentor';
    const initials = name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();

    return (
        <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-950/5">
            <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-lg font-bold ${avatarStyles[index % avatarStyles.length]}`} aria-hidden="true">{initials}</span>
                    <div className="min-w-0">
                        <h2 className="truncate text-base font-bold text-slate-950">{name}</h2>
                        <p className="mt-1 text-sm text-slate-500">{mentor.user?.location || 'Available online'}</p>
                    </div>
                </div>
                <span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800" aria-label={`Rated ${mentor.rating || 0} out of 5`}>
                    ★ {Number(mentor.rating || 0).toFixed(1)}
                </span>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">{mentor.experienceYears} years</span>
                <span aria-hidden="true">·</span>
                <span>{mentor.totalSessions || 0} sample sessions</span>
                {mentor.isVerified && <><span aria-hidden="true">·</span><span className="font-semibold text-emerald-700">Verified demo profile</span></>}
            </div>

            <p className="mt-4 flex-1 text-sm leading-6 text-slate-600">{mentor.bio}</p>

            <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Areas of experience</p>
                <div className="mt-2 flex flex-wrap gap-2">
                    {(mentor.expertise || []).map((item) => (
                        <span key={item} className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-medium text-emerald-800">{item}</span>
                    ))}
                </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span>Languages: {(mentor.languages || ['English']).join(', ')}</span>
                <span className="font-semibold text-slate-700">Sample profile</span>
            </div>
        </article>
    );
}

export default function Mentors() {
    const [mentors, setMentors] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [reload, setReload] = useState(0);

    useEffect(() => {
        let active = true;
        const load = async () => {
            setLoading(true);
            setError('');
            try {
                const { data } = await api.get('/mentors');
                if (active) setMentors(data.mentors || []);
            } catch {
                if (active) setError('We could not load mentor profiles right now. Please try again.');
            } finally {
                if (active) setLoading(false);
            }
        };
        load();
        return () => { active = false; };
    }, [reload]);

    const filteredMentors = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (!query) return mentors;
        return mentors.filter((mentor) => {
            const searchable = `${mentor.user?.name || ''} ${mentor.user?.location || ''} ${mentor.bio || ''} ${(mentor.expertise || []).join(' ')} ${(mentor.languages || []).join(' ')}`;
            return searchable.toLowerCase().includes(query);
        });
    }, [mentors, search]);

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-stone-50">
            <section className="border-b border-slate-100 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <span className="auth-eyebrow">Learn from experience</span>
                    <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div className="max-w-2xl">
                            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Meet the mentors</h1>
                            <p className="mt-3 text-base leading-7 text-slate-600">Explore sample profiles from people with experience in small business, creative work, and local services.</p>
                        </div>
                        <span className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900 ring-1 ring-emerald-100">
                            {loading ? 'Loading profiles…' : `${mentors.length} sample ${mentors.length === 1 ? 'profile' : 'profiles'}`}
                        </span>
                    </div>
                    <div className="mt-6 max-w-3xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
                        These are demonstration profiles with fictional details. They show how mentor information will appear when real mentors join.
                    </div>
                </div>
            </section>

            <main className="mx-auto max-w-6xl px-4 py-9 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <span className="auth-eyebrow">Find the right perspective</span>
                        <h2 className="mt-2 text-xl font-bold text-slate-950">Browse mentor experience</h2>
                    </div>
                    <label className="w-full sm:max-w-sm">
                        <span className="sr-only">Search mentor profiles</span>
                        <input
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search by name, location, or expertise"
                            className="field-input"
                        />
                    </label>
                </div>

                {error ? (
                    <div className="mt-7 rounded-2xl border border-rose-200 bg-rose-50 p-6" role="alert">
                        <h3 className="font-semibold text-rose-900">Mentors are taking a moment to load</h3>
                        <p className="mt-1 text-sm text-rose-800">{error}</p>
                        <button className="btn mt-4 bg-white text-rose-900 ring-1 ring-rose-200" onClick={() => setReload((value) => value + 1)}>Try again</button>
                    </div>
                ) : loading ? (
                    <div className="mt-6 grid gap-4 md:grid-cols-2" aria-label="Loading mentor profiles">
                        {[0, 1, 2, 3].map((item) => <div key={item} className="h-72 animate-pulse rounded-2xl border border-slate-100 bg-white p-5"><div className="h-14 w-14 rounded-2xl bg-slate-100" /><div className="mt-5 h-5 w-1/2 rounded bg-slate-100" /><div className="mt-3 h-4 w-4/5 rounded bg-slate-50" /><div className="mt-2 h-4 w-full rounded bg-slate-50" /></div>)}
                    </div>
                ) : filteredMentors.length ? (
                    <div className="stagger-cards mt-6 grid gap-4 md:grid-cols-2">
                        {filteredMentors.map((mentor, index) => <MentorCard key={mentor._id} mentor={mentor} index={index} />)}
                    </div>
                ) : (
                    <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-lg font-bold text-emerald-700" aria-hidden="true">?</span>
                        <h3 className="mt-4 font-bold text-slate-900">No profiles match that search</h3>
                        <p className="mt-2 text-sm text-slate-500">Try another name, location, or area of experience.</p>
                    </div>
                )}

                <section className="mt-12 rounded-[1.75rem] border border-emerald-100 bg-emerald-50/70 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
                    <div>
                        <h2 className="text-xl font-bold text-slate-950">Ready to explore your next step?</h2>
                        <p className="mt-2 text-sm leading-6 text-slate-600">Browse practical business ideas and build a plan around your skills.</p>
                    </div>
                    <Link href="/ideas" className="btn btn-primary mt-5 sm:mt-0">Explore ideas <span aria-hidden="true">→</span></Link>
                </section>
            </main>
        </div>
    );
}
