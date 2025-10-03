import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { CityProvider } from './src/context/CityContext';
import { AdminProvider } from './src/context/AdminContext';
import HomeScreen from './src/screens/HomeScreen';
import AttractionsScreen from './src/screens/AttractionsScreen';
import FoodMenuScreen from './src/screens/FoodMenuScreen';
import TicketsScreen from './src/screens/TicketsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import CitySelectionScreen from './src/screens/CitySelectionScreen';
import FeedbackScreen from './src/screens/FeedbackScreen';
import PaymentScreen from './src/screens/PaymentScreen';
import AdminLoginScreen from './src/screens/AdminLoginScreen';
import AdminPanelScreen from './src/screens/AdminPanelScreen';
import AdminFeedbackScreen from './src/screens/AdminFeedbackScreen';
import AdminFinancesScreen from './src/screens/AdminFinancesScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Главная') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Аттракционы') {
            iconName = focused ? 'game-controller' : 'game-controller-outline';
          } else if (route.name === 'Меню') {
            iconName = focused ? 'restaurant' : 'restaurant-outline';
          } else if (route.name === 'Билеты') {
            iconName = focused ? 'ticket' : 'ticket-outline';
          } else if (route.name === 'Профиль') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#fec421',
        tabBarInactiveTintColor: 'gray',
        headerStyle: {
          backgroundColor: '#fec421',
        },
        headerTintColor: '#000',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen name="Главная" component={HomeScreen} />
      <Tab.Screen name="Аттракционы" component={AttractionsScreen} />
      <Tab.Screen name="Меню" component={FoodMenuScreen} />
      <Tab.Screen name="Билеты" component={TicketsScreen} />
      <Tab.Screen name="Профиль" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AdminProvider>
      <CityProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="MainTabs" component={TabNavigator} />
            <Stack.Screen name="CitySelection" component={CitySelectionScreen} />
            <Stack.Screen name="Feedback" component={FeedbackScreen} />
            <Stack.Screen name="Payment" component={PaymentScreen} />
            <Stack.Screen name="AdminLogin" component={AdminLoginScreen} />
            <Stack.Screen name="AdminPanel" component={AdminPanelScreen} />
            <Stack.Screen name="AdminFeedback" component={AdminFeedbackScreen} />
            <Stack.Screen name="AdminFinances" component={AdminFinancesScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </CityProvider>
    </AdminProvider>
  );
}
