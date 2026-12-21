'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

export default function Admin() {
    const [stats, setStats] = useState(null);
    const [pendingIdeas, setPendingIdeas] = useState([]);
    const [feedbacks, setFeedbacks] = useState([]);
    const router = useRouter();

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (user.role !== 'admin') return router.push('/dashboard');
        const load = async () => {
            const [s, i, f] = await Promise.all([
                api.get('/admin/stats'),
                api.get('/admin/ideas/pending'),
                api.get('/admin/feedbacks')
            ]);
            setStats(s.data.stats);
            setPendingIdeas(i.data.ideas);
            setFeedbacks(f.data.feedbacks);
        };
        load();
    }, [router]);

    const approveIdea = async (id) => {
        await api.put(`/admin/ideas/${id}/approve`);
        setPendingIdeas(pendingIdeas.filter((i) => i._id !== id));
    };

    if (!stats) return <div className="p-10 text-center">Loading...</div>;

    return (
        <div className="max-w-6xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

            <div className="grid md:grid-cols-4 gap-4 mb-10">
                {[
                    { label: 'Users', value: stats.users, color: 'text-primary-600' },
                    { label: 'Mentors', value: stats.mentors, color: 'text-green-600' },
                    { label: 'Business Ideas', value: stats.ideas, color: 'text-accent-600' },
                    { label: 'Completion Rate', value: `${stats.completionRate}%`, color: 'text-purple-600' }
                ].map((s) => (
                    <div key={s.label} className="card">
                        <div className="text-sm text-gray-500">{s.label}</div>
                        <div className={`text-3xl font-bold ${s.color}`}>{s.value}</div>
                    </div>
                ))}
            </div>

            <section className="mb-10">
                <h2 className="text-xl font-bold mb-4">Pending Ideas ({pendingIdeas.length})</h2>
                {pendingIdeas.length === 0 ? (
                    <div className="card text-center text-gray-500">No pending ideas</div>
                ) : (
                    <div className="space-y-3">
                        {pendingIdeas.map((i) => (
                            <div key={i._id} className="card flex justify-between items-center">
                                <div>
                                    <h3 className="font-semibold">{i.title}</h3>
                                    <p className="text-sm text-gray-600 line-clamp-1">{i.description}</p>
                                </div>
                                <button onClick={() => approveIdea(i._id)} className="btn btn-primary">Approve</button>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <section>
                <h2 className="text-xl font-bold mb-4">Recent Feedback ({feedbacks.length})</h2>
                <div className="space-y-3">
                    {feedbacks.slice(0, 10).map((f) => (
                        <div key={f._id} className="card">
                            <div className="flex justify-between mb-1">
                                <span className="font-medium">{f.user?.name}</span>
                                <span className="text-sm text-gray-500">{f.type}</span>
                            </div>
                            <p className="text-gray-600 text-sm">{f.message}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}