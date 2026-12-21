'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthShell from '@/components/AuthShell';
import PasswordField from '@/components/PasswordField';
import api from '@/lib/api';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const submit = async (event) => {
        event.preventDefault();
        if (loading) return;
        setError('');
        setLoading(true);
        try {
            const { data } = await api.post('/auth/login', {
                email: email.trim().toLowerCase(),
                password
            });
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            window.dispatchEvent(new Event('auth-change'));
            router.push('/dashboard');
        } catch (requestError) {
            const status = requestError.response?.status;
            if (status === 401) {
                setError('That email and password do not match. Check them and try again.');
            } else if (status === 400) {
                setError(requestError.response.data.message || 'Enter your email and password.');
            } else if (!requestError.response) {
                setError('We could not reach the server. Check your connection and try again.');
            } else {
                setError('We could not sign you in right now. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthShell
            eyebrow="Welcome back"
            title="Good to see you again"
            description="Sign in to pick up where you left off and keep your plans moving."
        >
            {error && (
                <div className="auth-error" role="alert">
                    <span className="auth-error-mark" aria-hidden="true">!</span>
                    <p>{error}</p>
                </div>
            )}

            <form onSubmit={submit} className="space-y-5">
                <label className="field-label" htmlFor="email">
                    <span>Email address</span>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(event) => { setEmail(event.target.value); setError(''); }}
                        required
                        className="field-input"
                    />
                </label>

                <PasswordField
                    value={password}
                    onChange={(event) => { setPassword(event.target.value); setError(''); }}
                />

                <button type="submit" disabled={loading} className="btn btn-primary auth-submit">
                    {loading ? (
                        <><span className="button-spinner" aria-hidden="true" /> Signing you in…</>
                    ) : (
                        <>Sign in <span aria-hidden="true">→</span></>
                    )}
                </button>
            </form>

            <p className="auth-footer">
                New to EntreSkill Hub? <Link href="/register">Create an account</Link>
            </p>
        </AuthShell>
    );
}
