/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LandingPage } from './src/components/LandingPage';
import { AllRestaurantsPage } from './src/components/AllRestaurantsPage';
import { ProfilePage } from './src/components/ProfilePage';
import { CustomerDiscountPage } from './src/components/CustomerDiscountPage';
import { OrderPage } from './src/components/OrderPage';
import { OrderTrackingPage } from './src/components/OrderTrackingPage';
import { DeliveryDriverDashboard } from './src/components/DeliveryDriverDashboard';
import { MerchantDashboard } from './src/components/MerchantDashboard';
import { AdminDashboard } from './src/components/AdminDashboard';
import { LoginPage } from './src/components/LoginPage';
import { CustomerLoginPage } from './src/components/CustomerLoginPage';
import { CustomerSignupPage } from './src/components/CustomerSignupPage';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Landing">
          <Stack.Screen name="Landing" component={LandingPage} options={{ title: 'الرئيسية' }} />
          <Stack.Screen name="AllRestaurants" component={AllRestaurantsPage} options={{ title: 'كل المطاعم' }} />
          <Stack.Screen name="Profile" component={ProfilePage} options={{ title: 'الملف الشخصي' }} />
          <Stack.Screen name="CustomerDiscount" component={CustomerDiscountPage} options={{ title: 'كوبون الخصم' }} />
          <Stack.Screen name="Order" component={OrderPage} options={{ title: 'طلب جديد' }} />
          <Stack.Screen name="OrderTracking" component={OrderTrackingPage} options={{ title: 'تتبع الطلب' }} />
          <Stack.Screen name="DeliveryDriverDashboard" component={DeliveryDriverDashboard} options={{ title: 'لوحة السائق' }} />
          <Stack.Screen name="MerchantDashboard" component={MerchantDashboard} options={{ title: 'لوحة التاجر' }} />
          <Stack.Screen name="AdminDashboard" component={AdminDashboard} options={{ title: 'لوحة المدير' }} />
          <Stack.Screen name="Login" component={LoginPage} options={{ title: 'تسجيل دخول التاجر' }} />
          <Stack.Screen name="CustomerLogin" component={CustomerLoginPage} options={{ title: 'تسجيل دخول عميل' }} />
          <Stack.Screen name="CustomerSignup" component={CustomerSignupPage} options={{ title: 'تسجيل عميل جديد' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
