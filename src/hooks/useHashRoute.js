import { useEffect, useState } from 'react';

// router แบบง่ายด้วย hash (#/checkout) — ใช้บน Vercel ได้โดยไม่ต้องตั้ง rewrite
const read = () => window.location.hash.replace(/^#/, '') || '/';

export default function useHashRoute() {
  const [route, setRoute] = useState(read);

  useEffect(() => {
    const onChange = () => {
      setRoute(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export const navigate = (path) => { window.location.hash = path; };
