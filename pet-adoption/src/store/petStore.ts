import { create } from "zustand";
import  PetService, { type Pet } from "../services/pet.service";

interface PetState {
  pets: Pet[];
  selectedPet: Pet | null;
  loading: boolean;

  fetchPets: () => Promise<void>;
  fetchPetById: (id: string) => Promise<void>;
}

export const usePetStore = create<PetState>((set) => ({
    pets: [],
    selectedPet: null,
    loading: false,

    fetchPets: async () => {
        set({ loading: true })
        const pets = await PetService.listPets()
        set({ pets, loading: false})
    },

    fetchPetById: async (id) => {
        set({ loading: true })
        const pet = await PetService.getPetById(id)
        set({ selectedPet: pet, loading: false})
    }

}))
