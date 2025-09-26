import ToolBar from "./components/toolbar/ToolBar";
import Navigation from "./components/navigation/Navigation";
function Header() {
  return (
    <>
      <div className="px-5 py-3 flex flex-col gap-6">
        <ToolBar />
        <Navigation />
      </div>
    </>
  );
}

export default Header;
