import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import './global.css';
import { LanguageProvider } from './Contexts/LanguageContext';
import Splash from 'Screens/Splash';
import Lanuage from 'Screens/Lanuage';
import Login from 'Screens/Login';
import Otp from 'Screens/Otp';
import Register from 'Screens/Register';

export type RootStackParamList = {
  Splash: undefined;
  Lanuage: undefined;
  Login:undefined;
  Otp: undefined;
  Register: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={Splash} />
      <Stack.Screen name="Lanuage" component={Lanuage} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Otp" component={Otp} />
      <Stack.Screen name="Register" component={Register} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <LanguageProvider>
    <NavigationContainer>
      <RootStack />
    </NavigationContainer>
    </LanguageProvider>
  );
}
