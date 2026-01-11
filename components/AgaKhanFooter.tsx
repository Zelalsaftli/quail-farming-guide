import React from 'react';

export const AgaKhanFooter: React.FC = () => {
    // SVG representation of the new Aga Khan Foundation logo
    const LogoSVG = () => (
        <svg
            width="100"
            height="120"
            viewBox="0 0 159 191"
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto"
            fill="#008C45"
        >
            <path d="M60.204 110.533L40.136 130.601L20.068 110.533L40.136 90.465L60.204 110.533Z" />
            <path d="M100.068 110.533L79.9999 130.601L59.9319 110.533L79.9999 90.465L100.068 110.533Z" />
            <path d="M139.932 110.533L119.864 130.601L99.7959 110.533L119.864 90.465L139.932 110.533Z" />
            <path d="M80 138.799L59.932 158.867L39.864 138.799L59.932 118.731L80 138.799Z" />
            <path d="M119.864 138.799L99.796 158.867L79.728 138.799L99.796 118.731L119.864 138.799Z" />
            <path d="M159 138.799L138.932 158.867L118.864 138.799L138.932 118.731L159 138.799Z" />
            <path d="M60.204 167.065L40.136 187.133L20.068 167.065L40.136 146.997L60.204 167.065Z" />
            <path d="M100.068 167.065L79.9999 187.133L59.9319 167.065L79.9999 146.997L100.068 167.065Z" />
            <path d="M68.2399 0H91.5199V85.795L79.8799 97.435L68.2399 85.795V0Z" />
            <path d="M38.332 22.84H61.612L61.612 74.323L49.972 85.963L38.332 74.323L38.332 22.84Z" />
            <path d="M98.148 22.84H121.428V74.323L109.788 85.963L98.148 74.323V22.84Z" />
            <path d="M8.42395 45.68H31.704L31.704 74.287L20.064 85.927L8.42395 74.287L8.42395 45.68Z" />
            <path d="M127.956 45.68H151.236V74.287L139.596 85.927L127.956 74.287V45.68Z" />
        </svg>
    );

    return (
        <div className="mt-16 mb-8 text-center">
            <div
                className="inline-block pt-10 pb-8 px-8 rounded-2xl shadow-lg"
                style={{ background: 'radial-gradient(circle, #4a4a4a 0%, #282828 100%)' }}
            >
                <div className="mb-8">
                    <LogoSVG />
                </div>
                <div className="font-sans text-gray-200 leading-relaxed space-y-2">
                    <p className="text-lg font-bold tracking-wider">AGA KHAN FOUNDATION</p>
                    <p className="text-xs tracking-wide opacity-80">AN AGENCY OF THE AGA KHAN DEVELOPMENT NETWORK</p>
                </div>
            </div>
        </div>
    );
};
