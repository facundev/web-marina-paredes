function IconoServicio({ children }) {
  return (
    <svg aria-hidden="true" width="52" height="52" viewBox="0 0 48 48"
      fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

export function CuidadoIcon() {
  return (
    <IconoServicio>
      <path d="M25 22C21 18 15 14 15 9.5a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3C35 14 29 18 25 22Z" />
      <path d="M4 28h6v14H4zM10 30l5-3a7 7 0 0 1 6-1l8 2a3 3 0 0 1-1 6l-8-1M10 39l12 4a8 8 0 0 0 7-1l14-12c2-2 0-6-3-4l-9 5" />
    </IconoServicio>
  )
}

export function CalendarioIcon() {
  return (
    <IconoServicio>
      <rect x="5" y="9" width="38" height="33" rx="4" />
      <path d="M5 18h38M15 5v8M33 5v8M17 30l5 5 10-11" />
    </IconoServicio>
  )
}

export function AnillosIcon() {
  return (
    <IconoServicio>
      <circle cx="16" cy="27" r="13" />
      <circle cx="32" cy="27" r="13" />
      <path d="M16 14l-5-6 3-3h4l3 3z" />
    </IconoServicio>
  )
}

export function FlechaIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  )
}

export function InstagramIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.7" cy="6.4" r="1.2" stroke="none" fill="currentColor" />
    </svg>
  )
}

export function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M1.1 23 2.7 17.3a11 11 0 1 1 4.2 4.2L1.1 23Zm2.6-2.6 3.5-.9.3.2a9.1 9.1 0 1 0-2.9-2.9l.2.3-1.1 3.3Z" />
      <path d="M8.3 6.4c.3 0 .5.1.7.6l1 2.4c.1.4-.2.8-.8 1.5-.2.2-.2.4-.1.6 1 1.8 2.1 2.7 3.9 3.4.3.1.4.1.6-.1l1.1-1.4c.2-.3.4-.3.8-.2l2.5 1.2c.4.2.4.4.3 1-.2 1.4-1.6 2.4-3.2 2.3-3.9-.3-8.9-5.1-9.1-8.3 0-1.3 1-3 2.3-3Z" />
    </svg>
  )
}
