import type { ServiceIcon as IconName } from "@/lib/site";

const paths: Record<IconName, React.ReactNode> = {
  office: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
  warehouse: (
    <>
      <path d="M3 21V9l9-6 9 6v12" />
      <rect x="8" y="13" width="8" height="8" />
      <path d="M8 17h8" />
    </>
  ),
  logistics: (
    <>
      <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
  labor: <path d="M4 16a8 8 0 0 1 16 0M2 16h20v3H2zM10 8V6h4v2" />,
  admin: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </>
  ),
  va: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="14" width="4" height="6" rx="1" />
      <rect x="17" y="14" width="4" height="6" rx="1" />
    </>
  ),
  it: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4M10 8l-2 2 2 2M14 8l2 2-2 2" />
    </>
  ),
  cleaning: <path d="M6 9h12l-1 12H7zM9 9V6a3 3 0 0 1 6 0v3" />,
  maintenance: (
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" />
  ),
};

export function ServiceIcon({ name }: { name: IconName }) {
  return (
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-700">
      <svg
        viewBox="0 0 24 24"
        width="26"
        height="26"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {paths[name]}
      </svg>
    </span>
  );
}
