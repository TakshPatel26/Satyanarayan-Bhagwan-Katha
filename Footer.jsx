import { motion } from 'framer-motion';
import { event, footer } from '../content';
import { Divider, Diya, OmMark } from './Ornaments';

export default function Footer() {
    return (
        <footer
            data-testid="blessing-footer"
            className="relative pt-20 pb-12 px-4 sm:px-6 text-center overflow-hidden"
        >
            <div
                className="absolute inset-x-0 bottom-0 h-64 pointer-events-none"
                style={{
                    background:
                        'radial-gradient(ellipse at 50% 120%, rgba(251,191,36,.16) 0%, transparent 65%)',
                }}
                aria-hidden="true"
            />
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="relative max-w-2xl mx-auto"
            >
                <div className="float-y w-20 sm:w-24 mx-auto mb-6">
                    <Diya />
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold gold-text leading-snug">
                    {footer.blessing}
                </h2>
                <Divider className="my-7" />
                <p className="text-sm sm:text-base leading-relaxed text-temple-chandan/85">
                    {footer.note}
                </p>
                <p className="mt-8 text-sm text-temple-chandan/70">{footer.inviteLine}</p>
                <div className="font-display text-lg sm:text-xl text-temple-foil mt-1" data-testid="footer-host-name">
                    {event.hostLines.map((line, i) => (
                        <p key={i} className="leading-relaxed">
                            {line}
                        </p>
                    ))}
                    <p className="text-sm sm:text-base text-temple-chandan/70 mt-1">{event.hostFamily}</p>
                </div>
                <OmMark className="w-10 h-10 mx-auto mt-8 opacity-60" />
                <p className="mt-4 text-xs text-temple-chandan/50">
                    {event.date} · {event.time}
                </p>
            </motion.div>
        </footer>
    );
}
