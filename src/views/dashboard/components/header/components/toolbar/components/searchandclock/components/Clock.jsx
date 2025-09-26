import { useEffect, useState } from "react";
import { FaFlag } from "react-icons/fa";

function Clock() {
  const [time, setTime] = useState(() => {
    const now = new Date();
    return now.toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-5 text-white text-4xl font-normal">
      <span>{time}</span>
      <div className="flex items-center gap-3 text-xs cursor-pointer">
        <FaFlag className="text-white" />
        <span className="text-xs">0</span>
      </div>
    </div>
  );
}

export default Clock;
