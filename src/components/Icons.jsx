const baseProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

function Svg({ size = 18, className = '', children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      {...baseProps}
    >
      {children}
    </svg>
  );
}

export const ArrowUpRight = (props) => (
  <Svg {...props}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Svg>
);

export const ArrowRight = (props) => (
  <Svg {...props}>
    <path d="M4 12h16m-6-6 6 6-6 6" />
  </Svg>
);

export const ArrowUp = (props) => (
  <Svg {...props}>
    <path d="M12 19V5m-6 6 6-6 6 6" />
  </Svg>
);

export const Download = (props) => (
  <Svg {...props}>
    <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16" />
  </Svg>
);

export const Mail = (props) => (
  <Svg {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Svg>
);

export const Phone = (props) => (
  <Svg {...props}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 1.9.6 2.8a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.8.6a2 2 0 0 1 1.9 2.2Z" />
  </Svg>
);

export const MapPin = (props) => (
  <Svg {...props}>
    <path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.7" />
  </Svg>
);

export const Github = (props) => (
  <Svg {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7.2A5.6 5.6 0 0 0 19.3 3 5.2 5.2 0 0 0 19.1 0s-1.2-.4-4.1 1.6a13.4 13.4 0 0 0-7 0C5.1-.4 3.9 0 3.9 0a5.2 5.2 0 0 0-.2 3A5.6 5.6 0 0 0 2.2 7.3c0 5.6 3.5 6.8 6.8 7.2a4.8 4.8 0 0 0-1 3.5v4" />
    <path d="M8 19c-3 .9-3-1.5-4.2-2M16 19c3 .9 3-1.5 4.2-2" />
  </Svg>
);

export const Linkedin = (props) => (
  <Svg {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </Svg>
);

export const Copy = (props) => (
  <Svg {...props}>
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </Svg>
);

export const Check = (props) => (
  <Svg {...props}>
    <path d="M20 6 9 17l-5-5" />
  </Svg>
);

export const Menu = (props) => (
  <Svg {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);

export const Close = (props) => (
  <Svg {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);

export const Shield = (props) => (
  <Svg {...props}>
    <path d="M12 3 20 7v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z" />
    <path d="m9 12 2 2 4-4" />
  </Svg>
);

export const Network = (props) => (
  <Svg {...props}>
    <circle cx="12" cy="5" r="2.2" />
    <circle cx="5" cy="19" r="2.2" />
    <circle cx="19" cy="19" r="2.2" />
    <path d="M12 7.2v4.3m0 0-5.5 5.6M12 11.5l5.5 5.6" />
    <circle cx="12" cy="14" r="1.5" />
  </Svg>
);

export const Wrench = (props) => (
  <Svg {...props}>
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.3-2.3 2.4-2.4Z" />
  </Svg>
);

export const Monitor = (props) => (
  <Svg {...props}>
    <rect x="2.5" y="4" width="19" height="13" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </Svg>
);

export const Code = (props) => (
  <Svg {...props}>
    <path d="m8 9-3 3 3 3M16 9l3 3-3 3M14 5l-4 14" />
  </Svg>
);

export const Layers = (props) => (
  <Svg {...props}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 13 9 5 9-5M3 17l9 5 9-5" />
  </Svg>
);

export const BookOpen = (props) => (
  <Svg {...props}>
    <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2V4Z" />
    <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7V4Z" />
  </Svg>
);

export const BadgeCheck = (props) => (
  <Svg {...props}>
    <path d="m12 2.8 2.6 2 3.2.5.5 3.2 2 2.5-2 2.5-.5 3.2-3.2.5-2.6 2-2.6-2-3.2-.5-.5-3.2-2-2.5 2-2.5.5-3.2 3.2-.5 2.6-2Z" />
    <path d="m9.3 11.7 1.8 1.8 3.6-3.7" />
  </Svg>
);

export const Trophy = (props) => (
  <Svg {...props}>
    <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
    <path d="M8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4" />
  </Svg>
);

export const Award = (props) => (
  <Svg {...props}>
    <circle cx="12" cy="9" r="5.5" />
    <path d="m8.6 13.5-1.4 7 4.8-2.8 4.8 2.8-1.4-7" />
  </Svg>
);

export const GraduationCap = (props) => (
  <Svg {...props}>
    <path d="m2 9 10-5 10 5-10 5L2 9Z" />
    <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v6" />
  </Svg>
);

export const Terminal = (props) => (
  <Svg {...props}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="m7 9 3 3-3 3M13 15h4" />
  </Svg>
);

export const Lock = (props) => (
  <Svg {...props}>
    <rect x="4.5" y="10" width="15" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </Svg>
);

export const Crosshair = (props) => (
  <Svg {...props}>
    <circle cx="12" cy="12" r="7.5" />
    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
  </Svg>
);

export const Fax = (props) => (
  <Svg {...props}>
    <path d="M7 3h10v5H7zM7 17h10v4H7zM3 8h18v9h-3M3 17h3" />
    <path d="M9 11h6M9 14h3" />
  </Svg>
);

export const Sun = (props) => (
  <Svg {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m10.8 10.8 1.4 1.4M19.1 4.9l-1.4 1.4m-10.8 10.8-1.4 1.4" />
  </Svg>
);

export const Moon = (props) => (
  <Svg {...props}>
    <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5A8.5 8.5 0 0 1 20.5 14.5Z" />
  </Svg>
);
