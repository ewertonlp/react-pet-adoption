import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";


export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  useEffect(() => {
    if (!user) {
      navigate("/login")
      return
    }
     if(!user.profileCompleted) {
      navigate('user/complete-registration')
      return
     }
       
  }, [user, navigate]);

  return <>{children}</>;
}
