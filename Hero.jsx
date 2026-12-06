import { useRef } from 'react';
import {
    motion,
    useScroll,
    useTransform,
    useMotionValue,
    useSpring,
} from 'framer-motion';
import { ChevronDown, MapPin, CalendarClock } from 'lucide-react';
import { event } from '../content';
import { Toran, Diya, Bell } from './Ornaments';
import Embers from './Embers';
import { scrollToId } from '../lib/scroll';

const MaskLine = ({ children, delay = 0, className = '' }) => (
    <span className="block overflow-hidden pb-1">
        <motion.span
            className={`block ${className}`}
            initial={{ y: '115%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
        >
            {children}
        </motion.span>
    </span>
);

const ease = [0.16, 1, 0.3, 1];

export default function Hero() {
    const ref = useRef(null);
    const mx = useMotionValue(0.5);
    const my = useMotionValue(0.5);
    const rX = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 55, damping: 16 });
    const rY = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 55, damping: 16 });

    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
    const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
    const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

    const onMove = (e) => {
        if (!window.matchMedia('(hover: hover)').matches) return;
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
    };

    return (
        <section
            id="hero"
            ref={ref}
            onMouseMove={onMove}
            onMouseLeave={() => { mx.set(0.5); my.set(0.5); }}
            data-testid="hero-section"
            className="relative min-h-[100svh] overflow-hidden flex flex-col"
        >
            <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
                <img
                    src="images/hero-mandap.jpg"
                    alt="સોનેરી મંડપ"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-temple-void/55" />
                <div className="absolute inset-0 bg-gradient-to-b from-temple-void/85 via-transparent to-temple-void" />
                <div
                    className="absolute inset-0"
                    style={{ background: 'radial-gradient(ellipse at 50% 30%, transparent 30%, rgba(13,7,4,.9) 100%)' }}
                />
            </motion.div>

            <Embers count={26} />

            <Toran className="absolute top-0 left-0 w-full h-14 sm:h-20 z-20 drop-shadow-[0_4px_18px_rgba(0,0,0,.8)]" />
            <div className="absolute top-8 sm:top-12 left-[14%] sm:left-[20%] z-20 bell-swing">
                <Bell className="w-7 sm:w-9 drop-shadow-[0_6px_14px_rgba(0,0,0,.9)]" />
            </div>
            <div
                className="absolute top-8 sm:top-12 right-[14%] sm:right-[20%] z-20 bell-swing"
                style={{ animationDelay: '-2.1s' }}
            >
                <Bell className="w-7 sm:w-9 drop-shadow-[0_6px_14px_rgba(0,0,0,.9)]" />
            </div>

            <motion.div
                style={{ perspective: 1200, opacity: fade }}
                className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 pt-24 pb-16"
            >
                <motion.div
                    style={{ rotateX: rX, rotateY: rY, transformStyle: 'preserve-3d' }}
                    className="w-full max-w-3xl text-center will-change-transform"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.15, ease }}
                        className="float-y mx-auto w-24 sm:w-28 mb-4"
                        style={{ transform: 'translateZ(50px)' }}
                    >
                        <Diya />
                    </motion.div>

                    <p className="section-eyebrow mb-2" data-testid="hero-invocation">
                        {event.invocationTop}
                    </p>
                    <p className="font-serifgu gold-text text-base sm:text-lg mb-4">{event.mantra}</p>

                    <h1 className="font-display font-bold leading-[1.12] text-glow-gold">
                        <MaskLine delay={0.3} className="text-4xl sm:text-5xl lg:text-6xl gold-text">
                            {event.titleLine1}
                        </MaskLine>
                        <MaskLine delay={0.42} className="text-4xl sm:text-5xl lg:text-6xl gold-text">
                            {event.titleLine2}
                        </MaskLine>
                    </h1>

                    <MaskLine delay={0.56} className="mt-3 text-lg sm:text-2xl font-display text-temple-chandan/95">
                        {event.inviteWord}
                    </MaskLine>

                    <motion.div
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.75, ease }}
                        className="mt-7 flex flex-col items-center gap-3"
                    >
                        <div
                            className="inline-flex flex-wrap justify-center items-center gap-x-3 gap-y-1 rounded-full border border-temple-foil/40 bg-temple-void/60 backdrop-blur-md px-5 py-2.5"
                            data-testid="hero-date-badge"
                        >
                            <span className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-temple-chandan">
                                <CalendarClock className="w-4 h-4 text-temple-foil" />
                                {event.date}
                            </span>
                            <span className="hidden sm:inline w-1.5 h-1.5 rounded-full bg-temple-foil" />
                            <span className="text-sm sm:text-base text-temple-foil font-medium">{event.time}</span>
                        </div>
                        <p
                            className="inline-flex items-center gap-2 text-sm sm:text-base text-temple-chandan/90"
                            data-testid="hero-venue-preview"
                        >
                            <MapPin className="w-4 h-4 text-temple-foil shrink-0" />
                            {event.venueShort}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.9, ease }}
                        className="mt-8 flex flex-wrap items-center justify-center gap-4"
                    >
                        <button
                            data-testid="hero-invite-cta"
                            onClick={() => scrollToId('invitation')}
                            className="gold-sheen rounded-full bg-gradient-to-b from-amber-300 to-amber-600 px-8 py-3 font-display font-bold text-temple-void text-lg shadow-[0_10px_36px_rgba(245,158,11,.4)] transition-transform duration-300 hover:scale-[1.04] active:scale-95"
                        >
                            આમંત્રણ નિહાળો
                        </button>
                        <button
                            data-testid="hero-vidhi-cta"
                            onClick={() => scrollToId('venue')}
                            className="rounded-full border border-temple-foil/45 px-8 py-3 font-display font-semibold text-temple-chandan hover:bg-temple-foil/10 transition-colors duration-300"
                        >
                            સ્થળ જુઓ
                        </button>
                    </motion.div>
                </motion.div>
            </motion.div>

            <motion.button
                onClick={() => scrollToId('invitation')}
                data-testid="hero-scroll-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6, duration: 0.8 }}
                className="relative z-10 mx-auto mb-6 flex flex-col items-center gap-1 text-temple-chandan/70 hover:text-temple-foil transition-colors"
                aria-label="નીચે સ્ક્રોલ કરો"
            >
                <span className="text-xs font-semibold">આગળ જુઓ</span>
                <ChevronDown className="w-5 h-5 animate-bounce" />
            </motion.button>
        </section>
    );
}
