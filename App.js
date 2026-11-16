import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "./src/pages/login";
import InvitesScreen from "./src/pages/invite";
import ShareInviteScreen from "./src/pages/shareinvite";
import CancelInviteModal from "./src/pages/cancelInviteModal";
import DashboardScreen from "./src/pages/dashboard";

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />

      <Stack.Navigator
        initialRouteName="LoginScreen"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="Início" component={DashboardScreen} />
        <Stack.Screen name="Convites" component={InvitesScreen} />
        <Stack.Screen name="ShareInviteScreen" component={ShareInviteScreen} />
        <Stack.Screen name="CancelInviteModal" component={CancelInviteModal} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
