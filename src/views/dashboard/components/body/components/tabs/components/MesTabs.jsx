import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

function MesTabs() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="relative inline-flex items-center bg-white/10 rounded-full px-3 py-1 text-sm text-white font-medium gap-2"
      ref={dropdownRef}
    >
      <span>Mes :</span>

      <button className="flex items-center gap-1 hover:text-white/80 cursor-pointer">
        <span className="bg-white/40 rounded-full px-2 py-0.5 text-xs">0</span>
        Entrant
      </button>

      <div className="w-px h-4 bg-white/30 mx-1" />

      <button className="flex items-center gap-1 hover:text-white/80 cursor-pointer">
        <span className="bg-white/40 rounded-full px-2 py-0.5 text-xs">0</span>
        Prévu
      </button>

      <div className="w-px h-4 bg-white/30 mx-1" />

      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 hover:text-white/80 cursor-pointer"
      >
        <span className="bg-white/40 rounded-full px-2 py-0.5 text-xs">0</span>
        Plus
        <ChevronDown size={14} />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 top-full mt-2 w-72 bg-white shadow-md rounded z-50 py-2">
          <div className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-100">
            <span className="bg-gray-300 rounded-full px-2 py-0.5 text-xs">
              0
            </span>
            Activités entrantes des employés
          </div>
          <div className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-100">
            <span className="bg-gray-300 rounded-full px-2 py-0.5 text-xs">
              0
            </span>
            Activités prévues des employés
          </div>
        </div>
      )}
    </div>
  );
}

export default MesTabs;
