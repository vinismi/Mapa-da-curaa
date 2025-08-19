import type { SVGProps } from "react";

const NatureIcon = (props: SVGProps<SVGSVGElement>) => (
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
        <path d="M12 22V8" />
        <path d="M12 8H8a4 4 0 1 0 0-8h8a4 4 0 1 0 0 8h-4" />
        <path d="M12 22a4 4 0 0 0 4-4h-8a4 4 0 0 0 4 4z" />
    </svg>
);

export default NatureIcon;
