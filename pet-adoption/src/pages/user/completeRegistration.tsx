import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import AuthService, { type UserData } from "../../services/auth.service";


const schema = z.object({
  name: z.string().min(3, "O nome deve ter pelo menos 3 caracteres"),
  phone: z.string().min(10, "Telefone inválido").max(15, "Telefone inválido"),
  role: z.enum(["Adotante", "Doador", "Ong", "Admin"], {
    required_error: "Selecione uma opção",
  }),
  address: z.string().min(2, "Endereço é obrigatório"),
  number: z
    .coerce.number() 
    .min(1, "Número é obrigatório")
    .transform(val => Number(val))
    .refine(val => !isNaN(val) && val > 0, { 
        message: "Número deve ser válido e maior que 0",
    }),
  city: z.string().min(2, "Cidade é obrigatória"),
  state: z.string().min(2, "Estado é obrigatório"),
  zipcode: z.string().min(9, "CEP é obrigatório"),
});

 type FormData = z.infer<typeof schema>;

export default function CompleteRegistration() {
  const [submitError, setSubmitError] = useState<string | null>(null)
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<UserData | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      role: "",
      address: "",
      number: 0,
      city: "",
      state: "",
      zipcode: "",
    },
  });

 

  // ------------------------------------
  // BUSCAR INFO DO USUÁRIO
  // ------------------------------------
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await AuthService.getMe();
        

        if (!data) {
          return navigate("/login");
        }

        if (data.profileCompleted) {
          navigate("/user");
          return;
        }

        setUserData(data);

        setValue("name", data.name || "");
        setValue("phone", data.phone || "");
        setValue("role", data.role || "");
        setValue("city", data.city || "");
        setValue("state", data.state || "");
      } catch (err) {
        console.error("FALHA NA BUSCA DE USUÁRIO:", err);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate, setValue]);

  // ------------------------------------
  // SALVAR DADOS
  // ------------------------------------
  async function onSubmit(formData: FormData) {
    setSubmitError(null)
    try {
      await AuthService.completeProfile(formData);
      navigate("/user");
    } catch (error) {
      setSubmitError("Não foi possível salvar os dados. Tente novamente."); 
        console.error("Erro no submit do perfil:", error);
    }
  }

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Carregando...</p>;

  return (
    <div className="flex flex-col justify-center items-center h-screen w-screen space-y-2">
      
      <div className="lg:max-w-2xl mx-auto mt-12 p-8 border border-violet-900/20 rounded-xl">
        <h1 className="text-2xl text-center text-neutral-700 mb-8">
          Complete seu cadastro antes de Prosseguir
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* NAME */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-neutral-500 pl-4">
              Nome completo
            </label>
            <input
              {...register("name")}
              className="bg-white border border-neutral-300 w-full py-2 px-4 text-neutral-500 rounded-full placeholder:text-neutral-300 placeholder:pl-2 focus:ring-1 focus:ring-purple-500"
              placeholder="Ex: Ana Souza"
            />
            {errors.name && (
              <p className="text-red-600 text-sm">{errors.name.message}</p>
            )}
          </div>

          {/* PHONE */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-neutral-500 pl-4">
              Telefone
            </label>
            <input
              {...register("phone")}
              className="bg-white border border-neutral-300 w-full py-2 px-2 text-neutral-500 rounded-full placeholder:text-neutral-300 placeholder:pl-2 focus:ring-1 focus:ring-purple-500"
              placeholder="(11) 98888-7777"
            />
            {errors.phone && (
              <p className="text-red-600 text-sm">{errors.phone.message}</p>
            )}
          </div>

          {/* ROLE */}
          <div className="w-full space-y-1">
            <label className="text-sm font-medium text-neutral-500 pl-4">
              Tipo de perfil
            </label>
            <select
              {...register("role")}
              className="bg-white border border-neutral-300 w-full py-2 px-4 text-neutral-500 rounded-full placeholder:text-neutral-300 placeholder:pl-2 focus:ring-1 focus:ring-purple-500"
            >
              <option value="">Selecione...</option>
              <option value="Adotante">Adotante</option>
              <option value="Doador">Doador</option>
              <option value="Ong">ONG</option>
              <option value="Admin">Admin</option>
            </select>
            {errors.role && (
              <p className="text-red-600 text-sm">{errors.role.message}</p>
            )}
          </div>

          <div className="flex gap-4">
            <div className="w-4/5 space-y-1">
              <label className="text-sm font-medium text-neutral-500 pl-4">
                Endereço
              </label>
              <input
                {...register("address")}
                className="bg-white border border-neutral-300 w-full py-2 px-2 text-neutral-500 rounded-full placeholder:text-neutral-300 placeholder:pl-2 focus:ring-1 focus:ring-purple-500"
                placeholder="Rua da Vitória"
              />
              {errors.city && (
                <p className="text-red-600 text-sm">{errors.city.message}</p>
              )}
            </div>
            <div className="w-1/5 space-y-1">
              <label className="text-sm font-medium text-neutral-500 pl-4">
                Número
              </label>
              <input
                {...register("number", { valueAsNumber: true })}
                type="number"
                className="bg-white border border-neutral-300 w-full py-2 px-2 text-neutral-500 rounded-full placeholder:text-neutral-300 placeholder:pl-2 focus:ring-1 focus:ring-purple-500"
                placeholder="000"
              />
              {errors.city && (
                <p className="text-red-600 text-sm">{errors.city.message}</p>
              )}
            </div>
          </div>

          {/* CITY + STATE */}
          <div className="flex gap-4">
            <div className="w-1/2 space-y-1">
              <label className="text-sm font-medium text-neutral-500 pl-4">
                Cidade
              </label>
              <input
                {...register("city")}
                className="bg-white border border-neutral-300 w-full py-2 px-2 text-neutral-500 rounded-full placeholder:text-neutral-300 placeholder:pl-2 focus:ring-1 focus:ring-purple-500"
                placeholder="Ex: São Paulo"
              />
              {errors.city && (
                <p className="text-red-600 text-sm">{errors.city.message}</p>
              )}
            </div>

            <div className="w-1/4 space-y-1">
              <label className="text-sm font-medium text-neutral-500 pl-4">
                Estado
              </label>
              <input
                {...register("state")}
                className="bg-white border border-neutral-300 w-full py-2 px-2 text-neutral-500 rounded-full placeholder:text-neutral-300 placeholder:pl-2 focus:ring-1 focus:ring-purple-500"
                placeholder="SP"
              />
              {errors.state && (
                <p className="text-red-600 text-sm">{errors.state.message}</p>
              )}
            </div>
            <div className="w-1/4 space-y-1">
              <label className="text-sm font-medium text-neutral-500 pl-4">
                CEP
              </label>
              <input
                {...register("zipcode")}
                className="bg-white border border-neutral-300 w-full py-2 px-2 text-neutral-500 rounded-full placeholder:text-neutral-300 placeholder:pl-2 focus:ring-1 focus:ring-purple-500"
                placeholder="00000-000"
              />
              {errors.state && (
                <p className="text-red-600 text-sm">{errors.state.message}</p>
              )}
            </div>
          </div>

          {/* BUTTON */}
          <div className="flex justify-center">
            <button
              disabled={isSubmitting}
              className="w-1/2 bg-[#514890] rounded-full text-white font-medium px-4 py-2 transition disabled:bg-violet-300 hover:bg-amber-400 cursor-pointer hover:text-[#514890]"
            >
              {isSubmitting ? "Salvando..." : "Concluir Cadastro"}
            </button>
          </div>
        </form>
      </div>
      <Link to="#" className="text-neutral-500 text-sm">
        Vou fazer isso mais tarde
      </Link>
    </div>
  );
}
