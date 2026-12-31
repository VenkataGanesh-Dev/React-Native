// This Your actual AppNavigatior

import { AppNavigator } from "@/app/navigation/AppNavigator";
import { registerRootComponent } from "expo";
import { StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function App() {
    // It should take care of the safe area insets for you, so you don't have to worry about it.
    return (
        <SafeAreaProvider>
            <View style={styles.container}>
                <AppNavigator />
            </View>
        </SafeAreaProvider>
    );
}
registerRootComponent(App);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#18181b",
    },
});
