type IconProps = { className?: string };

export function GmailIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden focusable="false">
      <path fill="#fff" d="M6 12h36v24H6z" />
      <path
        fill="#4285F4"
        d="M41 38h-4V19.5L24 29 11 19.5V38H7a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3h1l16 11.7L40 10h1a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3Z"
      />
      <path fill="#34A853" d="M4 35a3 3 0 0 0 3 3h4V19.5L4 14.3V35Z" />
      <path fill="#FBBC04" d="M44 35a3 3 0 0 1-3 3h-4V19.5l7-5.2V35Z" />
      <path fill="#EA4335" d="M4 13.5 24 28.3 44 13.5V13a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v.5Z" />
    </svg>
  );
}

export function GithubIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false">
      <path
        fill="#ffffff"
        d="M12 .3a12 12 0 0 0-3.79 23.4c.6.1.82-.26.82-.58l-.01-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.13-.3-.54-1.53.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.23 0 4.63-2.8 5.65-5.48 5.95.43.37.82 1.1.82 2.22l-.01 3.29c0 .32.21.7.83.58A12 12 0 0 0 12 .3Z"
      />
    </svg>
  );
}

export function LinkedinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false">
      <rect width="24" height="24" rx="3" fill="#0A66C2" />
      <path
        fill="#ffffff"
        d="M7.1 9.3H4.6V19h2.5V9.3ZM5.85 5A1.45 1.45 0 1 0 5.85 7.9 1.45 1.45 0 0 0 5.85 5ZM19.4 13.5c0-2.6-1.39-3.8-3.24-3.8-1.5 0-2.17.82-2.54 1.4V9.3H11.1c.03.7 0 9.7 0 9.7h2.52v-5.42c0-.24.02-.49.09-.66.19-.49.63-.99 1.38-.99.97 0 1.36.74 1.36 1.83V19h2.52l.03-5.5Z"
      />
    </svg>
  );
}

export function PdfIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false">
      <path
        fill="#F5F5F3"
        d="M5 1.75h9L20 7.5V21a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 21V3.25A1.5 1.5 0 0 1 5.5 1.75Z"
      />
      <path fill="#C9C9C4" d="M14 1.75 20 7.5h-6V1.75Z" />
      <rect x="2" y="11.5" width="16" height="7.5" rx="1.4" fill="#E2231A" />
      <path
        fill="#ffffff"
        d="M4.6 17.6v-4.3h1.6c1 0 1.6.5 1.6 1.4S7.2 16 6.2 16h-.6v1.6h-1Zm1-2.4h.5c.4 0 .6-.2.6-.5s-.2-.5-.6-.5h-.5v1Zm3 2.4v-4.3h1.5c1.3 0 2.1.8 2.1 2.1s-.8 2.2-2.1 2.2H8.6Zm1-.9h.4c.7 0 1.1-.4 1.1-1.3 0-.8-.4-1.2-1.1-1.2h-.4v2.5Zm3.6.9v-4.3h2.8v.9h-1.8v.9h1.6v.9h-1.6v1.6h-1Z"
      />
    </svg>
  );
}
