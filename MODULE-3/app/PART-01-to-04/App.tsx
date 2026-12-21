import { NavigationContainer } from "@react-navigation/native";
/*  NavigationContainer is the main wrapper component from "@react-navigation/native" that manages your entire app's navigation tree and tracks which screen is open. */
import { createNativeStackNavigator } from "@react-navigation/native-stack";
/* A function imported from "@react-navigation/native-stack" that creates a stack navigator object containing Stack.Navigator and Stack.Screen. */
import Details from "./screens/details";
import Home from "./screens/home";
import Profile from "./screens/profile";
import { Button } from "react-native";

export type StackParams = {
  home: undefined;
  details: { itemId: number; otherParam?: string };
  profile: undefined;
};

const Stack = createNativeStackNavigator<StackParams>();
// returns an object that holds your navigation components (mainly Navigator and Screen). Saving it in a constant named Stack lets you use Stack.Navigator and Stack.Screen below.

/*
  function RootStack() { ---
  Declares a React component function named RootStack. The capital "R"
  is required by React so it knows this is a component, and "{" opens
  the function body where its code lives.

  Why we use it
  -------------
  To group all your stack screens inside one reusable component that is
  separate from App, keeping app/App.tsx organized and easy to read.
  */

{
  /* <Stack.Navigator> ---
   The opening JSX tag of the Navigator component inside your Stack
  object (created by createNativeStackNavigator). It is the parent box
  that holds and controls every screen placed inside it.

  Why we use it
  -------------
  To manage the screen stack (pushing new screens on top and popping
  them on Back), display the top header bar, and run native slide
  animations between screens. */
}

{
  /*
<Stack.Screen name="home" component={Home} /> ---
Registers the "home" screen inside Stack.Navigator (we use it so the
navigator knows this screen exists and opens it first).

< and /> ---
JSX self-closing tag brackets (we use them to write one complete tag
without needing a separate </Stack.Screen> closing tag).

Stack ---
The variable holding the object returned by createNativeStackNavigator()
(we use it to access Stack.Navigator and Stack.Screen).

.Screen ---
The dot picks the Screen component inside Stack (we use it to add one
individual screen card to the stack).

name="home" ---
Sets the name prop to the text "home" (we use it as the unique route
name when navigating and as the default header title).

component={Home} ---
Sets the component prop to the Home component imported from
"./screens/home" (we use curly braces {} to pass the real JavaScript
component, not plain text, so React renders that screen).

(Example)
---------
navigation.navigate("home");*/
}
function RootStack() {
  return (
    /*     headerRight?.() means call the function if it exists.
How it works
1. You create a function using () =>.
2. React Navigation calls that function while rendering the header.
3. Your function returns the button.
4. The button appears on the screen.
5. When someone presses it, React Native calls the onPress function and displays the alert.
Remember: You define the function. React Navigation calls it.

Also, correct this in your code.
--> Executes immediately during rendering
onPress={alert("This is header button!")}

--> Executes when pressed
onPress={() => alert("This is header button!")} */

    /*
  ---> Why do we use () => in onPress?

  - () => creates a function.
  - It does not execute the function immediately.
  - React Native calls the function when the button is pressed.

  IMPORTANT:
  onPress={alert("Hello")}
  - Executes immediately during rendering or re-rendering.

  onPress={() => alert("Hello")}
  - Executes only when the button is pressed.

  REMEMBER:
  () => creates a function.
  functionName() executes a function.
*/

    <Stack.Navigator
    /*   --- Sharing common options across screens
            
    Often we want to apply the same options to all screens in a navigator. Instead of repeating the same options for each screen, we can use screenOptions on the navigator.
    
    screenOptions={{
        headerStyle: {
          backgroundColor: "#f4511e",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Details" component={Profile} /> */
    >
      <Stack.Screen
        name="home"
        component={Home}
        options={{
          title: "My Home",
          headerStyle: { backgroundColor: "#8edee4" },
          headerTitleStyle: { fontWeight: "bold", color: "#f70909" },
          /* NOTE: () => does not automatically execute the function. It only creates the function. */
          /* - headerRight: () => — When React Navigation calls me, return the button.
         - onPress={() => ...} — When someone presses the button, execute the alert. */
          // () => means “Execute the code that follows when this function is called.”

          headerRight: () => (
            <Button
              title="Info"
              onPress={() => alert("This is header button!")}
              color={"#108f16"}
            />
          ),
        }}
      />
      {/* ---> What is initialParams in React Navigation?
          - initialParams is a property of <Stack.Screen> used to provide default parameter values to a screen.
          - When we navigate to a screen without passing parameters, the screen can use these default values. 
          
          
      ---> Why do we use double curly braces {{ }} in initialParams?
    - Outer curly braces {} allow us to write JavaScript expressions inside JSX.
    - Inner curly braces {} represent a JavaScript object.
    - Since initialParams accepts an object, we use two pairs of curly braces when passing the object directly.

    Example:
    initialParams={{ itemId: 101, otherParam: "Default value" }}

    Remember:
    Outer {} = Enter JavaScript from JSX.
    Inner {} = Create a JavaScript object. */}
      <Stack.Screen
        name="details"
        component={Details}
        initialParams={{ itemId: 100 }}
        options={{
          title: "Details",
          headerStyle: {
            backgroundColor: "#f4511e",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}
      />

      <Stack.Screen name="profile" component={Profile} />
    </Stack.Navigator>
  );
}
/*
export default function App() { ---
Creates and shares the main starting component of App.tsx (we use it
so Expo knows which component to load first when the app opens).

<NavigationContainer> ---
Opening tag of the main navigation wrapper (we use it to manage your
app's navigation state, screen history, and Android Back button).

<RootStack /> ---
Renders your RootStack component (we use it to plug your home and
details stack screens into NavigationContainer).
*/

{
  /*  NOTE:
  <NavigationContainer> wraps everything so navigation history and the Back button work.
<Stack.Navigator> holds and controls the stack of screens (and the header bar).
<Stack.Screen> registers each screen (name + component) inside that stack. */
}
export default function App() {
  return (
    <NavigationContainer>
      <RootStack />
    </NavigationContainer>
  );
}
