import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

function ExtensionDropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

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
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-1.5 text-sm font-semibold text-white border border-white rounded-full bg-white/10 hover:bg-white/20 transition cursor-pointer"
      >
        Extensions
        <ChevronDown size={16} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white shadow-lg rounded-md z-50 text-sm text-gray-800 overflow-hidden">
          <div className="uppercase text-xs text-gray-400 font-semibold px-4 py-2 border-b">
            Bases de connaissances
          </div>
          <ul>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Sélectionner la base de connaissances
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Créer une base de connaissances
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Scripts intelligents
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Bitrix24.Market
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default ExtensionDropdown;
