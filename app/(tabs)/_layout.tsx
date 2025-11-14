import { Tabs } from "expo-router";
import React from "react";
import { Feather, EvilIcons } from "@expo/vector-icons";
import { Platform } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#1C1C1E",
          borderTopColor: "transparent",
          height: Platform.OS === "ios" ? 90 : 70,
          paddingBottom: Platform.OS === "ios" ? 20 : 10,
        },
        tabBarActiveTintColor: "#00A8FF", // bright blue like your image
        tabBarInactiveTintColor: "#A0A0A0", // light gray for inactive
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: -5,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Feather name="home" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color }) => (
            <EvilIcons name="search" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="watchList"
        options={{
          title: "Watch list",
          tabBarIcon: ({ color }) => (
            <Feather name="bookmark" size={22} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
