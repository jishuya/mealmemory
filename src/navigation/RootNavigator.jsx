import { NavigationContainer } from '@react-navigation/native';
import { useAuthStore } from '../stores/useAuthStore';
import { AuthStack } from './AuthStack';
import { MainTab } from './MainTab';
import { useEffect } from 'react';

export function RootNavigator() {
  const { isLoggedIn, loadToken } = useAuthStore();

  useEffect(() => {
    loadToken();
  }, []);

  return (
    <NavigationContainer>
      {isLoggedIn ? <MainTab /> : <AuthStack />}
    </NavigationContainer>
  );
}
