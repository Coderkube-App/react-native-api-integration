import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppRoutes } from './routes';
import { HomeScreen } from '../modules/home/view/HomeScreen';
import { MovieDetailScreen } from '../modules/movie_detail/view/MovieDetailScreen';

const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={AppRoutes.HOME}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name={AppRoutes.HOME} component={HomeScreen} />
        <Stack.Screen name={AppRoutes.MOVIE_DETAIL} component={MovieDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
