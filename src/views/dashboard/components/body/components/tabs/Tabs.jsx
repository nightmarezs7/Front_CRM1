import { useState } from "react";
import ViewTabs from "./components/ViewTabs";
import MesTabs from "./components/MesTabs";
import AutomationButton from "./components/AutomationButton";
import ExtensionDropdown from "./components/ExtensionDropdown";
import Board from "../board/Board";
import ListView from "../listview/ListView";

function Tabs() {
  const [activeTab, setActiveTab] = useState("Kanban");

  return (
    <div className="flex flex-col gap-4">
      {/* Top tab controls */}
      <div className="flex justify-between gap-6 border-t-1 border-white px-4 pt-4">
        <div className="flex gap-6">
          <ViewTabs activeTab={activeTab} setActiveTab={setActiveTab} />
          <MesTabs />
        </div>
        <div className="flex items-center gap-6">
          <AutomationButton />
          <ExtensionDropdown />
        </div>
      </div>

      {/* Content area below the tabs */}
      <div className="px-4 pb-4">
        {activeTab === "Kanban" ? <Board /> : <ListView />}
      </div>
    </div>
  );
}

export default Tabs;
