'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

const interestOptions = [
    'Food', 'Fashion', 'Crafts', 'Technology', 'Design', 'Freelancing',
    'Home business', 'Repair', 'Photography', 'Education', 'Agriculture', 'Community'
];

export default function Assessment() {
    const [skills, setSkills] = useState([]);
    const [selectedSkills, setSelectedSkills] = useState([]);
    const [selectedInterests, setSelectedInterests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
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
                const { data } = await api.get('/users/skills');
                if (active) setSkills(data.skills || []);
            } catch {
                if (active) setError('We could not load the skill list. Please try again.');
            } finally {
                if (active) setLoading(false);
            }
        };
        load();
        return () => { active = false; };
    }, [router, reload]);

    const skillCategories = useMemo(() => [...new Set(skills.map((skill) => skill.category).filter(Boolean))], [skills]);

    const toggleSkill = (id) => {
        setSelectedSkills((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
        setError('');
    };

    const toggleInterest = (interest) => {
        setSelectedInterests((current) => current.includes(interest) ? current.filter((item) => item !== interest) : [...current, interest]);
    };

    const submit = async () => {
        if (!selectedSkills.length) {
            setError('Choose at least one skill so we can find relevant ideas for you.');
            return;
        }
        setSaving(true);
        setError('');
        try {
            await api.put('/users/profile', { skills: selectedSkills, interests: selectedInterests });
            router.push('/ideas');
        } catch (requestError) {
            setError(requestError.response?.data?.message || 'We could not save your profile. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-stone-50">
            <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-500"><span className="text-emerald-700">PROFILE SETUP</span><span aria-hidden="true">/</span><span>ABOUT YOUR SKILLS</span></div>
                <header className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                    <span className="auth-eyebrow">A few quick questions</span>
                    <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Let’s find ideas that fit you</h1>
                    <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">Choose the skills you have and the topics you enjoy. You can update these choices whenever you like.</p>
                    <div className="mt-6 flex items-center gap-3">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-2/3 rounded-full bg-emerald-600" /></div>
                        <span className="text-xs font-semibold text-slate-500">Step 1 of 2</span>
                    </div>
                </header>

                {error && <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800" role="alert">{error}</p>}

                {loading ? (
                    <div className="mt-5 space-y-4" aria-label="Loading skills">
                        {[0, 1].map((item) => <div key={item} className="h-48 animate-pulse rounded-2xl bg-white" />)}
                    </div>
                ) : error && skills.length === 0 ? (
                    <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-7 text-center">
                        <button className="btn btn-secondary" onClick={() => setReload((value) => value + 1)}>Try loading again</button>
                    </div>
                ) : (
                    <>
                        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="skills-heading">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wide text-emerald-700">01 · Your strengths</span>
                                    <h2 id="skills-heading" className="mt-2 text-xl font-bold text-slate-950">What can you do?</h2>
                                    <p className="mt-1 text-sm text-slate-500">Select all the skills you could use in a business.</p>
                                </div>
                                <span className="rounded-full bg-stone-50 px-3 py-1.5 text-xs font-semibold text-slate-600">{selectedSkills.length} selected</span>
                            </div>
                            <div className="mt-6 space-y-5">
                                {skillCategories.map((category) => (
                                    <div key={category}>
                                        <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">{category}</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {skills.filter((skill) => skill.category === category).map((skill) => {
                                                const selected = selectedSkills.includes(skill._id);
                                                return (
                                                    <button
                                                        key={skill._id}
                                                        type="button"
                                                        onClick={() => toggleSkill(skill._id)}
                                                        aria-pressed={selected}
                                                        className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-100 ${selected ? 'border-emerald-700 bg-emerald-700 text-white shadow-sm' : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/60'}`}
                                                    >
                                                        {selected && <span className="mr-1.5" aria-hidden="true">✓</span>}{skill.name}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="interests-heading">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-wide text-amber-700">02 · Your interests</span>
                                <h2 id="interests-heading" className="mt-2 text-xl font-bold text-slate-950">What would you like to explore?</h2>
                                <p className="mt-1 text-sm text-slate-500">Pick a few topics that catch your interest.</p>
                            </div>
                            <div className="mt-5 flex flex-wrap gap-2">
                                {interestOptions.map((interest) => {
                                    const selected = selectedInterests.includes(interest);
                                    return (
                                        <button
                                            key={interest}
                                            type="button"
                                            onClick={() => toggleInterest(interest)}
                                            aria-pressed={selected}
                                            className={`rounded-full border px-3.5 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100 ${selected ? 'border-amber-500 bg-amber-500 text-white' : 'border-slate-200 text-slate-600 hover:border-amber-300 hover:bg-amber-50'}`}
                                        >
                                            {interest}
                                        </button>
                                    );
                                })}
                            </div>
                        </section>

                        <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                            <button type="button" onClick={() => router.push('/ideas')} className="btn btn-secondary">Skip for now</button>
                            <button type="button" onClick={submit} disabled={saving} className="btn btn-primary min-w-48">
                                {saving ? <><span className="button-spinner" aria-hidden="true" /> Saving your profile…</> : <>Show my ideas <span aria-hidden="true">→</span></>}
                            </button>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}
