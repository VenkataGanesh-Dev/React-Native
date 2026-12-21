import { Button, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";


/* Note: Example of a Modal:
- The main screen displays shoes.
- When you click the Filter button, a modal opens on top of the main screen.
- You select your filters and close the modal.
Simply put, a modal is a temporary screen that opens over an existing screen. */
export default function ModalScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>My Modal</Text>
      <Button title="Close" onPress={() => navigation.goBack()} />
        </View> 
  );
}
