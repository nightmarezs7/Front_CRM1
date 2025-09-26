import { useState } from "react";
import { Star } from "lucide-react";

function Label() {
  const [favorited, setFavorited] = useState(false);

  return (
    <div className="flex items-center gap-2 text-white text-xl font-light">
      <span>Transactions</span>
      <button onClick={() => setFavorited(!favorited)}>
        {favorited ? (
          <Star
            className="text-gray-100 fill-gray-100 cursor-pointer"
            size={18}
          />
        ) : (
          <Star className="text-white cursor-pointer" size={18} />
        )}
      </button>
    </div>
  );
}

export default Label;
