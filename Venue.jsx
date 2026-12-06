import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { MapPin, Copy, CalendarPlus, Sparkles } from 'lucide-react';
import { event, venueNotes } from '../content';
import { Divider } from './Ornaments';

const ease = [0.16, 1, 0.3, 1];

const buildIcs = () =>
    [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//ShriSatyanarayanKatha//Invite//GU',
        'BEGIN:VEVENT',
        'UID:satyanarayan-katha-home-invite',
        'DTSTAMP:20261201T000000Z',
        `DTSTART:${event.icsStartUTC}`,
        `DTEND:${event.icsEndUTC}`,
        `SUMMARY:${event.title}`,
        `LOCATION:${event.address}`,
        'DESCRIPTION:હાર્દિક આમંત્રણ — કથા શ્રવણ, આરતી અને મહાપ્રસાદ',
        'END:VEVENT',
        'END:VCALENDAR',
    ].join('\r\n');

const downloadIcs = () => {
    const blob = new Blob([buildIcs()], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'shri-satyanarayan-katha.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast.success('કેલેન્ડર ફાઈલ ડાઉનલોડ થઈ ગઈ');
};

const copyAddress = async () => {
    try {
        await navigator.clipboard.writeText(event.address);
    } catch {
        const t = document.createElement('textarea');
        t.value = event.address;
        document.body.appendChild(t);
        t.select();
        document.execCommand('copy');
        t.remove();
    }
    toast.success('સરનામું કૉપી થઈ ગયું');
};

const MAP_URL =
    'https://www.google.com/maps/search/?api=1&query=C-1202%2C%20Arjun%20Skylife%2C%20Science%20City%20Road%2C%20Ahmedabad';

export default function Venue() {
    const mapUrl = MAP_URL;

    return (
        <section
            id="venue"
            data-testid="location-section"
            className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12"
        >
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease }}
                    className="text-center mb-12"
                >
                    <p className="section-eyebrow mb-3">સ્થળ અને માર્ગદર્શન</p>
                    <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold gold-text">
                        કથા સ્થળ
                    </h2>
                    <Divider className="mt-5" />
                </motion.div>

                <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-stretch">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.9, ease }}
                        className="lg:col-span-3 card-gold p-7 sm:p-10 flex flex-col"
                        data-testid="venue-address-card"
                    >
                        <div className="flex items-start gap-4">
                            <span className="shrink-0 w-12 h-12 rounded-full border border-temple-foil/45 bg-temple-foil/10 flex items-center justify-center">
                                <MapPin className="w-5 h-5 text-temple-foil" />
                            </span>
                            <p
                                className="font-display text-lg sm:text-2xl leading-relaxed text-temple-chandan"
                                data-testid="venue-address-text"
                            >
                                {event.address}
                            </p>
                        </div>

                        <ul className="mt-7 space-y-3" data-testid="venue-notes">
                            {venueNotes.map((n, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-temple-chandan/85">
                                    <Sparkles className="w-4 h-4 mt-1 text-temple-foil shrink-0" />
                                    {n}
                                </li>
                            ))}
                        </ul>

                        <div className="mt-auto pt-8 flex flex-wrap gap-3">
                            <a
                                href={mapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="open-map-button"
                                className="gold-sheen inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-amber-300 to-amber-600 px-6 py-3 font-display font-bold text-temple-void shadow-[0_10px_30px_rgba(245,158,11,.35)] transition-transform duration-300 hover:scale-[1.04] active:scale-95"
                            >
                                <MapPin className="w-4 h-4" />
                                નકશો ખોલો
                            </a>
                            <button
                                onClick={copyAddress}
                                data-testid="copy-address-button"
                                className="inline-flex items-center gap-2 rounded-full border border-temple-foil/45 px-6 py-3 font-display font-semibold text-temple-chandan hover:bg-temple-foil/10 transition-colors duration-300"
                            >
                                <Copy className="w-4 h-4" />
                                સરનામું કૉપી કરો
                            </button>
                            <button
                                onClick={downloadIcs}
                                data-testid="calendar-ics-button"
                                className="inline-flex items-center gap-2 rounded-full border border-temple-foil/45 px-6 py-3 font-display font-semibold text-temple-chandan hover:bg-temple-foil/10 transition-colors duration-300"
                            >
                                <CalendarPlus className="w-4 h-4" />
                                કેલેન્ડરમાં ઉમેરો
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.9, delay: 0.12, ease }}
                        className="lg:col-span-2 ornate-frame rounded-2xl overflow-hidden relative min-h-[320px]"
                        data-testid="venue-kalash-frame"
                    >
                        <img
                            src="images/kalash-puja.jpg"
                            alt="પુણ્ય કલશ અને દીવો"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-temple-void/90 via-transparent to-transparent" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
