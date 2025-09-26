import { Settings } from "lucide-react";

function SettingsButton() {
  return (
    <button className="w-8 h-8 bg-white/20 border border-white border-opacity-30 rounded flex items-center justify-center text-white cursor-pointer">
      <Settings size={18} />
    </button>
  );
}

export default SettingsButton;
