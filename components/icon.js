export function Icon({ name = 'arrow', size = 20, className = '' }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', className, 'aria-hidden': true };
  const paths = {
    arrow: <><path d="M4.5 12h14"/><path d="m13 5.5 6.5 6.5-6.5 6.5"/></>,
    external: <><path d="M14 4h6v6"/><path d="m20 4-9 9"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    chevron: <path d="m6 9 6 6 6-6"/>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></>,
    flame: <><path d="M12 22c4.2 0 7-2.9 7-6.7 0-3.5-2.3-5.8-4.3-8.1-.3 2.1-1.4 3.3-2.8 4.1.2-3.4-1.2-6-3.3-8.3.2 3.7-3.3 6.5-3.3 11.4C5.3 18.6 8 22 12 22Z"/><path d="M12 18.7c1.5 0 2.5-1 2.5-2.4 0-1.2-.7-2-1.7-3-.2 1-.7 1.5-1.3 1.8-.1-1.1-.5-1.8-1.1-2.5-.1 1.4-1 2.2-1 3.7 0 1.5 1.1 2.4 2.6 2.4Z"/></>,
    factory: <><path d="M3 21V9l6 3V8l6 4V5h6v16H3Z"/><path d="M7 17h2m3 0h2m3 0h2"/><path d="M17 8h2"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    gauge: <><path d="M4.5 18a8 8 0 1 1 15 0"/><path d="m12 13 4-4"/><path d="M12 17h.01"/></>,
    shield: <><path d="M12 3 20 6v5.5c0 4.8-3.3 8-8 9.5-4.7-1.5-8-4.7-8-9.5V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-4.8"/></>,
    pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/></>,
    phone: <><path d="M7 3h3l1.5 4-2 1.5a14 14 0 0 0 6 6l1.5-2 4 1.5v3c0 1-1 2-2 2C10 19 5 14 5 5c0-1 1-2 2-2Z"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    file: <><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5M9 13h6m-6 4h6"/></>,
    gear: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 2.9-.2-.1a1.7 1.7 0 0 0-1.8 0l-.2.1-1.7-.9-.1-.2a1.7 1.7 0 0 0-1.4-1h-.2l-1.7.9-1.7-2.9.1-.2a1.7 1.7 0 0 0 0-1.8l-.1-.2.9-1.7.2-.1a1.7 1.7 0 0 0 1-1.4v-.2l-.9-1.7 2.9-1.7.2.1a1.7 1.7 0 0 0 1.8 0l.2-.1 1.7.9.1.2a1.7 1.7 0 0 0 1.4 1h.2l1.7-.9 1.7 2.9-.1.2a1.7 1.7 0 0 0 0 1.8l.1.2-.9 1.7-.2.1a1.7 1.7 0 0 0-1 1.4Z"/></>,
  };
  return <svg {...common}>{paths[name] || paths.arrow}</svg>;
}
