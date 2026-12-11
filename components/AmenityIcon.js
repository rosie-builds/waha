const paths = {
  club: <><path d="M4 20V9l8-4 8 4v11" /><path d="M9 20v-6h6v6" /><path d="M2 20h20" /></>,
  pool: <><path d="M3 17c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 3-2" /><path d="M7 14V6a2 2 0 0 1 4 0v8" /><path d="M15 14V6a2 2 0 0 1 4 0v8" /></>,
  gym: <><path d="M4 9v6M20 9v6M7 7v10M17 7v10M7 12h10" /></>,
  kids: <><circle cx="12" cy="7" r="3" /><path d="M6 21v-3a6 6 0 0 1 12 0v3" /></>,
  track: <><path d="M3 18c4 0 4-12 8-12s4 12 8 12" /><circle cx="3" cy="18" r="1.4" /><circle cx="21" cy="18" r="1.4" /></>,
  retail: <><path d="M4 9h16l-1 11H5L4 9z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
  security: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></>,
  garden: <><path d="M12 21V9" /><path d="M12 12c-4 0-6-2-6-6 4 0 6 2 6 6z" /><path d="M12 15c4 0 6-2 6-6-4 0-6 2-6 6z" /></>,
};

export default function AmenityIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {paths[name] ?? paths.garden}
    </svg>
  );
}
