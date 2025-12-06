import {create} from "zustand";

interface Reciepe {
    id: number;
    name: string;
    ingredients: string[];
    instructions: string;
}

interface ReciepeStore {
    reciepes: Reciepe[];
    addReciepe: (reciepe: Reciepe) => void;
    removeReciepe: (id: number) => void;
}

export const useStore = create<ReciepeStore>((set) => ({
    reciepes: [],
    addReciepe: (reciepe) => set((state) => ({reciepes: [...state.reciepes, reciepe]})),
    removeReciepe: (id) => set((state) => ({reciepes: state.reciepes.filter((reciepe) => reciepe.id !== id)})),
}));