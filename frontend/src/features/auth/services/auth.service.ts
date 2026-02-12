import axiosInstance from '@/lib/axios';
import Cookies from 'js-cookie';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  avatar?: string;
}

export const authService = {
  login: async (data: any) => {
    const response = await axiosInstance.post('/Auth/login', data);
    if (response.data?.token) {
      Cookies.set('accessToken', response.data.token);
      localStorage.setItem('user_info', JSON.stringify(response.data.user));
    }
    return response.data;
  },
  logout: () => {
    Cookies.remove('accessToken');
    localStorage.removeItem('user_info');
  },
  getUser: () => {
    const user = localStorage.getItem('user_info');
    return user ? JSON.parse(user) : null;
  }
};
