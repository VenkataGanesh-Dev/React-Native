import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

/* route } is a prop that React Navigation automatically passes to every <Stack.Screen> component.
It holds information about the current screen — mainly the data (params) sent from the previous screen.
1. Simple difference: navigation vs. route

Using your remote control example from home.tsx:

navigation = the remote (used to move to another screen and send data).

route = the package delivered to that screen (holds the screen's name and any data sent inside it).

2. Why the curly braces { }?

That is JavaScript destructuring — instead of receiving the whole props object and writing props.route, { route } pulls out just the route object.
 */

/* 1. Why do we access route through props?
When you register a screen using React Navigation, React Navigation automatically provides two important props to your screen component: 


navigation -	Used to move between screens.
route  -	Contains information about the current screen, including the parameters passed to it.

NOTE:
React Navigation automatically provides the route prop to the Details screen.
Here, we are using object destructuring to extract route from the props object.*/
type DetailsProps = {
  route: { params: import("../App").StackParams["details"] };
};

const Details = ({ route }: DetailsProps) => {
  const navigation = useNavigation<any>();

  /*
Example:
route = {
  key: "details-abc123",
  name: "details",
  params: {
    itemId: 101,
    otherParam: "Hello",
  },
}; */
  /* This is called object destructuring in JavaScript.
  This is called object destructuring in JavaScript.

  Instead of writing: ---
  const itemId = route.params.itemId;
  const otherParam = route.params.otherParam;

  We can write both in a single line---
  const { itemId, otherParam } = route.params;*/
  const { itemId, otherParam } = route.params;

  return (
    <View>
      <Text>Details</Text>

      <Pressable
        onPress={() =>
          navigation.push("details", /* {
            itemId: Math.floor(Math.random() * 100),
          } */)
        }
      >
        <Text>Go to Details again</Text>
      </Pressable>

      {/*       <Link screen={"profile"}>Go to Profile</Link>
       */}
      {/*  <Pressable onPress={() => navigation.navigate("details")}>
          <Text>Go to Details</Text>
        </Pressable> */}
      {/*    navigation.replace() removes your current screen from the stack and puts a
      new screen in its place. 1. How it works (using your screens) Suppose you
      open details from home. Your stack is: home → details Now, inside details,
      you run: TypeScript
      <Pressable onPress={() => navigation.replace("profile")}>
        <Text>Go to Profile</Text>
      </Pressable>
      Your stack becomes: home → profile details is removed from the stack. When
      the user presses the Back button on profile, they go straight back to home
      — not details */}

      {/*  <Pressable onPress={() => navigation.replace("profile")}>
        <Text>Go to Profile</Text>
      </Pressable> */}
      {/*  <Pressable onPress={() => navigation.push("profile")}>
        <Text>Go to Profile</Text>
      </Pressable> */}

      {/* TOPIC: Curly Braces {} in JSX Curly braces {} are used to access
      JavaScript variables and evaluate JavaScript expressions inside JSX.
      Example: const {(itemId, otherParam)} = route.params;
      <Text>itemId: {itemId}</Text>
      <Text>otherParam: {otherParam}</Text>
      Here, we are accessing the destructured variables inside JSX using curly
      braces and displaying their values on the mobile screen. Without curly
      braces:
      <Text>itemId</Text>
      Output: itemId With curly braces:
      <Text>{itemId}</Text>
      Output: 101 (assuming itemId is 101) Remember: Without {} = Static text.
      With {} = JavaScript expression. We can also perform calculations inside
      JSX:
      <Text>{10 + 20}</Text>
      Output: 30 */}
      <Text>itemId: {itemId}</Text>
      <Text>otherParam: {otherParam}</Text>
    </View>
  );
};

export default Details;

const styles = StyleSheet.create({});
