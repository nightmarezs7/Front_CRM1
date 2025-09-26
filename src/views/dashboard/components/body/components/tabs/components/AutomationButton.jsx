import { Bot } from "lucide-react";

function AutomationButton() {
  return (
    <button className="flex items-center gap-2 px-4 py-1.5 text-sm font-semibold text-white border border-white rounded-full bg-white/10 hover:bg-white/20 transition cursor-pointer">
      <Bot size={16} />
      Règles d’automatisation
    </button>
  );
}

export default AutomationButton;
