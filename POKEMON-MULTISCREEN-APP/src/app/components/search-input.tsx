import { StyleSheet, TextInput, TextInputProps, View } from "react-native";
import { COLORS } from "../constant/colors";
import Ionicons from "@expo/vector-icons/Ionicons";
/*
---> TypeScript Interface
     ====================
     interface SearchInputProps extends TextInputProps {
         onClear?: () => void;
     }

     - interface        : Defines the structure of an object.
     - SearchInputProps : Custom interface for SearchInput props.
     - extends          : Inherits existing properties.
     - TextInputProps   : Built-in React Native type providing
                          value, placeholder, onChangeText, etc.

     onClear?: () => void;
     ---------------------
     - onClear : Custom callback property.
     - ?       : Optional property.
     - :       : Specifies the type.
     - ()      : Accepts no arguments.
     - => void : No return value expected.

     ★ MEMORY TRICK:
     ===============
     extends = Reuse existing properties and add our own.
     ?       = Optional.
*/
interface SearchInputProps extends TextInputProps {
    onClear?: () => void;
}
/*
---> React Functional Component
     ==========================
     const SearchInput = ({ onClear, style, ...props }: SearchInputProps) => {

     - SearchInput      : Custom reusable search component.
     - {}               : Object destructuring.
     - onClear          : Callback function received from parent.
     - style            : Custom styling received from parent.
     - ...props         : Collects remaining properties (Rest syntax).
     - SearchInputProps : TypeScript interface defining allowed props.

---> React Native Components
     =======================
     - View      : Container holding the search bar elements.
     - Ionicons  : Displays search and clear icons.
     - TextInput : Allows users to enter text.

     style={[styles.input, style]}
     --------------------------------
     - styles.input : Default input styling.
     - style        : Additional styling received from parent.
     - []           : Combines multiple styles.
     - Later styles override matching earlier style properties.

     placeholderTextColor={COLORS.subtext}
     --------------------------------------
     - Specifies the color of the placeholder text.

---> JavaScript Rest and Spread Syntax
     =================================
     - ...props   : Collects remaining properties during destructuring.
     - {...props} : Passes collected properties to TextInput.
     - Example    : value, placeholder, onChangeText, etc.

---> Conditional Rendering - Ternary Operator
     ========================================
     {props.value ? (<Ionicons />) : null}

     - props.value : Current input value received from parent.
     - ?           : Displays the clear icon when text exists.
     - : null      : Displays nothing when the input is empty.
     - onPress     : Event triggered when the icon is pressed.
     - onClear     : Callback used to clear the search text.

     ★ MEMORY TRICK:
     ===============
     Rest   (...) : Collect remaining properties.
     Spread (...) : Expand collected properties.
     style={[ ]}  : Combine multiple styles.
     ? :          : Conditional rendering.
     null         : Render nothing.

     ★ NOTE:
     =======
     - onClear? in an interface means an optional property.
     - props.value ? ... : ... is a ternary operator.
     - Same symbol, different meaning depending on its usage.
*/

const SearchInput = ({ onClear, style, ...props }: SearchInputProps) => {
    return (
        <View style={styles.container}>
            <Ionicons
                name="search"
                size={20}
                color={COLORS.subtext}
                style={styles.icon}
            />
            <TextInput
                style={[styles.input, style]}
                placeholderTextColor={COLORS.subtext}
                {...props}
            />
            {props.value ? (
                <Ionicons
                    name="close-circle"
                    size={20}
                    color={COLORS.subtext}
                    onPress={onClear}
                    style={styles.clearIcon}
                />
            ) : null}
        </View>
    );
};

export default SearchInput;

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.card,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
        paddingHorizontal: 12,
        height: 48,
    },
    icon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        color: COLORS.text,
        fontSize: 16,
        height: "100%",
    },
    clearIcon: {
        marginLeft: 8,
    },
});
