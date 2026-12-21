import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
    title: 'EntreSkill Hub | Build from your skills',
    description: 'Explore business ideas, practical roadmaps, and mentor support for your next step.',
    icons: {
        icon: '/icon.svg',
        shortcut: '/icon.svg'
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <Navbar />
                <main className="min-h-screen">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
