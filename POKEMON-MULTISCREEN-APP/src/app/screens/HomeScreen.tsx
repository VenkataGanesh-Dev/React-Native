import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import {
    getPokemonByType,
    getPokemonList,
    type PokemonDetail,
    type PokemonRef,
} from "../api/pokemon";
import AppHeader from "../components/app-header";
import SearchInput from "../components/search-input";
import { COLORS } from "../constant/colors";
import { HomeScreenNavigationProp } from "../navigation/types";

const useHomeScreen = () => {
    const navigation = useNavigation<HomeScreenNavigationProp>();
    {
        /* ---> useState
        ========
        const [loading, setLoading] = useState(true);

        - loading    : Stores the current state value.
        - setLoading : Updates the state value.
        - (true)     : Specifies the initial value.
        
        ★ NOTE:   The same concept applies to masterList, searchText, selectedType and page.
        =======
   

    ---> Different Initial Values
        ========================
        - useState(true) : Boolean state, initially true.
        - useState("")   : String state, initially empty.
        - useState([])   : Array state, initially empty.
        - useState(null) : Initially, no value is selected.
        - useState(1)    : Number state, initially 1.

    ---> useState<PokemonRef[]>([])
        ==========================
        - PokemonRef   : Custom TypeScript type.
        - PokemonRef[] : Array of Pokémon items.
        - < >          : Specifies the data type of the state.
        - ([])         : Empty array because no data has been fetched yet.

    ---> useState<string | null>(null)
        =============================
        - string : Allows string values.
        - |      : Represents OR in TypeScript types.
        - null   : Represents no selection.
        - string | null is called a Union Type.
        - (null) : Initially, no Pokémon type is selected.

    ---> General Syntax
        ==============
        useState<DataType>(initialValue);

        - < > : Data type.
        - ( ) : Initial value.
*/
    }

    const [loading, setLoading] = useState(true);
    const [masterList, setMasterList] = useState<PokemonRef[]>([]);
    const [searchText, setSearchText] = useState("");
    const [selectedType, setSelectedType] = useState<string | null>(null);

    const [page, setPage] = useState(1);
    const PAGE_SIZE = 20;

    /*
---> React Hooks
     ===========
     useState() - State Management Hook
     ----------------------------------
     const [page, setPage] = useState(1);

     - const     : JavaScript keyword used to declare a variable
                   that cannot be reassigned.
     - []        : Array destructuring.
     - page      : Stores the current page number.
     - setPage   : Function used to update the page state.
     - useState  : Built-in React Hook for managing state.
     - (1)       : Initial value. Pagination starts from page 1.

     ★ NOTE:
     =======
     The same useState concept applies to loading, masterList,
     searchText and selectedType. Their initial values differ.

---> React Hooks
     ===========
     useEffect() - Side Effect Hook
     ------------------------------
     useEffect(() => {
         fetchData();
     }, [selectedType]);

     - useEffect     : Built-in React Hook for performing side effects.
     - () => {}      : Arrow function passed as a callback.
     - fetchData()   : Calls our custom function to fetch Pokémon.
     - [selectedType]: Dependency array.

     Why selectedType?
     -----------------
     - Runs the effect when the component initially mounts.
     - Runs it again whenever selectedType changes.
     - Example: Selecting Fire fetches Fire Pokémon.

---> JavaScript Error Handling
     =========================
     try, catch, finally - Error Handling Keywords
     ---------------------------------------------
     try {
         const data = await getPokemonList(1000, 0);
     } catch (error) {
         console.error(error);
     } finally {
         setLoading(false);
     }

     - try             : Contains code that might throw an error.
     - const data      : Stores the successfully returned data.
     - await           : Waits for the Promise to settle.
     - getPokemonList(): Custom asynchronous API function.
     - 1000            : Limit, requesting up to 1000 Pokémon.
     - 0               : Offset, skipping zero Pokémon.
     - catch           : Handles errors thrown inside try.
     - error           : Parameter that receives the thrown error.
     - console.error() : Method used to display errors in the console.
     - finally         : Executes after success or failure.
     - setLoading(false): Stops the loading indicator.

     Why finally?
     ------------
     - Loading should stop even when the API request fails.
*/

    useEffect(() => {
        let active = true;

        const fetchData = async () => {
            setLoading(true);
            setPage(1);
            try {
                const list = selectedType
                    ? await getPokemonByType(selectedType)
                    : (await getPokemonList(1000, 0)).results;
                if (active) setMasterList(list);
            } catch (error) {
                if (active) console.error(error);
            } finally {
                if (active) setLoading(false);
            }
        };

        fetchData();
        return () => {
            // Ignore late responses after a type change or unmount.
            active = false;
        };
    }, [selectedType]);

    /*
---> React Hooks
     ===========
     useMemo() - Performance Optimization Hook
     ------------------------------------------
     - A built-in React Hook that caches a calculated value.
     - Reuses the cached value while dependencies remain unchanged.
     - This concept is called Memoization.
     - Useful for expensive calculations, filtering and sorting.

     const filteredList = useMemo(() => {
         if (!searchText) return masterList;
         return masterList.filter(p =>
             p.name.includes(searchText.toLowerCase())
         );
     }, [masterList, searchText]);

     - filteredList : Stores the calculated list of matching Pokémon.
     - useMemo()    : Caches the calculated result.
     - () => {}     : Callback function that calculates the result.

---> JavaScript Conditional Statements
     ==================================
     if (!searchText) return masterList;
     -----------------------------------
     - if         : Conditional statement.
     - !          : Logical NOT operator.
     - searchText : State containing the user's search input.
     - return     : Returns a value and stops the callback execution.

     - Empty string ("") is a falsy value.
     - !""    -> true  -> Returns the entire masterList.
     - !"pik" -> false -> Continues filtering.

     Early Return
     ------------
     - Returning a value before reaching the end of a function.
     - Curly brackets are optional for a single if statement body.

---> JavaScript Array and String Methods
     ===================================
     return masterList.filter(p =>
         p.name.includes(searchText.toLowerCase())
     );

     filter() - Array Method
     -----------------------
     - Creates a new array containing elements satisfying a condition.
     - Does not modify the original array.

     p => p.name
     -----------
     - p      : Callback parameter representing the current object.
     - p.name : Accesses the name property of the current Pokémon.
     - p can be renamed to pokemon or any valid parameter name.

     toLowerCase() - String Method
     -----------------------------
     - Converts a string into lowercase.
     - Used because API Pokémon names are lowercase.
     - Example: "CHAR".toLowerCase() -> "char"

     includes() - String Method
     --------------------------
     - Checks whether a string contains another string.
     - Returns a Boolean value (true or false).
     - "charmander".includes("char") -> true
     - "pikachu".includes("char")    -> false

     Dependency Array
     ----------------
     [masterList, searchText]

     - Recalculates when masterList or searchText changes.
     - Also calculates during the initial render.

---> Pagination
     ==========
     const displayList = useMemo(() => {
         return filteredList.slice(0, page * PAGE_SIZE);
     }, [filteredList, page]);

     - displayList : Stores Pokémon currently intended for display.
     - page        : Current page number.
     - PAGE_SIZE   : Number of additional Pokémon per page.

     slice() - Array Method
     ----------------------
     - Extracts a portion of an array and returns a new array.
     - Does not modify the original array.
     - Syntax: array.slice(startIndex, endIndex)
     - startIndex : Included.
     - endIndex   : Excluded.

     Example:
     PAGE_SIZE = 20

     Page 1 : slice(0, 20) -> Displays Pokémon 1-20.
     Page 2 : slice(0, 40) -> Displays Pokémon 1-40.
     Page 3 : slice(0, 60) -> Displays Pokémon 1-60.

     - Starts from zero to retain previously displayed Pokémon.
     - [filteredList, page] : Dependencies for recalculation.

     ★ NOTE:
     =======
     The same useMemo concept applies to filteredList and displayList.
     Only their calculations and dependencies are different.

---> Load More Pagination
     ====================
     const loadMore = () => {
         if (displayList.length < filteredList.length) {
             setPage((prev) => prev + 1);
         }
     };

     - loadMore()           : Custom arrow function to show more data.
     - .length              : Array property giving number of elements.
     - <                    : Less-than comparison operator.
     - displayList.length   : Currently displayed Pokémon count.
     - filteredList.length  : Total matching Pokémon count.

     Example:
     20 < 60 -> true  -> Load more.
     40 < 60 -> true  -> Load more.
     60 < 60 -> false -> Stop loading more.

---> React Functional State Update
     =============================
     setPage((prev) => prev + 1);
     ----------------------------
     - setPage : State setter function.
     - prev    : Previous pending state value provided by React.
     - =>      : Arrow function syntax.
     - prev + 1: Increments the previous state by one.

     Example:
     Previous page = 1 -> New page = 2
     Previous page = 2 -> New page = 3

     - Used when the next state depends on the previous state.
     - Helps handle multiple queued state updates correctly.

---> React Navigation and TypeScript
     ===============================
     handleCardPress() - Custom Event Handler
     ----------------------------------------
     const handleCardPress = (pokemon: PokemonDetail) => {
         navigation.navigate("PokemonDetail", { pokemon });
     };

     - handleCardPress : Function called when a card is pressed.
     - pokemon         : Parameter receiving the Pokémon object.
     - :               : TypeScript type annotation.
     - PokemonDetail   : Custom type defining the Pokémon structure.
     - navigation      : Object obtained from useNavigation().
     - navigate()      : Method used to navigate to another screen.
     - "PokemonDetail" : Registered destination screen name.
     - { pokemon }     : Object containing data passed to the screen.

     Object Property Shorthand
     -------------------------
     { pokemon } is equivalent to { pokemon: pokemon }.

     - Used when the property name and variable name are identical.
     - Access the passed data using:
       const { pokemon } = route.params;

---> React Native Core Components
     ============================
     return (
         <View style={styles.container}>

     - return           : Specifies the UI rendered by the component.
     - View             : Container used to group UI components.
     - style            : Prop used to apply styling.
     - {}               : Allows JavaScript expressions inside JSX.
     - styles.container : Accesses the container style.

---> Expo StatusBar Component
     ========================
     <StatusBar style="light" />
     ---------------------------
     - Controls the appearance of system status bar icons and text.
     - Includes time, battery, Wi-Fi and network indicators.
     - "light" : Light icons suitable for dark backgrounds.
     - "dark"  : Dark icons suitable for light backgrounds.
     - "auto"  : Based on the system color scheme.

---> React Custom Components and Props
     =================================
     <AppHeader title="Pokedex" showLogo />
     --------------------------------------
     - AppHeader : Custom reusable header component.
     - title     : String prop.
     - "Pokedex" : Value passed to the title prop.
     - showLogo  : Boolean prop.
     - />        : Self-closing JSX tag.

     Boolean Prop Shorthand
     ----------------------
     - show */

    const filteredList = useMemo(() => {
        const query = searchText.toLowerCase();
        if (!query) return masterList;
        return masterList.filter((p) => p.name.toLowerCase().includes(query));
    }, [masterList, searchText]);

    const displayList = useMemo(() => {
        return filteredList.slice(0, page * PAGE_SIZE);
    }, [filteredList, page]);

    const loadMore = () => {
        if (displayList.length < filteredList.length) {
            setPage((prev) => prev + 1);
        }
    };

    const handleCardPress = (pokemon: PokemonDetail) => {
        navigation.navigate("PokemonDetail", { pokemon });
    };

    return {
        loading,
        searchText,
        setSearchText,
        selectedType,
        setSelectedType,
        displayList,
        loadMore,
        handleCardPress,
    };
};

const HomeScreen = () => {
    const { searchText, setSearchText } = useHomeScreen();

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <AppHeader title="Pokedex" showLogo />

            <View style={styles.content}>
                <View style={styles.searchContainer}>
                    <SearchInput
                        value={searchText}
                        onChangeText={setSearchText}
                        placeholder="Search Pokémon..."
                        onClear={() => setSearchText("")}
                    />
                </View>
            </View>

            <View style={styles.filterContainer}>
            </View>
        </View>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        flex: 1,
    },
    searchContainer: {
        padding: 16,
        paddingBottom: 0,
    },
    filterContainer: {
        marginTop: 8,
    },
    listContent: {
        padding: 16,
        paddingTop: 8,
    },
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});
