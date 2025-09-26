import ControlBar from "./components/controlbar/ControlBar";
import Tabs from "./components/tabs/Tabs";
import Board from "./components/board/Board";
function Body({ kanbanRef }) {
  return (
    <div className="flex flex-col gap-4 px-5 pt-3">
      <section ref={kanbanRef} id="kanban"></section>
      <ControlBar />
      <Tabs />
    </div>
  );
}

export default Body;
