import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
    const screenOptions = {
        headerStyle: {
            backgroundColor: '#1E293B',
        },
        headerTintColor: '#FFD700',
        headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
        },
        headerShadowVisible: false,
    };

    return (
        <Stack.Navigator screenOptions={screenOptions}>
            <Stack.Screen 
                name="Login" 
                component={LoginScreen} 
                options={{ headerShown: false }}
            />
            
            <Stack.Screen 
                name="Home" 
                component={HomeScreen} 
                options={{ 
                    title: 'Terminal Vault-Tec',
                    headerBackVisible: false,
                }}
            />
            
            <Stack.Screen 
                name="Details" 
                component={DetailsScreen} 
                options={{ title: 'Detalhes do Programa' }}
            />
            
            <Stack.Screen 
                name="Profile" 
                component={ProfileScreen} 
                options={{ title: 'Perfil do Habitante' }}
            />
        </Stack.Navigator>
    );
}
