import { useEffect, useRef, useState } from "react"
import { useAuthStore } from "../store/authStore";
import { Link } from "react-router-dom";


const UserDropDownMenu = () => {
    const [open, setOpen] = useState(false)
    const menuRef = useRef(null)
    const user = useAuthStore(state=> state.user);
      const logout = useAuthStore(state=> state.logout);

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
    <>
    {user ? (
        
        <div ref={menuRef}>
            <button onClick={() => setOpen(!open)} className="flex- items-center gap-2 rounded-full text-[#514890] border-[#514890]">
                <span>{user.name.split(" ")[0]}</span>
            </button>
          
        </div>
    ) : (
         <div className="flex items-center md:gap-2 lg:gap-6">
            <Link
              to="/login"
              className="text-[#514890] border border-[#514890] rounded-full py-2 px-6 hover:bg-amber-400 hover:border-transparent hover:text-white transition duration-150"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-[#514890] py-2 px-6 rounded-full text-white hover:bg-amber-400  transition duration-150 border border-transparent"
            >
              Cadastro
            </Link>
          </div>
    )
}
    
    
    
    </>
  )
}

export default UserDropDownMenu
