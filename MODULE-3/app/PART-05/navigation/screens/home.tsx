import { Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, View } from "react-native";
import React from "react";

const Home = () => {
  const navigation = useNavigation<any>();
  return (
    <View>
      <Text>Home</Text>
      {/* <Link screen={"details"}>
      Go to Details
      </Link> */}
      <Pressable onPress={() => navigation.navigate("modal")}>
        <Text>Open Modal</Text>
      </Pressable>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({});