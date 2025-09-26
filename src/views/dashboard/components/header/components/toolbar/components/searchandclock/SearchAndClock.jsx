import Clock from "./components/Clock";
import Search from "./components/Search";

function SearchAndClock() {
  return (
    <div className="flex items-center gap-6">
      <Search />
      <Clock />
    </div>
  );
}

export default SearchAndClock;
