import { NavigationIndependentTree } from "@react-navigation/native";
import Exercise from "../../app/App";

// Keep the course navigator separate from Expo Router.
export default function Index() {
  return (
    <NavigationIndependentTree>
      <Exercise />
    </NavigationIndependentTree>
  );
}
