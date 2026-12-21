import Link from 'next/link';

const highlights = [
    { number: '01', title: 'Find your direction', text: 'Explore ideas that fit the skills you already have.' },
    { number: '02', title: 'Make a clear plan', text: 'Turn your next step into a practical roadmap.' },
    { number: '03', title: 'Keep moving forward', text: 'Learn from mentors and track your progress.' }
];

export default function AuthShell({ eyebrow, title, description, children }) {
    return (
        <section className="auth-page">
            <div className="auth-card">
                <aside className="auth-story">
                    <Link href="/" className="brand-lockup brand-lockup-light">
                        <span className="brand-mark" aria-hidden="true">E</span>
                        <span>EntreSkill <strong>Hub</strong></span>
                    </Link>
                    <div className="auth-story-copy">
                        <span className="auth-kicker">A little progress adds up</span>
                        <h2>Your skills can take you somewhere new.</h2>
                        <p>Build a business around what you know, one doable step at a time.</p>
                    </div>
                    <div className="auth-highlights">
                        {highlights.map((item) => (
                            <div className="auth-highlight" key={item.number}>
                                <span>{item.number}</span>
                                <div>
                                    <h3>{item.title}</h3>
                                    <p>{item.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="auth-story-footnote">Ideas, guidance, and momentum for your next chapter.</p>
                </aside>

                <div className="auth-panel">
                    <Link href="/" className="brand-lockup auth-mobile-brand">
                        <span className="brand-mark" aria-hidden="true">E</span>
                        <span>EntreSkill <strong>Hub</strong></span>
                    </Link>
                    <div className="auth-heading">
                        <span className="auth-eyebrow">{eyebrow}</span>
                        <h1>{title}</h1>
                        <p>{description}</p>
                    </div>
                    {children}
                </div>
            </div>
        </section>
    );
}
