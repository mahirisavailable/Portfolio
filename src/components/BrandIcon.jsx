const ICON_PATHS = {
  github: (
    <path
      fill="currentColor"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
    />
  ),
  "itch.io": (
    <path
      fill="currentColor"
      d="M3.13 3.43C2.22 3.96 1.5 5.45 1.5 6.46v.82c0 1.06.99 2 1.9 2 1.08 0 1.99-.9 1.99-1.97 0 1.07.88 1.97 1.96 1.97 1.08 0 1.92-.9 1.92-1.97 0 1.07.9 1.97 1.98 1.97h.5c1.08 0 1.98-.9 1.98-1.97 0 1.07.84 1.97 1.92 1.97 1.08 0 1.96-.9 1.96-1.97 0 1.07.91 1.97 1.99 1.97.91 0 1.9-.94 1.9-2v-.82c0-1.01-.72-2.5-1.63-3.03C18.55 2.84 15.27 2.8 12 2.8s-6.55.04-8.87.63ZM10.02 9.95c-.62.65-1.57 1.05-2.67 1.05-.96 0-1.82-.32-2.43-.85v9.23c0 .9.72 1.62 1.62 1.62h10.92c.9 0 1.62-.72 1.62-1.62v-9.23c-.61.53-1.47.85-2.43.85-1.1 0-2.05-.4-2.67-1.05-.56.65-1.43 1.05-2.45 1.05h-.06c-1.02 0-1.89-.4-2.45-1.05Zm1.98 2.45 2.75 2.65h-1.65v2.75h-2.2v-2.75H9.25l2.75-2.65Z"
    />
  ),
  whatsapp: (
    <path
      fill="currentColor"
      d="M12.04 2a9.9 9.9 0 0 0-8.57 14.87L2.2 21.8l5.06-1.24A9.92 9.92 0 1 0 12.04 2Zm0 18.08a8.15 8.15 0 0 1-4.16-1.14l-.3-.18-3 .74.8-2.92-.2-.3a8.15 8.15 0 1 1 6.86 3.8Zm4.47-6.11c-.24-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.28.19-.53.07-.24-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.45-1.36-1.7-.14-.24-.02-.37.1-.5.11-.11.25-.28.37-.43.12-.14.16-.24.24-.4.08-.17.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.24-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.73 2.64 4.18 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.54.1.47-.07 1.45-.59 1.65-1.17.2-.57.2-1.06.14-1.16-.06-.11-.22-.17-.47-.29Z"
    />
  ),
  instagram: (
    <>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle cx="17.25" cy="6.75" r="1.2" fill="currentColor" />
    </>
  ),
  facebook: (
    <path
      fill="currentColor"
      d="M14.5 13.5h2.4l.9-3.6h-3.3V8.1c0-1.05.35-1.8 1.9-1.8H18V3.1C17.65 3.05 16.5 3 15.2 3c-2.85 0-4.7 1.7-4.7 4.85V9.9H7.5v3.6h3V21h4v-7.5Z"
    />
  ),
  codeforces: (
    <>
      <rect x="2.5" y="9" width="4.5" height="11" rx="1" fill="currentColor" />
      <rect x="9.75" y="4" width="4.5" height="16" rx="1" fill="currentColor" />
      <rect x="17" y="12" width="4.5" height="8" rx="1" fill="currentColor" />
    </>
  ),
  leetcode: (
    <path
      fill="currentColor"
      d="M13.48 2.5a1.15 1.15 0 0 1 1.62 0l1.1 1.1a1.15 1.15 0 0 1 0 1.63L9.3 12.14a4.1 4.1 0 0 0 0 5.8l1.27 1.27a4.1 4.1 0 0 0 5.8 0l2.46-2.46a1.15 1.15 0 1 1 1.63 1.63l-2.46 2.46a6.4 6.4 0 0 1-9.05 0L7.68 19.57a6.4 6.4 0 0 1 0-9.05l5.8-5.8V2.5Zm-1.72 10.6h9.09a1.15 1.15 0 1 1 0 2.3h-9.09a1.15 1.15 0 1 1 0-2.3Z"
    />
  ),
  codechef: (
    <>
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        d="M6.5 13.5c-1.8 0-3-1.35-3-3 0-1.75 1.4-3.1 3.15-3.1.4 0 .78.08 1.12.22A4.4 4.4 0 0 1 12 4.5a4.4 4.4 0 0 1 4.23 3.12c.34-.14.72-.22 1.12-.22 1.75 0 3.15 1.35 3.15 3.1 0 1.65-1.2 3-3 3v4.5H6.5v-4.5Z"
      />
      <line
        x1="6.5"
        y1="19.5"
        x2="17.5"
        y2="19.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </>
  ),
  atcoder: (
    <>
      {/* Crown */}
      <path
        fill="currentColor"
        d="M8.5 3.6 10 1.4l2 1.1 2-1.1 1.5 2.2h-7Z"
      />
      {/* Shield */}
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        d="M4.5 5.4 12 4.2l7.5 1.2v6.1c0 4.8-3.4 8-7.5 10-4.1-2-7.5-5.2-7.5-10V5.4Z"
      />
      {/* Globe */}
      <circle
        cx="12"
        cy="9.8"
        r="3.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <ellipse
        cx="12"
        cy="9.8"
        rx="1.55"
        ry="3.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <line
        x1="8.7"
        y1="9.8"
        x2="15.3"
        y2="9.8"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      {/* AC monogram */}
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.4 17.2 10.1 14.5l1.7 2.7"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        d="M15.4 14.9a1.45 1.45 0 1 0 0 2"
      />
    </>
  ),
  vjudge: (
    <>
      <circle
        cx="12"
        cy="12"
        r="9.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <line
        x1="3.3"
        y1="9.2"
        x2="20.7"
        y2="9.2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        fill="currentColor"
        d="M5.6 9.2h4.9v2.7a1.5 1.5 0 0 1-1.5 1.5H7.1a1.5 1.5 0 0 1-1.5-1.5V9.2Zm7.9 0h4.9v2.7a1.5 1.5 0 0 1-1.5 1.5H15a1.5 1.5 0 0 1-1.5-1.5V9.2Z"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        d="M7.5 15.2c1.1 2 2.7 2.8 4.5 2.8s3.4-.8 4.5-2.8"
      />
    </>
  ),
};

export default function BrandIcon({ name, className = "h-4 w-4 shrink-0" }) {
  const key = String(name || "").toLowerCase();
  const graphic = ICON_PATHS[key];
  if (!graphic) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {graphic}
    </svg>
  );
}
