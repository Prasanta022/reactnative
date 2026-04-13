import React from 'react';
import { Stack, useRouter } from 'expo-router';
import { Button } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/src/store/store';
import { logoutAction } from '@/src/store/slices/authSlice';
import HomeScreen from '@/src/screens/HomeScreen';

const HomeRoute: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  React.useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/login');
    }
  }, [isAuthenticated, router]);

  const handleLogout = () => {
    dispatch(logoutAction());
    router.replace('/login');
  };

  const mockNavigation = {
    replace: (route: string) => {
      if (route.toLowerCase().includes('login')) {
        dispatch(logoutAction());
        router.replace('/login');
      } else {
        router.replace(route as any);
      }
    },
    navigate: (route: string) => {
      router.push(route as any);
    },
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: 'Home',
          headerRight: () => (
            <Button compact mode="text" onPress={handleLogout}>
              Logout
            </Button>
          ),
        }}
      />
      <HomeScreen navigation={mockNavigation as any} />
    </>
  );
};

export default HomeRoute;
