import Link from 'next/link';

const steps = [
    { number: '01', title: 'Start with your skills', text: 'Share what you know, what you enjoy, and where you want to go.' },
    { number: '02', title: 'Find your next idea', text: 'Explore practical business ideas that fit your experience and interests.' },
    { number: '03', title: 'Build with a plan', text: 'Follow a clear roadmap and learn from people who have done it before.' }
];

const benefits = [
    { icon: '01', title: 'Ideas that fit you', text: 'Discover business paths shaped around your skills and interests.' },
    { icon: '02', title: 'Steps you can follow', text: 'Use practical roadmaps for planning, pricing, and finding customers.' },
    { icon: '03', title: 'Support as you grow', text: 'Learn from experienced mentors and keep track of your progress.' }
];

export default function Home() {
    return (
        <div>
            <section className="hero-section">
                <div className="hero-grid">
                    <div>
                        <span className="hero-badge"><span className="hero-live-dot h-2 w-2 rounded-full bg-emerald-500" /> A practical place to begin</span>
                        <h1 className="hero-title">Make your skills <span>your next move.</span></h1>
                        <p className="hero-copy">
                            Turn what you already know into a business plan you can act on, with ideas, roadmaps, and guidance in one place.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Link href="/register" className="btn btn-primary px-6">Find your path <span aria-hidden="true">→</span></Link>
                            <Link href="/ideas" className="btn btn-secondary px-6">Explore business ideas</Link>
                        </div>
                        <div className="mt-8 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                            <span className="mr-1">Start with a skill:</span>
                            <span className="rounded-full bg-violet-50 px-3 py-1.5 text-violet-800">Design</span>
                            <span className="rounded-full bg-orange-50 px-3 py-1.5 text-orange-800">Baking</span>
                            <span className="rounded-full bg-sky-50 px-3 py-1.5 text-sky-800">Repair</span>
                        </div>
                    </div>

                    <div className="hero-visual" role="img" aria-label="A visual preview of exploring a business idea and following a roadmap">
                        <div className="absolute -right-3 -top-5 h-28 w-28 rounded-full bg-amber-200/60 blur-2xl" aria-hidden="true" />
                        <div className="hero-visual-card">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Your next step</p>
                                    <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Build a plan that works for you</h2>
                                </div>
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-lg font-bold text-emerald-700" aria-hidden="true">↗</span>
                            </div>
                            <div className="mt-6 space-y-3">
                                <div className="hero-idea-card flex items-center gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-sm font-bold text-amber-700">A</span>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-semibold text-slate-800">Explore an idea</p>
                                        <p className="mt-1 text-xs text-slate-500">Find a business that fits your skills</p>
                                    </div>
                                    <span className="text-xs font-semibold text-emerald-700">Explore</span>
                                </div>
                                <div className="hero-idea-card flex items-center gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sm font-bold text-sky-700">B</span>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-semibold text-slate-800">Follow your roadmap</p>
                                        <p className="mt-1 text-xs text-slate-500">Take the next step with confidence</p>
                                    </div>
                                    <span className="text-xs font-semibold text-amber-700">Plan</span>
                                </div>
                            </div>
                            <div className="mt-5 rounded-xl bg-emerald-50/80 p-4">
                                <div className="flex items-center justify-between text-xs font-semibold text-emerald-900">
                                    <span>Example roadmap</span><span>4 of 10 steps</span>
                                </div>
                                <div className="mt-3 h-2 overflow-hidden rounded-full bg-emerald-100">
                                    <div className="h-full w-2/5 rounded-full bg-emerald-600" />
                                </div>
                            </div>
                        </div>
                        <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-white bg-white px-4 py-3 shadow-lg sm:block">
                            <p className="text-xs font-semibold text-slate-800">Made for your next chapter</p>
                            <p className="mt-1 text-[11px] text-slate-500">Ideas · Mentors · Roadmaps</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="proof-strip" aria-label="What you can do with EntreSkill Hub">
                <div className="proof-strip-inner">
                    <div className="proof-intro">
                        <span className="auth-eyebrow">One place to move forward</span>
                        <p>Everything you need to turn a useful skill into a practical next step.</p>
                    </div>
                    <div className="proof-items">
                        <div className="proof-item"><strong>50+</strong><span>business paths</span></div>
                        <div className="proof-item"><strong>10-step</strong><span>roadmaps</span></div>
                        <div className="proof-item"><strong>1 clear</strong><span>next action</span></div>
                    </div>
                </div>
            </section>

            <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                <div className="section-heading">
                    <span className="auth-eyebrow">A clear way forward</span>
                    <h2 className="mt-3">From what you know to what you can build</h2>
                    <p>You do not need every answer to get started. Begin with one skill and a plan for the next step.</p>
                </div>
                <div className="home-steps-grid mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-3">
                    {steps.map((step) => (
                        <article key={step.number} className="card group transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md">
                            <span className="text-xs font-bold tracking-[0.15em] text-emerald-700">{step.number}</span>
                            <h3 className="mt-5 text-lg font-bold text-slate-900">{step.title}</h3>
                            <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="border-y border-slate-100 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <span className="auth-eyebrow">Built around your progress</span>
                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Support for every stage</h2>
                        </div>
                        <Link href="/mentors" className="text-sm font-semibold text-emerald-700 hover:text-emerald-900">Meet the mentors <span aria-hidden="true">→</span></Link>
                    </div>
                    <div className="home-benefits-grid mt-9 grid gap-4 md:grid-cols-3">
                        {benefits.map((benefit) => (
                            <article key={benefit.title} className="rounded-2xl border border-slate-200 bg-stone-50/70 p-6">
                                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xs font-bold text-emerald-700 shadow-sm ring-1 ring-slate-200">{benefit.icon}</span>
                                <h3 className="mt-4 font-bold text-slate-900">{benefit.title}</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-600">{benefit.text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-4 py-16 sm:px-6 lg:px-8">
                <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-emerald-800 px-6 py-9 text-white sm:flex-row sm:items-center sm:px-10 sm:py-11">
                    <div className="max-w-xl">
                        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Your next step can start today.</h2>
                        <p className="mt-2 text-sm leading-6 text-emerald-50/80">Create an account and explore a path that fits your skills.</p>
                    </div>
                    <Link href="/register" className="btn min-w-40 bg-white text-emerald-800 hover:bg-emerald-50">Get started <span aria-hidden="true">→</span></Link>
                </div>
            </section>
        </div>
    );
}
