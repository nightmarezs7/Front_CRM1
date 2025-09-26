import { FaSearch } from "react-icons/fa";

function Search() {
  return (
    <form className="flex items-center rounded-full px-4 py-2 bg-[#1F3B5B] w-md">
      <input
        type="text"
        placeholder="chercher un employé, un document ou autre..."
        className="flex-grow bg-transparent text-white placeholder-gray-300 focus:outline-none"
      />
      <button type="submit">
        <FaSearch className="text-white opacity-70" />
      </button>
    </form>
  );
}

export default Search;
