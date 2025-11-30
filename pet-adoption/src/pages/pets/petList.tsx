import { useEffect } from "react";
import { usePetStore } from "../../store/petStore";
import { Link } from "react-router-dom";

const ListaAnimaisPage = () => {
  const { pets, fetchPets, loading } = usePetStore();

  console.log("PETS NO STORE:", pets);

  useEffect(() => {
    fetchPets();
  }, []);

  if (loading) return <p>Carregando...</p>;

  return (
    <div className="max-w-7xl mx-auto w-full h-full">
      <div>
        {pets.map((pet) => (
          <div
            key={pet.id}
            className=" px-4 pb-4 max-w-80 border border-neutral-200 rounded-lg flex flex-col items-start justify-between"
          >
            <img src={pet.photos} alt="" />
            <p className="text-[#514890] font-bold text-lg pt-2">{pet.name}</p>

            <div className="grid grid-cols-2 gap-4 w-full pt-4">
              <div className="flex items-center">
              <span className="font-medium text-sm text-neutral-700 mr-2">Gênero:{" "}</span>
              <p className="text-[#514890] text-sm font-medium capitalize"> {pet.gender}</p>
              </div>
              <div className="flex items-center">
              <span className="font-medium text-sm text-neutral-700 mr-2">Raça:{" "}</span>
              <p className="text-[#514890] font-medium text-sm capitalize"> {pet.breed}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full pt-4">
              <div className="flex items-center">
              <span className="font-medium text-sm text-neutral-700 mr-2">Idade:{" "}</span>
              <p className="text-[#514890] font-medium text-sm capitalize"> {pet.age} anos</p>
              </div>
              <div className="flex items-center">
              <span className="font-medium text-sm text-neutral-700 mr-2">Porte:{" "}</span>
              <p className="text-[#514890] font-medium text-sm capitalize"> {pet.size}</p>
              </div>
            </div>

            <div className="w-full mt-4">
              <p className="text-neutral-700 text-sm">{pet.description}</p>
            </div>

          <div className="flex items-center justify-center w-full mt-4">

            <Link to="/" className="text-[#514890] text-sm border border-[#514890]/50 w-full py-2 rounded-lg text-center hover:bg-violet-200 hover:border-transparent transition">Detalhes</Link>
          </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListaAnimaisPage;
