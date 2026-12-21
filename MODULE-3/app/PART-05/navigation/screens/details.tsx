import { Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, View } from "react-native";
import React from "react";

const Details = () => {
  const navigation = useNavigation<any>();
  return (
    <View>
      <Text>Details</Text>
      {/* <Link screen={"details"}>
      Go to Details
      </Link> */}
      <Pressable onPress={() => navigation.navigate("profile")}>
        <Text>Go to Details</Text>
      </Pressable>
    </View>
  );
};

export default Details;

const styles = StyleSheet.create({});
