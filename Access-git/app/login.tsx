/**
 * Login route for Expo Router
 */

import React from 'react';
import { useRouter } from 'expo-router';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { RootState } from '@/src/store/store';
import LoginScreen from '@/src/screens/LoginScreen';

// Wrapper component to adapt LoginScreen for Expo Router
const LoginRoute: React.FC = () => {
  const router = useRouter();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/home');
    }
  }, [isAuthenticated, router]);

  const mockNavigation = {
    replace: (route: string) => {
      router.replace('/home');
    },
    navigate: (route: string) => {
      router.push(route as any);
    },
  };

  return <LoginScreen navigation={mockNavigation as any} />;
};

export default LoginRoute;
