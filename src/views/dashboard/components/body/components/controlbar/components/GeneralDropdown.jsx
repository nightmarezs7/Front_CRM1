import { useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react"; // Replaced icon

function GeneralDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 bg-slate-800 text-white px-4 h-9 rounded border border-white border-opacity-30 text-sm font-semibold cursor-pointer"
      >
        <SlidersHorizontal size={16} />
        GÉNÉRAL
        <ChevronDown size={16} />
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-1 bg-white shadow-md rounded w-40 z-50">
          <ul className="py-1 text-sm text-gray-700">
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              GÉNÉRAL
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Tunnels et pipelines des ventes
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default GeneralDropdown;
