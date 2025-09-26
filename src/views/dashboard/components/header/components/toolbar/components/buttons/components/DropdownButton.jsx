import { useState } from "react";
import { ChevronDown } from "lucide-react";

function DropdownButton({
  label,
  icon: Icon,
  color = "bg-blue-400",
  dropdownItems = [],
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-white font-medium shadow-md transition ${color}`}
      >
        {Icon ? (
          <span className="w-6 h-6 flex items-center justify-center rounded-full bg-white/40">
            <Icon size={14} className="text-white" />
          </span>
        ) : null}
        {label}
        <ChevronDown size={14} />
      </button>

      {open && dropdownItems.length > 0 && (
        <div className="absolute right-0 mt-2 w-40 rounded-md bg-white shadow-lg z-10">
          <ul className="py-1">
            {dropdownItems.map((item, idx) => (
              <li
                key={idx}
                onClick={() => {
                  item.onClick?.();
                  setOpen(false);
                }}
                className="px-4 py-1 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default DropdownButton;
