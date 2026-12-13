import { useState, useEffect } from "react";
import { isOpenNow } from "../../utils/openStatus";
import "../../assets/css/badge.css";

function OpenBadge() {
  const [open, setOpen] = useState(isOpenNow());

  useEffect(() => {
    const timer = setInterval(() => setOpen(isOpenNow()), 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className={`open-badge ${open ? "is-open" : "is-closed"}`}>
      {open ? "Open now" : "Closed now"}
    </span>
  );
}

export default OpenBadge;
