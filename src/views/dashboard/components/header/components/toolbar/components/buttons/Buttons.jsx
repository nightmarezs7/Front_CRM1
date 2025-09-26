import { useEffect, useRef, useState } from "react";
import ProfileDropdownButton from "./components/ProfileDropdownButton";
import { RocketIcon, UserPlusIcon, PhoneIcon, StarIcon } from "lucide-react";

function Buttons() {
  const [showInviteDropdown, setShowInviteDropdown] = useState(false);
  const [showBuyDropdown, setShowBuyDropdown] = useState(false);

  const inviteRef = useRef(null);
  const buyRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (inviteRef.current && !inviteRef.current.contains(event.target)) {
        setShowInviteDropdown(false);
      }
      if (buyRef.current && !buyRef.current.contains(event.target)) {
        setShowBuyDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex items-center gap-4 relative">
      {/* Profile Button */}
      <ProfileDropdownButton username="Zakaria Sahoui" />

      {/* Acheter Button & Custom Dropdown */}
      <div className="relative" ref={buyRef}>
        <button
          onClick={() => setShowBuyDropdown((prev) => !prev)}
          className="flex items-center gap-2 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
        >
          <RocketIcon className="w-4 h-4" />
          Acheter
        </button>

        {showBuyDropdown && (
          <div className="absolute right-0 mt-2 w-[320px] rounded-lg bg-white shadow-lg border z-10 p-4 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-lime-500 text-white rounded-full w-6 h-6 flex items-center justify-center">
                  <RocketIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Free</div>
                  <div className="text-xs text-gray-500">
                    Pourquoi mettre à niveau ?
                  </div>
                </div>
              </div>
              <button className="bg-lime-400 text-white text-xs font-semibold px-2 py-1 rounded hover:bg-lime-500">
                Acheter
              </button>
            </div>

            <div className="border rounded-md p-3 space-y-1">
              <div className="text-sm font-medium">
                Essai gratuit de 15 jours
              </div>
              <div className="text-xs text-gray-500">
                Essayez toutes les fonctionnalités
              </div>
              <button className="text-xs text-blue-600 font-medium mt-1">
                Activer
              </button>
            </div>

            <button className="w-full text-left border rounded-md px-3 py-2 hover:bg-gray-50">
              Contrôle de compatibilité de l'abonnement →
            </button>

            <button className="w-full text-left border rounded-md px-3 py-2 hover:bg-gray-50">
              Commandes et factures →
            </button>

            <div className="flex justify-between gap-2">
              <button className="flex-1 flex items-center justify-center gap-1 border rounded-md px-2 py-2 text-xs hover:bg-gray-50">
                <PhoneIcon className="w-4 h-4" />
                Téléphonie
              </button>
              <button className="flex-1 flex items-center justify-center gap-1 border rounded-md px-2 py-2 text-xs hover:bg-gray-50">
                <StarIcon className="w-4 h-4" />
                Nouveautés
              </button>
            </div>

            <div className="flex justify-around text-xs text-gray-400 border-t pt-2">
              <button>Aide partenaire</button>
              <button>Assistance</button>
            </div>
          </div>
        )}
      </div>

      {/* Inviter Button & Custom Dropdown */}
      <div className="relative" ref={inviteRef}>
        <button
          onClick={() => setShowInviteDropdown((prev) => !prev)}
          className="flex items-center gap-2 bg-cyan-500 text-white px-4 py-2 rounded hover:bg-cyan-600"
        >
          <UserPlusIcon className="w-4 h-4" />
          Inviter
        </button>

        {showInviteDropdown && (
          <div className="absolute right-0 mt-2 w-[320px] rounded-lg bg-white shadow-lg border z-10 p-4 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <div className="font-semibold text-sm">
                Inviter des utilisateurs
              </div>
              <button className="text-cyan-500 text-xs font-medium">
                + Inviter
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="border rounded-md p-3 text-center">
                <div className="text-xs text-gray-500">Structure</div>
                <div className="text-sm font-medium text-red-500">Modifier</div>
              </div>
              <div className="border rounded-md p-3 text-center">
                <div className="text-xs text-gray-500">Utilisateurs</div>
                <div className="text-sm font-medium">Employés : 1</div>
              </div>
            </div>

            <div className="border rounded-md p-3">
              <div className="text-xs text-gray-500 mb-1">
                Inviter à rejoindre des collabs
              </div>
              <button className="text-xs text-cyan-600 font-medium border border-cyan-500 px-2 py-1 rounded hover:bg-cyan-100">
                Créer une collab
              </button>
            </div>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1">
                <div className="bg-cyan-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">
                  1
                </div>
                <span>Utilisateur</span>
              </div>
              <div className="text-gray-400 text-sm">👤</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Buttons;
