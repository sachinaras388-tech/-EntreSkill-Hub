'use client';

import { useState } from 'react';

export default function PasswordField({ value, onChange, autoComplete = 'current-password', minLength }) {
    const [visible, setVisible] = useState(false);

    return (
        <label className="field-label" htmlFor="password">
            <span>Password</span>
            <span className="password-control">
                <input
                    id="password"
                    name="password"
                    type={visible ? 'text' : 'password'}
                    autoComplete={autoComplete}
                    value={value}
                    onChange={onChange}
                    minLength={minLength}
                    required
                    className="field-input password-input"
                    placeholder={minLength ? 'At least 6 characters' : 'Enter your password'}
                    aria-describedby={minLength ? 'password-hint' : undefined}
                />
                <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setVisible((current) => !current)}
                    aria-label={visible ? 'Hide password' : 'Show password'}
                    aria-pressed={visible}
                >
                    {visible ? 'Hide' : 'Show'}
                </button>
            </span>
            {minLength && <span id="password-hint" className="field-hint">Use at least 6 characters.</span>}
        </label>
    );
}
