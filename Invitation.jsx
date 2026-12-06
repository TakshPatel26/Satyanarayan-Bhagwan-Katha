import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Expand } from 'lucide-react';
import { event, invitationLetter } from '../content';
import { OmMark, Divider, Swastik } from './Ornaments';

const SectionHead = () => (
    <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-12"
    >
        <p className="section-eyebrow mb-3">{invitationLetter.eyebrow}</p>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold gold-text">
            આપ સૌએ પધારવા હાર્દિક વિનંતી
        </h2>
        <Divider className="mt-5" />
    </motion.div>
);

export default function Invitation() {
    const [zoom, setZoom] = useState(false);
    const hasCard = Boolean(event.invitationImage);

    return (
        <section
            id="invitation"
            data-testid="invitation-card-section"
            className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12"
        >
            <div className="max-w-6xl mx-auto">
                <SectionHead />
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="card-gold relative p-7 sm:p-10 flex flex-col justify-center"
                        data-testid="invitation-letter-card"
                    >
                        <OmMark className="absolute -top-2 right-4 w-20 h-20 opacity-[0.12] pointer-events-none" />
                        <Swastik className="w-7 h-7 mb-5 opacity-80" />
                        <p className="font-display text-xl sm:text-2xl text-temple-foil mb-4">
                            {invitationLetter.salutation}
                        </p>
                        <p className="text-base sm:text-lg leading-loose text-temple-chandan/95">
                            {invitationLetter.body}
                        </p>
                        <div className="mt-8 text-right">
                            <p className="text-sm text-temple-chandan/75 mb-1">
                                {invitationLetter.signatureLabel}
                            </p>
                            <div
                                className="font-display text-lg sm:text-xl leading-relaxed"
                                data-testid="invitation-host-name"
                            >
                                {event.hostLines.map((line, i) => (
                                    <p key={i} className="gold-text">
                                        {line}
                                    </p>
                                ))}
                                <p className="text-sm sm:text-base text-temple-chandan/70 mt-1">
                                    {event.hostFamily}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                        className="ornate-frame rounded-2xl overflow-hidden relative aspect-square max-w-md w-full mx-auto"
                        data-testid="user-invitation-image-frame"
                    >
                        <img
                            src={hasCard ? event.invitationImage : 'images/kalash-puja.jpg'}
                            alt="આમંત્રણ પત્રિકા"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-temple-void/95 via-temple-void/25 to-transparent" />
                        {hasCard ? (
                            <button
                                data-testid="invitation-image-modal-button"
                                onClick={() => setZoom(true)}
                                className="absolute inset-0 flex flex-col items-center justify-end pb-8 gap-3 group"
                            >
                                <span className="inline-flex items-center gap-2 rounded-full bg-temple-foil px-6 py-2.5 font-display font-bold text-temple-void transition-transform duration-300 group-hover:scale-105">
                                    <Expand className="w-4 h-4" />
                                    {invitationLetter.frameCta}
                                </span>
                            </button>
                        ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-end pb-8 px-6 text-center">
                                <span
                                    className="rounded-full border border-temple-foil/50 bg-temple-void/80 backdrop-blur px-5 py-2 font-display font-semibold text-temple-chandan"
                                    data-testid="invitation-frame-placeholder"
                                >
                                    {invitationLetter.framePlaceholderNote}
                                </span>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>

            <AnimatePresence>
                {zoom && hasCard && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[300] bg-temple-void/92 backdrop-blur-md flex items-center justify-center p-5"
                        onClick={() => setZoom(false)}
                        data-testid="invitation-image-modal"
                    >
                        <motion.img
                            initial={{ scale: 0.85, y: 24 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                            src={event.invitationImage}
                            alt="આમંત્રણ પત્રિકા"
                            className="max-h-[86vh] max-w-full rounded-xl border border-temple-foil/50 shadow-[0_30px_90px_rgba(0,0,0,.8)]"
                        />
                        <button
                            data-testid="invitation-modal-close"
                            onClick={() => setZoom(false)}
                            className="absolute top-5 right-5 rounded-full border border-temple-foil/50 bg-temple-void/70 p-3 text-temple-chandan hover:text-temple-foil transition-colors"
                            aria-label="બંધ કરો"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
