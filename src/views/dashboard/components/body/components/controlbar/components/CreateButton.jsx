import { useState } from "react";
import DealForm from "../../board/components/DealForm";

function CreateButton() {
  const [showForm, setShowForm] = useState(false);

  const handleCreateClick = () => {
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  const handleSaveForm = (data) => {
    console.log("Transaction sauvegardée :", data);

    // Récupérer les anciennes transactions depuis localStorage
    let storedDeals = JSON.parse(localStorage.getItem("deals")) || [];

    // Ajouter le nouveau deal à la liste
    storedDeals.push(data);

    // Sauvegarder les nouvelles données dans localStorage
    localStorage.setItem("deals", JSON.stringify(storedDeals));

    // Mettez à jour l'état `deals` dans Board.js
    setShowForm(false); // Fermer le formulaire après l'ajout
  };

  return (
    <>
      <button
        onClick={handleCreateClick}
        className="bg-lime-400 text-slate-800 px-4 font-semibold text-sm rounded h-9"
      >
        CRÉER
      </button>

      {showForm && (
        <DealForm onClose={handleCloseForm} onSave={handleSaveForm} />
      )}
    </>
  );
}

export default CreateButton;
