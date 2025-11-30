import api from './axios-instance'

export interface Pet {
    id: string
    name: string
    breed: string
    age: number
    species: string
    size: string
    status: string
    owner: string
    description: string
    gender: string
    photos: string
}

class PetService {
    async listPets(): Promise<Pet[]> {
        const response = await api.get('/pets')
        return response.data
    }

    async getPetById(id: string): Promise<Pet> {
    const response = await api.get(`/pets/${id}`);
    return response.data;
  }
}

export default new PetService();