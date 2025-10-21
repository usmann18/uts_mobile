import React from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function ProfileScreen() {
  const user = {
    name: "Usman Ramdani",
    email: "usman@example.com",
    phone: "081234567890",
    avatar: "https://i.pravatar.cc/150?img=12",
  };

  const menuItems = [
    { id: "1", label: "Daftar Pesanan" },
    { id: "2", label: "Alamat" },
    { id: "3", label: "Voucher" },
    { id: "4", label: "Pengaturan Akun" },
    { id: "5", label: "Bantuan & Support" },
    { id: "6", label: "Logout", danger: true },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <Text style={styles.phone}>{user.phone}</Text>
        <Pressable style={styles.editButton}>
          <Text style={styles.editText}>Edit Profil</Text>
        </Pressable>
      </View>

      {/* Menu */}
      <View style={styles.menu}>
        {menuItems.map((item) => (
          <Pressable
            key={item.id}
            style={[styles.menuItem, item.danger && { backgroundColor: "#FFEAEA" }]}
          >
            <Text style={[styles.menuText, item.danger && { color: "red" }]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAFAFA" },
  header: { alignItems: "center", paddingVertical: 24, backgroundColor: "#fff", marginBottom: 12, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 12 },
  name: { fontSize: 20, fontWeight: "700", marginBottom: 4 },
  email: { fontSize: 14, color: "#555" },
  phone: { fontSize: 14, color: "#555", marginBottom: 12 },
  editButton: { backgroundColor: "#FF6600", paddingVertical: 10, paddingHorizontal: 24, borderRadius: 8 },
  editText: { color: "#fff", fontWeight: "700" },
  menu: { paddingHorizontal: 12 },
  menuItem: { backgroundColor: "#fff", paddingVertical: 16, paddingHorizontal: 12, borderRadius: 8, marginBottom: 10, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  menuText: { fontSize: 16, fontWeight: "600" },
});
