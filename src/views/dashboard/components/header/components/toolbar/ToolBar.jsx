import Brand from "./components/brand/Brand";
import SearchAndClock from "./components/searchandclock/SearchAndClock";
import Buttons from "./components/buttons/Buttons";
function ToolBar() {
  return (
    <>
      <div className="flex justify-between items-center">
        <Brand />
        <SearchAndClock />
        <Buttons />
      </div>
    </>
  );
}

export default ToolBar;
