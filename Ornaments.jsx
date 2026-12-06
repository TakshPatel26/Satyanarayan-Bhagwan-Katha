export const GoldDefs = ({ id }) => (
    <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FDE68A" />
            <stop offset=".5" stopColor="#FBBF24" />
            <stop offset="1" stopColor="#B45309" />
        </linearGradient>
    </defs>
);

export const Toran = ({ className = '' }) => {
    const N = 12;
    return (
        <svg
            viewBox="0 0 1200 110"
            fill="none"
            className={className}
            preserveAspectRatio="xMidYMin meet"
            aria-hidden="true"
        >
            <GoldDefs id="toranGold" />
            <line x1="0" y1="8" x2="1200" y2="8" stroke="url(#toranGold)" strokeWidth="4" />
            {Array.from({ length: N }).map((_, i) => {
                const cx = (i + 0.5) * (1200 / N);
                const w = 1200 / N - 14;
                return (
                    <g key={i}>
                        <path
                            d={`M ${cx - w / 2} 10 Q ${cx} 96 ${cx + w / 2} 10`}
                            stroke="url(#toranGold)"
                            strokeWidth="5"
                            fill="none"
                        />
                        <circle cx={cx} cy={70 + (i % 3) * 7} r="9" fill="#F59E0B" />
                        <circle cx={cx} cy={70 + (i % 3) * 7} r="4.5" fill="#D92D20" opacity=".85" />
                        <path
                            d={`M ${cx} ${78 + (i % 3) * 7} l 7 20 l -14 0 z`}
                            fill="#4A0E17"
                            stroke="#B45309"
                            strokeWidth="1.5"
                        />
                    </g>
                );
            })}
        </svg>
    );
};

export const Diya = ({ className = '' }) => (
    <div className={`relative ${className}`} aria-hidden="true">
        <div
            className="glow-pulse absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340%] aspect-square rounded-full"
            style={{
                background:
                    'radial-gradient(circle, rgba(251,191,36,.5) 0%, rgba(217,119,6,.22) 45%, transparent 72%)',
            }}
        />
        <svg viewBox="0 0 120 130" className="relative w-full h-full" fill="none">
            <GoldDefs id="diyaGold" />
            <g className="flame">
                <path
                    d="M60 8c8 13 17 20 17 33 0 11-8 19-17 19s-17-8-17-19c0-6 3-11 7-16 .7 6 3.5 9 8 10-4-8-1-19 2-27z"
                    fill="url(#diyaGold)"
                />
                <path
                    d="M60 22c4.5 7.5 9.5 11.5 9.5 19.5 0 6.3-4.3 10.7-9.5 10.7s-9.5-4.4-9.5-10.7c0-4.5 3.3-8 6.5-12 .4 3.4 2 5.2 4.6 5.8-2.2-4.4-.6-8.6-1.6-13.3z"
                    fill="#FEF3C7"
                />
            </g>
            <path d="M14 78h92c-4 22-24 34-46 34S18 100 14 78z" fill="url(#diyaGold)" />
            <ellipse cx="60" cy="78" rx="46" ry="8" fill="#FDE68A" />
            <ellipse cx="60" cy="78" rx="30" ry="4.6" fill="#78350F" opacity=".55" />
            <path d="M30 106c9 6.5 19.5 9.5 30 9.5s21-3 30-9.5" stroke="#B45309" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".85" />
        </svg>
    </div>
);

export const Bell = ({ className = '' }) => (
    <svg viewBox="0 0 60 100" className={className} fill="none" aria-hidden="true">
        <GoldDefs id="bellGold" />
        <line x1="30" y1="0" x2="30" y2="14" stroke="#B45309" strokeWidth="3" />
        <circle cx="30" cy="17" r="4" fill="url(#bellGold)" />
        <path d="M30 20c-11 0-17 9-17 24v18c0 5 3 8 8 8h18c5 0 8-3 8-8V44c0-15-6-24-17-24z" fill="url(#bellGold)" />
        <path d="M22 30c-2.5 4-3.5 9-3.5 15v18" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" opacity=".55" />
        <path d="M27 74h6v7c0 2.4-1.4 4-3 4s-3-1.6-3-4v-7z" fill="url(#bellGold)" />
        <circle cx="30" cy="86" r="5.5" fill="#D97706" />
    </svg>
);

export const Swastik = ({ className = '' }) => (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
        <GoldDefs id="swastikGold" />
        <g stroke="url(#swastikGold)" strokeWidth="7" strokeLinecap="round">
            <path d="M14 40h52M40 14v52" />
            <path d="M14 14h16M14 14v16M50 14h16M66 14v16M14 50v16M14 66h16M66 50v16M50 66h16M66 66v-0.5" />
        </g>
        <circle cx="40" cy="40" r="5" fill="#D92D20" />
    </svg>
);

export const OmMark = ({ className = '' }) => (
    <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
        <GoldDefs id="omGold" />
        <text
            x="50"
            y="62"
            textAnchor="middle"
            fontSize="58"
            fontWeight="700"
            fill="url(#omGold)"
            style={{ fontFamily: "'Noto Serif Gujarati', serif" }}
        >
            ૐ
        </text>
    </svg>
);

export const Divider = ({ className = '' }) => (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
        <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-temple-foil/70" />
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#F59E0B">
            <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" />
        </svg>
        <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-temple-foil/70" />
    </div>
);
