import { Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import React from "react";

const Home = () => {
  "use no memo";
  const navigation = useNavigation<any>();

  return (
    <View>
      <Text>Home</Text>
      {/* How to pass the data to other page like details
    --- pass the data in the object , bedside of navigate("details", {
    itemId: 42,
    otherParam: "Hello from Home"}) 

    and we can access/ Read them by writing the --  {route} propin details screen
 */}
     {/*  First argument = Destination screen name. 
      Second argument = Object containing the data. */}
      <Pressable
        onPress={() =>
          navigation.navigate("details", {
            itemId: 42,
            otherParam: "Hello from Home",
          })
        }
      >
        <Text>Go to Details</Text>
      </Pressable>
    </View>
  );
};

export default Home;

{
  /* way-1
      <Link screen={"details"}>Go to Details</Link>
       */
}
{
  /*       Pressable ---
      A tappable wrapper component (we use it to detect taps/presses and
      trigger an action).

      Text ---
      Displays words on screen (we use it because React Native requires
      text to sit inside <Text>, not as raw text inside <Pressable>). */
}
/*
import { useNavigation } from "@react-navigation/native"; ---
Brings useNavigation into this file (we use it because React
Navigation keeps its screen-changing tools inside this package).

const navigation = useNavigation(); ---
Gets those tools and saves them in navigation (we use it so we can
move to another screen when a button is tapped).

(Example) 
---------
import                         -> bring the remote into home.tsx
const navigation = ...()       -> pick up the remote
navigation.navigate("details") -> press the button to open Details
*/
