import React from 'react';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import screens
import AllOrders from './src/screens/AllOrders';
import FreshOrder from './src/screens/FreshOrder';
import Preparing from './src/screens/Preparing';
import PickedUp from './src/screens/PickedUp';
import Delivered from './src/screens/Delivered';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <SafeAreaProvider style={styles.safeArea}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="AllOrders"
          screenOptions={{ headerShown: false,animation:'none' }}
        >
          <Stack.Screen name="AllOrders" component={AllOrders} />
          <Stack.Screen name="FreshOrder" component={FreshOrder} />
          <Stack.Screen name="Preparing" component={Preparing} />
          <Stack.Screen name="PickedUp" component={PickedUp} />
          <Stack.Screen name="Delivered" component={Delivered} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
});
