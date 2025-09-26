import Body from "./components/body/Body";
import Header from "./components/header/Header";
import { useRef } from "react";
function Dashboard() {
  const kanbanRef = useRef(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-500 bg-blue-900">
      <Header />
      <Body kanbanRef={kanbanRef} />
    </div>
  );
}

export default Dashboard;
