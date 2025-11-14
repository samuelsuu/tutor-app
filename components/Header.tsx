import { StyleSheet, Text, View } from "react-native";
import React from "react";
import {
  AntDesign,
  MaterialIcons,
} from "@expo/vector-icons";

interface HeaderProps  {
    title: string;
    // age?: number;
}

const Header: React.FC<HeaderProps> = ({ title}) => {
  return (
    <View>
      <View style={styles.header}>
        <AntDesign name="left" size={24} color="white" />
        <Text style={{ color: "white", fontSize: 23 }}>{title}</Text>
        <MaterialIcons name="error-outline" size={24} color="white" />
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
    header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    margin: 50,
  },
});
