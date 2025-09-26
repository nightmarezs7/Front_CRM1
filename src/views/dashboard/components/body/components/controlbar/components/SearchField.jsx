import { Search } from "lucide-react";

function SearchField() {
  return (
    <div className="flex items-center bg-white rounded-md h-9 pl-4 pr-3 shadow-sm w-[800px]">
      <input
        type="text"
        placeholder="Filtre et recherche"
        className="flex-1 bg-transparent text-sm placeholder-gray-400 text-gray-800 outline-none"
      />
      <Search size={16} className="text-gray-400" />
    </div>
  );
}

export default SearchField;
