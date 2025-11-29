import { useState } from "react";
import { useForm } from "react-hook-form";
import { loginSchema, type LoginData } from "../../schemas/loginSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import AuthDivider from "../../components/authDivider";
import AuthService from "../../services/auth.service";
import { toast } from "react-toastify";
import { useAuthStore } from "../../store/authStore";

const LoginPage = () => {
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginData>({ resolver: zodResolver(loginSchema) });
  const navigate = useNavigate();

  const onSubmit = async (data: LoginData) => {
    setError("");
    try {
      const response = await AuthService.login(data.email, data.password);
      const { user, accessToken, refreshToken } = response;
      useAuthStore.getState().login({
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user?.role,
        },
        accessToken,
        refreshToken,
      });
      toast.success("Entrando...");
      if (!user.profileCompleted) {
        navigate("/user/complete-registration");
      } else {
        navigate("/user");
      }
    } catch (error: any) {
      setError(error.response?.data?.message || "Erro ao fazer login");
      toast.success("Ops, algo errado. Tente novamente");
    }
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center">
      <div className=" bg-white max-w-7xl w-3xl rounded-lg grid grid-cols-1 md:grid-cols-2 items-center justify-center overflow-hidden shadow-lg">
        <div className="px-6 py-8 bg-neutral-50 ">
          <h1 className="text-2xl font-semibold mb-8 text-[#514890] text-center">
            Acesse Pet Friends
          </h1>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <div>
              <input
                type="email"
                placeholder="e-mail"
                {...register("email")}
                className="bg-white border border-neutral-200 w-full p-2 text-neutral-500 rounded-full placeholder:text-neutral-300 placeholder:pl-2"
              />
              {errors.email && (
                <p className="ml-2 p-1  text-red-500 text-xs">
                  {errors.email.message}
                </p>
              )}
            </div>
            <div>
              <input
                type="password"
                placeholder="Senha"
                {...register("password")}
                className="bg-white border border-neutral-200 w-full p-2 text-neutral-500 rounded-full placeholder:text-neutral-300 placeholder:pl-2"
              />
              {errors.password && (
                <p className="ml-2 p-1 rounded-full text-red-500 text-xs">
                  {errors.password.message}
                </p>
              )}
            </div>
            <div className="text-end">
              <Link to="/" className="text-[#514890] text-xs pr-2">
                Esqueceu a Senha?
              </Link>
            </div>
            <button
              type="submit"
              className="bg-[#514890] text-white font-medium py-2 rounded-full hover:bg-[#E9BC52] cursor-pointer duration-150 transition-colors ease-out"
            >
              Entrar
            </button>
          </form>

          <div className="mt-8 text-center">
            <AuthDivider />

            <div className="my-8 flex items-center justify-center">
              <Link to="#">
                <img
                  src="/assets/google.svg"
                  alt="Logo Google"
                  className="w-8 h-8"
                />
              </Link>
            </div>
            <div className="text-center">
              <p className="text-sm text-neutral-500">
                Ainda não tem uma conta?{" "}
                <Link to="" className="text-[#514890]">
                  Cadastre-se
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="h-full">
          <img src="/assets/pet-login.jpg" alt="" className="h-full" />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
