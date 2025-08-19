import type { SVGProps } from "react";

const LotusIcon = (props: SVGProps<SVGSVGElement>) => (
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
    <path d="M8 17.3a5 5 0 0 0 8 0" />
    <path d="M2 12h1.2a2 2 0 0 1 1.8 1.2l1.4 2.6a2 2 0 0 0 3.6 0l1.4-2.6a2 2 0 0 1 1.8-1.2H22" />
    <path d="M4.6 7.1a5 5 0 0 1 7.8 0" />
    <path d="M11.6 2.2a5 5 0 0 1 0.8 0" />
  </svg>
);

export default LotusIcon;
