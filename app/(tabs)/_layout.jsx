import React from "react";
import { Tabs } from "expo-router";
import { PaperProvider } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

export default function TabLayout() {
  // Langsung return <Tabs>, jangan dibungkus apa-apa lagi
  return (
    <PaperProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#8BC34A",
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => <Icon name="home" color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="riwayat"
          options={{
            title: "Riwayat",
            tabBarIcon: ({ color, size }) => <Icon name="history" color={color} size={size} />,
          }}
        />
      </Tabs>
    </PaperProvider>
  );
}
