import { useEffect, useState } from "react";

export function currentMonthName(date = new Date()) {
  const name = new Intl.DateTimeFormat("pt-BR", { month: "long", timeZone: "America/Sao_Paulo" }).format(date);
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/** Refresh on minute boundaries and on return to a backgrounded tab. */
export default function useCurrentMonth() {
  const [month, setMonth] = useState(currentMonthName);
  useEffect(() => {
    let timer: number;
    const update = () => {
      setMonth(currentMonthName());
      window.clearTimeout(timer);
      timer = window.setTimeout(update, 60_000 - (Date.now() % 60_000) + 20);
    };
    const onVisible = () => { if (!document.hidden) update(); };
    update();
    window.addEventListener("focus", update);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", update);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  return month;
}
