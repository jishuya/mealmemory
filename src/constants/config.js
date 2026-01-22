import Constants from 'expo-constants';

// app.config.js의 extra 섹션에서 환경변수 가져오기
export const config = {
  apiUrl: Constants.expoConfig?.extra?.apiUrl || 'https://api.example.com',
  apiTimeout: Constants.expoConfig?.extra?.apiTimeout || 10000,
};
