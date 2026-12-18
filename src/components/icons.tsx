import type { PillarId } from "@/data/content";

const props = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "size-[26px]",
  "aria-hidden": true,
} as const;

const icons: Record<PillarId, React.ReactNode> = {
  health: <path d="M3 12h4l2-5 4 10 2-5h6" />,
  safety: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
      <path d="M9.5 12l2 2 3.5-4" />
    </>
  ),
  career: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18" />
    </>
  ),
  finance: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M14.5 9.2c-.6-.8-1.4-1.2-2.5-1.2-1.4 0-2.4.7-2.4 1.8 0 2.7 5 1.3 5 4 0 1.1-1.1 1.9-2.6 1.9-1.2 0-2.1-.5-2.7-1.3M12 6.5V8m0 8v1.5" />
    </>
  ),
};

export function PillarIcon({ id }: { id: PillarId }) {
  return <svg {...props}>{icons[id]}</svg>;
}
