import { marqueePhrases } from '../content';

const Row = ({ hidden }) => (
    <div aria-hidden={hidden ? 'true' : undefined} className="flex shrink-0 items-center">
        {marqueePhrases.map((p, i) => (
            <span key={i} className="flex items-center">
                <span className="font-serifgu whitespace-nowrap px-6 sm:px-10 text-sm sm:text-lg text-temple-chandan/90">
                    {p}
                </span>
                <svg viewBox="0 0 24 24" className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" fill="#FBBF24" aria-hidden="true">
                    <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" />
                </svg>
            </span>
        ))}
    </div>
);

export default function Marquee() {
    return (
        <section
            data-testid="sacred-marquee"
            className="relative overflow-hidden border-y border-temple-foil/25 bg-temple-mahogany/70 py-4 sm:py-5"
        >
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-temple-void to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-temple-void to-transparent z-10" />
            <div className="flex w-max animate-[marquee_46s_linear_infinite] hover:[animation-play-state:paused]">
                <Row hidden={false} />
                <Row hidden={true} />
            </div>
        </section>
    );
}
