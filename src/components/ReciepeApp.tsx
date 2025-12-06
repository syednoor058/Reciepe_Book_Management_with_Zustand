import { useState } from "react";
import { useStore } from "../store/useStore";

interface Reciepe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string;
}

const ReciepeApp = () => {
  const { reciepes, addReciepe, removeReciepe } = useStore();
  const [name, setName] = useState<string>("");
  const [ingredients, setIngredients] = useState<string>("");
  const [instructions, setInstructions] = useState<string>("");
  const [editReciepe, setEditReciepe] = useState<Reciepe | null>(null);

  const handleSave = () => {
    if (!name || !ingredients || !instructions) return;
    const newReciepe: Reciepe = {
      id: Date.now(),
      name,
      ingredients: ingredients.split(",").map((ing) => ing.trim()),
      instructions,
    };
    addReciepe(newReciepe);
    setName("");
    setIngredients("");
    setInstructions("");
  };
  const handleCancel = () => {
    setName("");
    setIngredients("");
    setInstructions("");
    setEditReciepe(null);
  };
  const handleUpdateReciepe = () => {
    if (!name || !ingredients || !instructions || !editReciepe) return;
    // Update logic to be implemented
    if (editReciepe) {
      removeReciepe(editReciepe.id);
      const newReciepe: Reciepe = {
        id: Date.now(),
        name,
        ingredients: ingredients.split(",").map((ing) => ing.trim()),
        instructions,
      };
      addReciepe(newReciepe);
      setName("");
      setIngredients("");
      setInstructions("");
      setEditReciepe(null);
    }
  };
  const handleEnableEdit = (reciepe: Reciepe) => {
    setEditReciepe(reciepe);
    setName(reciepe.name);
    setIngredients(reciepe.ingredients.join(", "));
    setInstructions(reciepe.instructions);
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-2xl">
        <h1 className="text-3xl text-center font-bold mb-6 text-green-800">
          Reciepe Book
        </h1>
        <div className="space-y-3 mb-6">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter reciepe name"
            className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="text"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="Enter ingredients (comma separated)"
            className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <textarea
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="Write down instructions"
            className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <div className="w-full grid grid-cols-2 gap-4 mb-6">
            {editReciepe ? (
              <>
                <button
                  className="bg-green-500 px-4 py-2 rounded-lg text-white hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
                  onClick={handleUpdateReciepe}
                >
                  Update
                </button>
                <button
                  className="bg-gray-400 px-4 py-2 rounded-lg text-white hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  className="bg-green-500 px-4 py-2 rounded-lg text-white hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
                  onClick={handleSave}
                >
                  Save
                </button>
                <button
                  className="bg-gray-400 px-4 py-2 rounded-lg text-white hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </>
            )}
          </div>
          <ul className="space-y-4">
            {reciepes.map((reciepe) => (
              <li
                key={reciepe.id}
                className="p-4 rounded-lg shadow small bg-green-50"
              >
                <h2 className="text-xl font-semibold text-green-800 mb-2">
                  {reciepe.name}
                </h2>
                <p className="text-gray-700 mb-2">
                  <strong>Ingredients:</strong> {reciepe.ingredients.join(", ")}
                </p>
                <p className="text-gray-700 mb-4">
                  <strong>Instructions:</strong> {reciepe.instructions}
                </p>
                <div className="flex justify-between gap-4">
                  <button
                    className="bg-green-500 px-4 py-2 rounded-lg text-white hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
                    onClick={() => handleEnableEdit(reciepe)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-gray-400 px-4 py-2 rounded-lg text-white hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400"
                    onClick={() => removeReciepe(reciepe.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ReciepeApp;
