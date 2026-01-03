import { LoginData } from '@/schemas/login-schema';
import api from './api';


export const authService = {
  async login(data: LoginData) {
    return api.post("/auth/login", data);
  },
};