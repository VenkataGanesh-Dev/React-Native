import { ScrollView, StyleSheet, Text } from "react-native";
import { COLORS } from "../constant/colors";
const FilterChips = () => {
    return (
        <ScrollView>
            <Text>FilterChips</Text>
        </ScrollView>
    );
};

export default FilterChips;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 8,
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: "transparent",
        marginRight: 8,
    },
    activeChip: {
        borderColor: "transparent",
    },
    text: {
        color: COLORS.subtext,
        fontSize: 14,
        fontWeight: "600",
    },
    activeText: {
        color: COLORS.background, // Dark text on colored background
        fontWeight: "bold",
    },
});
