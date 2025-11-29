import api from "./axios-instance";

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    profileCompleted?:boolean
  };
}
interface RegisterSuccess {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export interface UserAddress {
  city: string;
  street: string;
  number: number;
  state: string;
  zipcode: string;
}

export interface UserData {
  // Dados de Identificação (do MongoDB e JWT)
  id: string; 
  email: string;
  name: string;
  role: "Adotante" | "Doador" | "Ong" | "Admin" | string; 
  phone?: string; 
  address?: UserAddress
  profileCompleted: boolean;
}

class AuthService {
  async login(email: string, password: string): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>("auth/login", {
      email,
      password,
    });
    if (response.data.accessToken) {
      localStorage.setItem("user", JSON.stringify(response.data));
    }
    return response.data;
  }

  logout() {
    localStorage.removeItem("user");
  }

  async register(
    name: string,
    email: string,
    password: string
  ): Promise<RegisterSuccess> {
    const response = await api.post<RegisterSuccess>("auth/register", {
      name,
      email,
      password,
    });
    return response.data;
  }

  async completeProfile(formData: any) {
    const response = await api.put("/users/complete-profile", formData);
    return response.data.user;
  }

  async getMe(): Promise<UserData> {
    const response = await api.get<UserData>("/auth/me");
    return response.data;
  }
}

export default new AuthService();
