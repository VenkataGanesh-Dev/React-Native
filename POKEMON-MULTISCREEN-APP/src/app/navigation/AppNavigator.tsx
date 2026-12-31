/*---Pokemon Project Steps---

1. Init Project and setup react navigation
2. Add all the backend fetching logic with pokemon api
3. Implementing HomeScreen
4. Implementing PokedetailScreen
5. Implementing PokemonListScreen
6. fixing icons */

/* - Imports a component called NavigationContainer.
- It manages the navigation state of the application.
- It provides navigation context to the navigators and their screens.
- It keeps track of screen changes and navigation history.


<NavigationContainer>
    <TabNavigator />
</NavigationContainer>

Think of it as the main controller of your React Navigation system.
In a standalone React Navigation application, we use it at the root. Expo Router manages its own navigation container.


- @react-navigation/native is a library installed in your project.
- That library provides a pre-built component called NavigationContainer.
- By importing it, we make that component available in our current file.*/

import Ionicons from "@expo/vector-icons/Ionicons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import PokemonDetailScreen from "../screens/PokemonDetailScreen";
import PokemonListScreen from "../screens/PokemonListScreen";

/* 
2. Importing createNativeStackNavigator
import { createNativeStackNavigator } from "@react-navigation/native-stack";


- @react-navigation/native-stack is a library.
- That library provides a pre-built function called createNativeStackNavigator.
- By importing it, we get access to that function.
- At this point, we have not called the function or created a stack navigator.
Now we call the function
const Stack = createNativeStackNavigator();


What happens here?
1. We call the imported function using ().
2. The function executes.
3. It returns a navigator object.
4. We store that returned object inside the Stack variable.
5. We can now access Stack.Navigator and Stack.Screen. */

/*  --------- NOTE: -------------
<NavigationContainer>
    <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
</NavigationContainer>


Component	Responsibility
NavigationContainer	Manages the overall navigation system
Stack.Navigator	Manages the stack of screens
Stack.Screen	Registers an individual screen


Remember the difference: ---------------------------
- Importing means getting access to existing functionality.
- Calling a function means executing that functionality.
- Rendering a component means using that component in our application.*/

/*
================ CALLBACK FUNCTION ================

Definition:
A callback function is a function that is passed as an
argument to another function, allowing the receiving
function to execute it.

---------------- WORKING FLOW ----------------

1. First, JavaScript registers both the greet and execute
   functions in memory during the creation phase.

2. We call the execute function by writing execute(greet).

3. We pass the greet function as an argument to the execute
   function without executing greet directly.

4. The callback parameter receives a function reference
   (a reference to the greet function).

5. The callback parameter acts as a local variable that
   holds the reference to the greet function.

6. Both callback and greet refer to the same function
   in memory.

   Conceptually: callback = greet;

7. JavaScript enters the function body of execute.

8. When we write callback(), the parentheses () are called
   function call parentheses.

9. These parentheses invoke the function that the callback
   parameter refers to.

10. Since callback refers to the greet function, calling
    callback() indirectly executes the greet function.

11. The execution control moves to the greet function
    and enters its function body.

12. JavaScript executes console.log("Hello"), which prints
    Hello to the console.

13. After completing the greet function, execution control
    returns to the execute function.

14. The execute function finishes, and the program ends.

------------- IMPORTANT TERMINOLOGY -------------

- greet         : Function reference.
- greet()       : Function call.
- execute(greet): Passing a function as an argument.
- callback      : Parameter holding a function reference.
- ()            : Function call parentheses.
- callback()    : Invoking the referenced function.

- greet function   : Callback function.
- execute function : Higher-order function.

------------- IMPORTANT POINTS -------------

- A function can be passed as an argument to another function.

- A parameter can hold a function reference.

- Passing a function reference does not execute the function.

- Adding parentheses invokes the referenced function.

- The original function is not duplicated.

- callback is a parameter name, not a JavaScript keyword.

- A higher-order function is a function that accepts another
  function as an argument, returns a function, or both.

- A callback function can be synchronous or asynchronous.

====================================================

function greet() {
    console.log("Hello");
}
function execute(callback) {
    callback();
}
execute(greet);

-- Output: Hello 
*/

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// These are the two stack navigator components that we will use in our tab navigator. Each stack navigator manages its own stack of screens.
const HomeStackDisplay = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                contentStyle: {
                    backgroundColor: "#18181b",
                },
            }}
        >
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen
                name="PokemonDetail"
                component={PokemonDetailScreen}
            />
        </Stack.Navigator>
    );
};

const ListStackDisplay = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                contentStyle: {
                    backgroundColor: "#18181b",
                },
            }}
        >
            <Stack.Screen name="PokemonList" component={PokemonListScreen} />
            <Stack.Screen
                name="PokemonDetail"
                component={PokemonDetailScreen}
            />
        </Stack.Navigator>
    );
};

{
    /* ---> export const AppNavigator = () => {
        ====================================
        - export       : Allows us to import and use this component in other files.
        - const        : Declares a variable that cannot be reassigned.
        - AppNavigator : A custom component name given by us.
        - () => {}     : An arrow function used to create a functional component.
        - Purpose      : Keeps the application's navigation setup in one place.

    ---> return
        ======
        - Returns the JSX that React should render.

    ---> NavigationContainer
        ===================
        - Imported from : @react-navigation/native
        - Manages the navigation state of the application.
        - Keeps track of the active screen.
        - Wraps our navigators.

    ---> const Tab = createBottomTabNavigator();
        ========================================
        - Imported from              : @react-navigation/bottom-tabs
        - createBottomTabNavigator() : Returns an object containing
                                       Navigator and Screen components.
        - Tab                        : Stores the returned object.

    ---> Tab.Navigator
        =============
        - Creates and manages the bottom tab navigation.
        - Contains all the bottom tab screens.

    ---> Tab.Screen
        ==========
        - Tab.Screen     : Registers an individual bottom tab.
        - name prop      : Defines the route name.
        - component prop : Specifies which component to display when selected.

    ---> Explore Tab
        ===========
        <Tab.Screen name="Explore" component={HomeStackDisplay} />

        - name="Explore"               : Defines the tab's route name.
        - component={HomeStackDisplay} : Displays the Home stack navigator.
        - HomeStackDisplay             : A custom component created by us.

    ---> Pokedex Tab
        ===========
        <Tab.Screen name="Pokedex" component={ListStackDisplay} />

        - name="Pokedex"               : Defines the tab's route name.
        - component={ListStackDisplay} : Displays the List stack navigator.
        - ListStackDisplay             : A custom component created by us.

    ---> Why use Stack Navigators inside Tab Navigator?
        ===============================================
        - Each bottom tab can contain multiple screens.
        - Each tab maintains its own navigation history.
        - This concept is called Nesting Navigators.
*/
}
// Main app navigator component that combines the two stack navigators into a tab navigator. Each tab corresponds to one of the stack navigators, allowing users to switch between the Home and Pokemon List screens while maintaining their respective navigation stacks.

{
    /* ---> screenOptions
        =============
        - Used to customize the appearance and behaviour of navigation screens.
        - Styling   : Colours, icons, fonts and backgrounds.
        - Behaviour : Header visibility, animations and tab bar behaviour.
        - Applies to all screens inside the navigator unless overridden.
*/
}

{
    /* ---> screenOptions
        =============
        - A prop provided by React Navigation.
        - Used to configure screens inside Tab.Navigator.
        - Used to customize tab icons, colours, headers, etc.

    ---> screenOptions={({ route }) => ({
        ================================
        - screenOptions : Configures the navigation screens.
        - { }           : Allows JavaScript expressions inside JSX.
        - ({ route })   : Extracts route using object destructuring.
        - route         : Automatically provided by React Navigation.
        - =>            : Arrow function.
        - ({ })         : Implicitly returns an object containing options.

    ---> route.name
        ==========
        - Gives the route name of the screen being configured.
        - Used to apply different options to different screens.

        Example:
        - route.name === "Explore" : Configure the Explore tab.
        - route.name === "Pokedex" : Configure the Pokedex tab.


        screenOptions={

    ---   Allows us to write a JavaScript expression inside JSX.    
*/
}

export const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarStyle: {
                        backgroundColor: "#27272a",
                        borderTopColor: "#3f3f46",
                        paddingTop: 5,
                        paddingBottom: 5,
                        height: 60,
                    },
                    /*       ---->
        Why do we write return after if and else if?
        1. let iconName — Stores the default icon name.
        2. if and else if — Decide which icon name to use.
        3. return — Uses the selected icon name to return the actual icon component.
        If we write return before the conditional statements, the function will stop executing, and those conditions will never run.

        ---->   The return belongs to the tabBarIcon arrow function.
        */
                    tabBarActiveTintColor: "#34d399",
                    tabBarInactiveTintColor: "#a1a1aa",
                    tabBarIcon: ({ focused, color, size }) => {
                        let iconName: keyof typeof Ionicons.glyphMap = "home";
                        if (route.name === "Explore") {
                            iconName = focused ? "home" : "home-outline";
                        } else if (route.name === "Pokedex") {
                            iconName = focused ? "list" : "list-outline";
                        }
                        return (
                            <Ionicons
                                name={iconName}
                                size={size}
                                color={color}
                            />
                        );
                    },
                })}
            >
                <Tab.Screen name="Explore" component={HomeStackDisplay} />
                <Tab.Screen name="Pokedex" component={ListStackDisplay} />
            </Tab.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
