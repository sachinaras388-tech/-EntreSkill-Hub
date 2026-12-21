'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthShell from '@/components/AuthShell';
import PasswordField from '@/components/PasswordField';
import api from '@/lib/api';

export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });
    const [error, setError] = useState('');
    const [accountExists, setAccountExists] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const update = (key) => (event) => {
        setForm((current) => ({ ...current, [key]: event.target.value }));
        setError('');
        setAccountExists(false);
    };

    const submit = async (event) => {
        event.preventDefault();
        if (loading) return;
        setError('');
        setAccountExists(false);
        setLoading(true);
        try {
            const { data } = await api.post('/auth/register', {
                ...form,
                name: form.name.trim(),
                email: form.email.trim().toLowerCase()
            });
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            window.dispatchEvent(new Event('auth-change'));
            router.push('/assessment');
        } catch (requestError) {
            const status = requestError.response?.status;
            if (status === 409) {
                setError('An account with this email already exists.');
                setAccountExists(true);
            } else if (status === 400) {
                setError(requestError.response.data.message || 'Please check your details and try again.');
            } else if (!requestError.response) {
                setError('We could not reach the server. Check your connection and try again.');
            } else {
                setError('We could not create your account right now. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthShell
            eyebrow="Get started"
            title="Create your account"
            description="A few details are all you need to start turning your skills into a business."
        >
            {error && (
                <div className="auth-error" role="alert">
                    <span className="auth-error-mark" aria-hidden="true">!</span>
                    <div>
                        <p>{error}</p>
                        {accountExists && <Link className="mt-1 inline-block font-semibold underline underline-offset-2" href="/login">Sign in to your account</Link>}
                    </div>
                </div>
            )}

            <form onSubmit={submit} className="space-y-5" noValidate={false}>
                <label className="field-label" htmlFor="name">
                    <span>Your name</span>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Maya Singh"
                        value={form.name}
                        onChange={update('name')}
                        required
                        maxLength={80}
                        className="field-input"
                    />
                </label>

                <label className="field-label" htmlFor="email">
                    <span>Email address</span>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={update('email')}
                        required
                        className="field-input"
                    />
                </label>

                <PasswordField
                    value={form.password}
                    onChange={update('password')}
                    autoComplete="new-password"
                    minLength={6}
                />

                <fieldset>
                    <legend className="mb-2 text-sm font-semibold text-slate-700">How will you use EntreSkill Hub?</legend>
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { value: 'user', title: 'Build a business', text: 'I have an idea or skill' },
                            { value: 'mentor', title: 'Be a mentor', text: 'I can guide others' }
                        ].map((option) => (
                            <label
                                key={option.value}
                                className={`role-choice ${form.role === option.value ? 'role-choice-selected' : ''}`}
                            >
                                <input
                                    className="sr-only"
                                    type="radio"
                                    name="role"
                                    value={option.value}
                                    checked={form.role === option.value}
                                    onChange={update('role')}
                                />
                                <span className="block text-sm font-semibold">{option.title}</span>
                                <span className="mt-1 block text-xs font-normal text-slate-500">{option.text}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <button type="submit" disabled={loading} className="btn btn-primary auth-submit">
                    {loading ? (
                        <><span className="button-spinner" aria-hidden="true" /> Creating your account…</>
                    ) : (
                        <>Create account <span aria-hidden="true">→</span></>
                    )}
                </button>
                <p className="text-center text-xs leading-5 text-slate-400">By continuing, you agree to use your account responsibly.</p>
            </form>

            <p className="auth-footer">
                Already have an account? <Link href="/login">Sign in</Link>
            </p>
        </AuthShell>
    );
}
