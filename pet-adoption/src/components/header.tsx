import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { GiExitDoor } from "react-icons/gi";
import { GrUser } from "react-icons/gr";
import { TbDoorExit } from "react-icons/tb";
import { MdOutlineDashboard } from "react-icons/md";
import { useEffect, useRef, useState } from "react";

const Header = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
       function handleClickOutside(event) {
          if (menuRef.current && !menuRef.current.contains(event.target)) {
              setOpen(false)
          }
       }
       document.addEventListener('mousedown', handleClickOutside)
       return () => document.removeEventListener('mousedown', handleClickOutside)
      }, [])


  return (
    <header className="fixed top-0 left-0 md:px-4 lg:px-0 h-24 py-6 hidden md:block shrink-0 w-full border-b border-b-violet-900/10">
      <div className="mx-auto max-w-7xl flex justify-between items-center">
        <div>
          <Link to="/" className="">
            <img src="/assets/paw-friends-logo.png" alt="" className="h-10" />
          </Link>
        </div>
        <div>
          <nav>
            <ul className="flex lg:gap-16 md:gap-8 font-medium lg:text-lg ">
              <li className="text-[#514890]  hover:text-amber-400 transition duration-150">
               <Link to="/pets/pet-list">Adote</Link>
              </li>
              <li className="text-[#514890] hover:text-amber-400 ransition duration-150">
                <Link to="/doador">Doador</Link>
              </li>
              <li className="text-[#514890] hover:text-amber-400 ransition duration-150">
                <Link to="/guia-adocao">Guia de Adoção</Link>
              </li>
              <li className="text-[#514890] hover:text-amber-400 ransition duration-150">
                <Link to="/sobre">Sobre Nós</Link>
              </li>
            </ul>
          </nav>
        </div>

        {user ? (
          <div className="relative inline-block">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 border border-[#514890]/50 py-2 px-4 rounded-xl cursor-pointer hover:bg-violet-100 hover:border-transparent transition duration-150 "
            >
              <GrUser size={24} className="text-[#514890]" />
              <span className="text-[#514890] font-medium">
                {user.name.split(" ")[0]}
              </span>
            </button>
            {open && (
              <div className="absolute right-0 mt-4 w-48 origin-top-right rounded-xl ring-1 ring-[#514890]/50 bg-white overflow-hidden">
                <div className="py-2">
                  <Link
                    to="/user"
                    className="flex gap-2 px-4 py-2 font-light text-[#514890] hover:bg-violet-100"
                  >
                    <MdOutlineDashboard size={22}/>
                    Dashboard
                  </Link>
                  <Link
                    to="/user/profile"
                    className="flex gap-2 px-4 py-2 font-light text-[#514890] hover:bg-violet-100"
                  >
                    <GrUser size={22} />
                    Perfil
                  </Link>
                  <button
                    onClick={logout}
                    className="flex gap-2 px-4 py-2 w-full text-left font-light text-[#514890] hover:bg-violet-100 cursor-pointer"
                  >
                    <TbDoorExit size={24} />
                    Sair
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center md:gap-2 lg:gap-6">
            <Link
              to="/login"
              className="text-[#514890] border border-[#514890] rounded-xl py-2 px-6 hover:bg-violet-100 hover:border-transparent hover:text-white transition duration-150"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-[#514890] py-2 px-6 rounded-xl text-white hover:bg-amber-400  transition duration-150 border border-transparent"
            >
              Cadastro
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
