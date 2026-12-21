import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-white">
            <div className="mx-auto grid max-w-7xl gap-9 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_.8fr_.8fr] lg:px-8">
                <div>
                    <Link href="/" className="brand-lockup">
                        <span className="brand-mark" aria-hidden="true">E</span>
                        <span>EntreSkill <strong>Hub</strong></span>
                    </Link>
                    <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">A practical place to explore business ideas, find your next step, and keep learning as you grow.</p>
                </div>
                <div>
                    <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">Explore</h2>
                    <div className="mt-3 flex flex-col items-start gap-2 text-sm font-medium text-slate-600">
                        <Link href="/ideas" className="hover:text-emerald-800">Business ideas</Link>
                        <Link href="/mentors" className="hover:text-emerald-800">Mentors</Link>
                    </div>
                </div>
                <div>
                    <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">Your account</h2>
                    <div className="mt-3 flex flex-col items-start gap-2 text-sm font-medium text-slate-600">
                        <Link href="/register" className="hover:text-emerald-800">Get started</Link>
                        <Link href="/login" className="hover:text-emerald-800">Sign in</Link>
                    </div>
                </div>
            </div>
            <div className="border-t border-slate-100 px-4 py-4 sm:px-6 lg:px-8">
                <div className="mx-auto flex max-w-7xl flex-col gap-2 text-xs leading-5 text-slate-400 sm:flex-row sm:items-center sm:justify-between">
                    <span>© {new Date().getFullYear()} EntreSkill Hub</span>
                    <span>Sample business estimates are for planning and learning; actual results vary.</span>
                </div>
            </div>
        </footer>
    );
}
