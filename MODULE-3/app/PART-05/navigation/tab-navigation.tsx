import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import Home from "./screens/home";
import Details from "./screens/details";
import Profile from "./screens/profile";

/*
---> const Tab = createBottomTabNavigator();

- Tab is a variable declared using const.
- createBottomTabNavigator is an imported function.
- By adding parentheses (), we are calling the function.
- When the function executes, it returns a bottom tab navigator object.
- We store that returned object inside the Tab variable.
- Using Tab, we can access Tab.Navigator and Tab.Screen.
*/
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "#df1717",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          backgroundColor: "#f7f4fa",
          borderTopWidth: 10,
          borderTopColor: "#e9291b",
        },
        headerStyle: { backgroundColor: "#c58c8c" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <Tab.Screen
        name="home"
        component={Home}
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="details"
        component={Details}
        options={{
          title: "Details",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="folder" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="profile"
        component={Profile}
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
/*
---> Why do we use NavigationContainer?

- NavigationContainer manages the navigation state of the application.
- It provides the navigation context required by the navigator.
- Since our TabNavigator needs a navigation context, we wrap it inside NavigationContainer.
*/
export default function App() {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
}
