import { useMemo } from 'react';

export default function Embers({ count = 26 }) {
    const embers = useMemo(
        () =>
            Array.from({ length: count }, (_, i) => ({
                id: i,
                left: Math.random() * 100,
                size: 3 + Math.random() * 7,
                duration: 9 + Math.random() * 14,
                delay: -Math.random() * 20,
                drift: -40 + Math.random() * 80,
            })),
        [count]
    );
    return (
        <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            aria-hidden="true"
            data-testid="ember-particles"
        >
            {embers.map((e) => (
                <span
                    key={e.id}
                    className="ember"
                    style={{
                        left: `${e.left}%`,
                        width: e.size,
                        height: e.size,
                        animationDuration: `${e.duration}s`,
                        animationDelay: `${e.delay}s`,
                        '--drift': `${e.drift}px`,
                    }}
                />
            ))}
        </div>
    );
}
