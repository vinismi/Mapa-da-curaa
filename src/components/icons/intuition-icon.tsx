import type { SVGProps } from "react";

const IntuitionIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        {...props}
    >
        <path d="M14.5 9A12.5 12.5 0 0 0 3 11c0 2.5 1.5 5 5 5h1"/>
        <path d="M9.5 9A12.5 12.5 0 0 1 21 11c0 2.5-1.5 5-5 5h-1"/>
        <path d="M12 6a1 1 0 0 0-1 1v1a1 1 0 0 0 2 0V7a1 1 0 0 0-1-1z"/>
        <path d="M12 12a1 1 0 0 0-1 1v2a1 1 0 0 0 2 0v-2a1 1 0 0 0-1-1z"/>
        <path d="M10 18a2 2 0 0 0 4 0"/>
        <path d="m14.2 12.8.8.8"/>
        <path d="m8.9 13.6.8-.8"/>
    </svg>
);

export default IntuitionIcon;
