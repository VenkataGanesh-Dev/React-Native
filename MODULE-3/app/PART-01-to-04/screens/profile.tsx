import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";

const Profile = () => {
  const navigation = useNavigation<any>();
  return (
    <View>
      {/*       .goBack() ---  this goes ine step back navigation
       */}
      {/*  <Pressable onPress={() => navigation.goBack()}>
        <Text>Go Back</Text>
      </Pressable> */}
      {/*       pop() --- This goes back to one screen and we can write the no in pop(2)  2 means 2 screens */}
      {/* <Pressable onPress={() => navigation.pop(2)}>
        <Text>Go Back</Text>
      </Pressable> */}
      {/* popToTop() --- is a method (which is simply a function that lives inside an
      object). 
      popToTop() --- this method is used to go back to first root screen */}

      
       <Pressable onPress={() => navigation.popToTop()}>
        <Text>Go Back</Text>
      </Pressable>
      {/*       popTo() --- popto - Means removing stack from stacks This method goes to where ever page u want
       */}
      {/* <Pressable onPress={() => navigation.popTo("details")}>
        <Text>Go Back</Text>
      </Pressable> */}
      {/*       <Pressable onPress={() => navigation.popTo("home")}>
        <Text>Go Back</Text>
      </Pressable> */}
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({});
