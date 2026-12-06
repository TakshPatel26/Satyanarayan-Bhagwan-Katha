import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { Toaster } from 'sonner';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Invitation from './components/Invitation';
import Venue from './components/Venue';
import Footer from './components/Footer';
import './App.css';

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
    constructor(props: { children: React.ReactNode }) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    componentDidCatch(err: unknown) {
        console.error(err);
    }
    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-temple-void text-temple-chandan p-6 text-center font-body">
                    <p>મંગલમય દર્શન માટે પેજ રિફ્રેશ કરવા વિનંતી છે.</p>
                </div>
            );
        }
        return this.props.children;
    }
}

function SmoothScroll({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
        (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
        let raf: number;
        const loop = (t: number) => {
            lenis.raf(t);
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            lenis.destroy();
            (window as unknown as { __lenis?: Lenis | null }).__lenis = null;
        };
    }, []);
    return <>{children}</>;
}

export default function App() {
    return (
        <ErrorBoundary>
            <SmoothScroll>
                <div
                    lang="gu"
                    className="bg-temple-void text-temple-ivory font-body min-h-screen relative"
                >
                    <Hero />
                    <Marquee />
                    <Invitation />
                    <Venue />
                    <Footer />
                    <Toaster
                        position="top-center"
                        theme="dark"
                        toastOptions={{
                            style: {
                                background: '#241009',
                                border: '1px solid rgba(245,158,11,.35)',
                                color: '#FDFBF7',
                                fontFamily: "'Hind Vadodara', sans-serif",
                            },
                        }}
                    />
                </div>
            </SmoothScroll>
        </ErrorBoundary>
    );
}
