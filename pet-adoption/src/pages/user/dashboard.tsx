import { useAuthStore } from "../../store/authStore";
import AuthService, { type UserData } from "../../services/auth.service";
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import {
  MdOutlineDashboard,
  MdOutlineHome,
  MdOutlineMail,
  MdOutlineMode,
  MdOutlinePhoneAndroid,
  MdOutlinePlace,
} from "react-icons/md";

import { ImExit } from "react-icons/im";

const Dashboard = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [showModal, setShowModal] = useState(false);
  const logout = useAuthStore((state) => state.logout);
  const activeLink =
    "flex gap-2 px-4 py-4 font-medium bg-[#514890]/75 text-white font-bold";

  const activeLinkClasses = "text-white";
  const inactiveLinkClasses = "text-neutral-600 hover:text-[#514890]/75";
  const baseLinkClasses =
    "relative flex items-center py-3 pl-4 pr-10 rounded-full cursor-pointer transition-all duration-200 ease-in-out";
  const iconBaseClasses =
    "w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200 ease-in-out";
  const activeBg = "bg-[#514890]/75";

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await AuthService.getMe();
        console.log(data.address?.street);

        if (!data) {
          return navigate("/login");
        }
        setUserData(data);

        if (data.profileCompleted) {
          navigate("/user");
          return;
        }
      } catch (err) {
        console.error("FALHA NA BUSCA DE USUÁRIO:", err);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [navigate]);

  const handleConfirmLogout = () => {
    logout();
    setShowModal(false);
  };

  const handleLogoutClick = () => {
    setShowModal(true);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mx-auto max-w-7xl w-full h-full">
      <div className="col-span-1 border border-neutral-300 rounded-xl overflow-hidden">
        <div className="  origin-top-right  bg-white overflow-hidden">
          <ul className="space-y-2">
            <li>
              <NavLink
                to="/user"
                className={({ isActive }) =>
                  `${baseLinkClasses} ${
                    isActive ? activeLinkClasses : inactiveLinkClasses
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {/* Background do link ativo que "se estende" */}
                    {isActive && (
                      <div className="absolute inset-0 right-0 mr-6 bg-[#514890]/75 rounded-tr-full rounded-br-full transform translate-x-0 group-hover:translate-x-1 transition-transform duration-200"></div>
                    )}
                    <span className="relative grow z-10 font-normal text-lg">
                      Dashboard
                    </span>
                    <span
                      className={`relative z-10 ${iconBaseClasses} ${
                        isActive
                          ? "bg-[#514890]/50 text-white ring-2 ring-white/50"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      <MdOutlineDashboard className="w-4 h-4" />
                    </span>
                  </>
                )}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/user/profile"
                className={({ isActive }) =>
                  `${baseLinkClasses} ${
                    isActive ? activeLinkClasses : inactiveLinkClasses
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {/* Background do link ativo que "se estende" */}
                    {isActive && (
                      <div className="absolute inset-0 right-0 mr-6 bg-[#514890]/75 rounded-tr-full rounded-br-full transform translate-x-0 group-hover:translate-x-1 transition-transform duration-200"></div>
                    )}
                    <span className="relative grow z-10 font-normal text-lg">
                      Meu Perfil
                    </span>
                    <span
                      className={`relative z-10 ${iconBaseClasses} ${
                        isActive
                          ? "bg-[#514890]/50 text-white ring-2 ring-white/50"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      <FaUser className="w-4 h-4" />
                    </span>
                  </>
                )}
              </NavLink>
            </li>
            <li>
              <button
                onClick={handleLogoutClick}
                className={`relative flex items-center justify-between pl-4 pr-10 py-4 w-full text-left font-bold text-white cursor-pointer overflow-hidden ease-in-out group-hover:translate-x-1 transition-transform duration-200`}
              >
                <div
                  className={`absolute -inset-y-0.5 inset-x-0 rounded-tr-full rounded-br-full mr-6 transform translate-x-0.5 transition-transform duration-200 active:bg-[#514890]/75`}
                ></div>

                <span className="relative z-10 text-neutral-700 text-lg font-normal ">
                  Sair
                </span>

                <span className="relative z-10 w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 ">
                  <ImExit className="w-4 h-4" />{" "}
                </span>
              </button>
            </li>
          </ul>
          {/* <div className="py-2">
           
           
            <button
              onClick={handleLogoutClick}
              className={`${activeLink} flex gap-2 px-4 py-4 w-full text-left cursor-pointer transition-all duration-200 ease-in-out`}
            >
              <TbDoorExit size={24} />
              Sair
            </button>
          </div> */}
        </div>
      </div>
      <div className="col-span-3 px-6 py-6 border border-neutral-300 rounded-xl flex items-start gap-8">
        <div className="rounded-full ring-6 ring-violet-200 p-1 w-20 h-20 overflow-hidden">
          <img src="/vite.svg" alt="" className="cover max-w-20 w-full" />
        </div>
        <div className="w-full">
          <div className="flex items-center justify-between">
            <p className="text-neutral-700 text-2xl font-normal">
              {user?.name}
            </p>
            <Link to="user/profile" className="flex items-center gap-2 text-[#514890]  px-4 py-2 border border-[#514890]/50 rounded-xl hover:bg-violet-100 hover:border-transparent cursor-pointer transition">
              <MdOutlineMode size={22} />
              Editar Perfil
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4 md:mb-2">
            <div className="flex items-center gap-4 mt-4">
              <MdOutlinePlace size={26} className="text-neutral-800" />
              <p className="text-neutral-800 text-lg">
                {userData?.address?.city}
              </p>
            </div>
            <div className="flex items-center gap-4 mt-4">
              <MdOutlineHome size={26} className="text-neutral-800" />
              <p className="text-neutral-800 text-lg">
                {userData?.address?.street}, {userData?.address?.number}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-4 mt-4">
              <MdOutlineMail size={26} className="text-neutral-800" />
              <p className="text-neutral-800 text-lg">{userData?.email}</p>
            </div>
            <div className="flex items-center gap-4 mt-4">
              <MdOutlinePhoneAndroid size={26} className="text-neutral-800" />
              <p className="text-neutral-800 text-lg">{userData?.phone}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Logout */}
      {showModal && (
        <div className="fixed inset-0 bg-black opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full text-center">
            <h3 className="text-xl font-bold mb-4 text-violet-900">
              Confirmar Saída
            </h3>
            <p className="mb-6 text-neutral-900">
              Tem certeza que deseja sair?
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-200 text-neutral-800 rounded-lg hover:bg-gray-300 transition cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmLogout}
                className="px-4 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition cursor-pointer"
              >
                Sim, Sair
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
