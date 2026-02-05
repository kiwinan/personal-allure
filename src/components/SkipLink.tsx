import React from 'react';

const SkipLink = () => {
    return (
        <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[100] px-4 py-2 bg-background text-foreground border rounded-md shadow-lg"
        >
            Skip to main content
        </a>
    );
};

export default SkipLink;
