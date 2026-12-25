const Icons = {
  GitHub: () => (
    <svg width={20} height={20} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
      <path
        transform="scale(0.0417)"
        d="M256 32C132.3 32 32 134.9 32 261.7c0 101.5 64.2 187.5 153.2 217.9a17.56 17.56 0 003.8.4c8.3 0 11.5-6.1 11.5-11.4 0-5.5-.2-19.9-.3-39.1a102.4 102.4 0 01-22.6 2.7c-43.1 0-52.9-33.5-52.9-33.5-10.2-26.5-24.9-33.6-24.9-33.6-19.5-13.7-.1-14.1 1.4-14.1h.1c22.5 2 34.3 23.8 34.3 23.8 11.2 19.6 26.2 25.1 39.6 25.1a63 63 0 0025.6-6c2-14.8 7.8-24.9 14.2-30.7-49.7-5.8-102-25.5-102-113.5 0-25.1 8.7-45.6 23-61.6-2.3-5.8-10-29.2 2.2-60.8a18.64 18.64 0 015-.5c8.1 0 26.4 3.1 56.6 24.1a208.21 208.21 0 01112.2 0c30.2-21 48.5-24.1 56.6-24.1a18.64 18.64 0 015 .5c12.2 31.6 4.5 55 2.2 60.8 14.3 16.1 23 36.6 23 61.6 0 88.2-52.4 107.6-102.3 113.3 8 7.1 15.2 21.1 15.2 42.5 0 30.7-.3 55.5-.3 63 0 5.4 3.1 11.5 11.4 11.5a19.35 19.35 0 004-.4C415.9 449.2 480 363.1 480 261.7 480 134.9 379.7 32 256 32z"
      />
    </svg>
  ),
  Globe: () => (
    <svg width="18" height="18" viewBox="0 0 24 24"
      className="req_fillnone"
      strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  FriendLink: () => (
    <svg width="18" height="18" viewBox="0 0 24 24"
      className="req_fillnone"
      strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true"
    >
      <path d="M10 14a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5" />
      <path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5" />
    </svg>
  ),
  Scrolldown: () => (
    <svg className="svg-scrolldown" style={{
      position: "absolute",
      bottom: "30px",
      left: "50%",
      transform: "translateX(-50%)",
      width: "40px",
      height: "40px",
      animation: "bounce 1.5s infinite"
    }} viewBox="0 0 24 24">
      <path d="M12 14.5l-5-5 1.4-1.4 3.6 3.6 3.6-3.6 1.4 1.4z" />
    </svg>
  ),
  Menu: () => ( // Source: Ionicons
    <svg width={24} height={24} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path
        fill="none"
        strokeLinecap="round"
        strokeMiterlimit="10"
        strokeWidth="1.5"
        stroke="currentColor"
        d="M3.75 7.5h16.5M3.75 12h16.5M3.75 16.5h16.5"
      />
    </svg>
  ),
  LightMode: () => (
    <svg width={21} height={20} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 22">
      <path
        fill='none'
        strokeLinecap="round"
        strokeMiterlimit="10"
        strokeWidth="1.5"
        stroke="currentColor"
        d="M12 4v-2M12 20v2M4 12H2M20 12h2M6.5 6.5L5 5M17.5 17.5l1.5 1.5M6.5 17.5L5 19M17.5 6.5l1.5 -1.5M12 7.5A4.5 4.5 0 1 1 11.99 7.5"
      />
    </svg>
  ),
  DarkMode: () => (
    <svg width={20} height={20} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 22">
      <path
        fill="none"
        strokeLinecap="round"
        strokeMiterlimit="10"
        strokeWidth="1.5"
        stroke="currentColor"
        d="M21 13.5A9 9 0 1 1 10.5 3A7.5 7.5 0 0 0 21 13.5z"
      />
    </svg>
  ),
  CopyBtn: () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <path
        d="M336 64h32a48 48 0 0 1 48 48v320a48 48 0 0 1-48 48H144a48 48 0 0 1-48-48V112a48 48 0 0 1 48-48h32"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="32px"
      />
      <rect
        width="160"
        height="64"
        x="176" y="32"
        rx="26.13" ry="26.13"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="32px"
      />
    </svg>
  ),
  Tick: () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <path
        d="M416 128 192 384l-96-96"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="32px"
      />
    </svg>
  ),
  ArrowUp: () => (
    <svg width={24} height={24} viewBox="0 0 24 24">
      <path
        d="M12 19V5"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 12l7-7 7 7"
        stroke="currentColor"
        strokeWidth={2}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default Icons;
