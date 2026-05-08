import type { SVGProps } from "react";

export function TreeMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M16 28V14" />
      <path d="M16 14c0-4 3-7 7-8" />
      <path d="M16 14c0-4-3-7-7-8" />
      <path d="M16 18c0-3 2-5 5-6" />
      <path d="M16 18c0-3-2-5-5-6" />
      <path d="M10 28h12" />
    </svg>
  );
}
