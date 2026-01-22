import axios from 'axios';
import { config } from '../constants/config';

// Axios 인스턴스 생성
const api = axios.create({
  baseURL: config.apiUrl,
  timeout: config.apiTimeout,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor - 요청 전에 토큰 추가
api.interceptors.request.use(
  async (config) => {
    // TODO: AsyncStorage에서 토큰 가져오기
    // const token = await AsyncStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor - 401 에러 처리
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if (error.response?.status === 401) {
      // TODO: 로그아웃 처리 및 로그인 화면으로 이동
      // await AsyncStorage.removeItem('token');
      // navigationRef.current?.navigate('Login');
      console.log('Unauthorized - 로그인이 필요합니다.');
    }
    return Promise.reject(error);
  }
);

export default api;
