import { Feather, Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: "#FF6600" }, // Oranye Shopee
        headerTintColor: "#fff",
        tabBarActiveTintColor: "#FF6600",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: { backgroundColor: "#fff", borderTopColor: "#ddd", height: 60 },
        tabBarLabelStyle: { fontSize: 12, fontWeight: "600", marginBottom: 4 },
      }}
    >
      {/* Home */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Beranda",
          tabBarLabel: "Home",
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
        }}
      />

      {/* Detail */}
      <Tabs.Screen
        name="detail"  // ini nama file /detail.tsx
        options={{
          title: "Detail",
          tabBarLabel: "Detail",
          tabBarIcon: ({ color, size }) => <Feather name="info" size={size} color={color} />,
        }}
/>


      {/* Kategori */}
      <Tabs.Screen
        name="kategori"
        options={{
          title: "Kategori",
          tabBarLabel: "Kategori",
          tabBarIcon: ({ color, size }) => <Feather name="grid" size={size} color={color} />,
        }}
      />

      {/* Keranjang */}
      <Tabs.Screen
        name="keranjang"
        options={{
          title: "Keranjang",
          tabBarLabel: "Keranjang",
          tabBarIcon: ({ color, size }) => <Feather name="shopping-cart" size={size} color={color} />,
        }}
      />

      {/* Profil */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          tabBarLabel: "Profil",
          tabBarIcon: ({ color, size }) => <Feather name="user" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
