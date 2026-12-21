'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const links = [
    { href: '/ideas', label: 'Business ideas' },
    { href: '/mentors', label: 'Mentors' }
];

export default function Navbar() {
    const [user, setUser] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        const syncUser = () => {
            try {
                const savedUser = localStorage.getItem('user');
                setUser(savedUser ? JSON.parse(savedUser) : null);
            } catch {
                localStorage.removeItem('user');
                setUser(null);
            }
        };

        syncUser();
        window.addEventListener('auth-change', syncUser);
        window.addEventListener('storage', syncUser);
        return () => {
            window.removeEventListener('auth-change', syncUser);
            window.removeEventListener('storage', syncUser);
        };
    }, []);

    useEffect(() => setMenuOpen(false), [pathname]);

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        window.dispatchEvent(new Event('auth-change'));
        router.push('/');
    };

    const linkClass = (href) => `nav-link ${pathname === href || pathname.startsWith(`${href}/`) ? 'nav-link-active' : ''}`;

    return (
        <nav className="site-nav" aria-label="Main navigation">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link href="/" className="brand-lockup" aria-label="EntreSkill Hub home">
                    <span className="brand-mark" aria-hidden="true">E</span>
                    <span>EntreSkill <strong>Hub</strong></span>
                </Link>

                <div className="hidden items-center gap-1 md:flex">
                    {links.map((link) => <Link key={link.href} href={link.href} className={linkClass(link.href)}>{link.label}</Link>)}
                    {user ? (
                        <>
                            <Link href="/dashboard" className={linkClass('/dashboard')}>Dashboard</Link>
                            {user.role === 'admin' && <Link href="/admin" className={linkClass('/admin')}>Admin</Link>}
                            <button onClick={logout} className="btn btn-secondary ml-2 min-h-10 px-4">Sign out</button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className={linkClass('/login')}>Sign in</Link>
                            <Link href="/register" className="btn btn-primary ml-2 min-h-10 px-4">Get started</Link>
                        </>
                    )}
                </div>

                <button
                    type="button"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 md:hidden"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                >
                    <span className="text-xl leading-none" aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
                </button>
            </div>

            {menuOpen && (
                <div id="mobile-navigation" className="mobile-menu-enter border-t border-slate-100 bg-white px-4 py-3 md:hidden">
                    <div className="mx-auto flex max-w-7xl flex-col gap-1">
                        {links.map((link) => <Link key={link.href} href={link.href} className={linkClass(link.href)}>{link.label}</Link>)}
                        {user ? (
                            <>
                                <Link href="/dashboard" className={linkClass('/dashboard')}>Dashboard</Link>
                                {user.role === 'admin' && <Link href="/admin" className={linkClass('/admin')}>Admin</Link>}
                                <button onClick={logout} className="nav-link text-left">Sign out</button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className={linkClass('/login')}>Sign in</Link>
                                <Link href="/register" className="nav-link font-semibold text-emerald-800">Create an account</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
