import type { SVGProps } from "react";

const ReleaseIcon = (props: SVGProps<SVGSVGElement>) => (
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
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-2.5-4-5-4.5" />
        <path d="M5 14.5c0-2 1-3.9 3-5.5" />
        <path d="M15 8" />
        <path d="M9.5 9.5c.6-1.2 1.4-2.3 2.5-3" />
        <path d="M14 22a7 7 0 0 0-7-7" />
        <path d="M22 6V3h-3" />
        <path d="M17 8 22 3" />
        <path d="M17 3c-2.4 1.8-3.4 4.1-3.4 6.6" />
    </svg>
);

export default ReleaseIcon;
