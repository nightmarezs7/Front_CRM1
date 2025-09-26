import Label from "./components/Label";
import CreateButton from "./components/CreateButton";
import GeneralDropdown from "./components/GeneralDropdown";
import SearchField from "./components/SearchField";
import SettingsButton from "./components/SettingsButton";

function ControlBar() {
  return (
    <div className="flex items-center justify-between bg-transparent px-4 py-2 gap-3">
      {/* Left Section */}
      <div className="flex items-center gap-6">
        <Label />
        <CreateButton />
        <GeneralDropdown />
        <SearchField />
      </div>
      {/* Right - Settings */}
      <div>
        <SettingsButton />
      </div>
    </div>
  );
}

export default ControlBar;
