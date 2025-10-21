import { FontAwesome5, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

// path lokal diperbaiki (naik 2 level dari app/tabs)
const banner1 = require("../../assets/images/banner1.jpg");
const banner2 = require("../../assets/images/banner2.jpg");

const laptop = require("../../assets/images/laptop.jpg");
const smartphone = require("../../assets/images/smartphone.jpg");
const headphone = require("../../assets/images/headphone.jpg");
const smartwatch = require("../../assets/images/smartwatch.jpg");
const kamera = require("../../assets/images/kamera.jpg");
const printer = require("../../assets/images/printer.jpg");
const mouse = require("../../assets/images/mousee.jpg");
const keyboard = require("../../assets/images/keyboard.jpg");
const speaker = require("../../assets/images/jbl.jpg");
const monitor = require("../../assets/images/monitor.jpg");

export default function HomeScreen() {
  const router = useRouter();

  const features = [
    { id: "1", name: "Pulsa", icon: <Ionicons name="phone-portrait" size={24} color="#FF6600" /> },
    { id: "2", name: "ShopeeFood", icon: <MaterialCommunityIcons name="food-fork-drink" size={24} color="#FF6600" /> },
    { id: "3", name: "Shopee Games", icon: <FontAwesome5 name="gamepad" size={24} color="#FF6600" /> },
    { id: "4", name: "Saldo", icon: <Ionicons name="wallet" size={24} color="#FF6600" /> },
    { id: "5", name: "Scan", icon: <Ionicons name="qr-code" size={24} color="#FF6600" /> },
    { id: "6", name: "ShopeePay", icon: <Ionicons name="card" size={24} color="#FF6600" /> },
  ];

  const promoProducts = [
    { id: "1", name: "Laptop Gaming ASUS ROG", price: "Rp 18.500.000", image: laptop },
    { id: "2", name: "Smartphone Samsung S23 Ultra", price: "Rp 15.200.000", image: smartphone },
    { id: "3", name: "Headphone Wireless Sony", price: "Rp 2.500.000", image: headphone },
    { id: "4", name: "Smartwatch Xiaomi", price: "Rp 1.200.000", image: smartwatch },
    { id: "5", name: "Kamera Canon EOS M50", price: "Rp 9.500.000", image: kamera },
    { id: "6", name: "Printer HP LaserJet", price: "Rp 2.800.000", image: printer },
    { id: "7", name: "Mouse Logitech", price: "Rp 350.000", image: mouse },
    { id: "8", name: "Keyboard Mechanical", price: "Rp 1.100.000", image: keyboard },
    { id: "9", name: "Speaker JBL", price: "Rp 750.000", image: speaker },
    { id: "10", name: "Monitor LG 24inch", price: "Rp 2.400.000", image: monitor },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999" style={{ marginRight: 8 }} />
          <TextInput placeholder="Cari produk, brand, atau toko" style={styles.searchInput} />
        </View>
        <Pressable style={styles.chatIcon}>
          <Ionicons name="chatbubble-ellipses" size={24} color="#FF6600" />
        </Pressable>
      </View>

      {/* Banner */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bannerContainer}>
        <Image source={banner1} style={styles.banner} />
        <Image source={banner2} style={styles.banner} />
      </ScrollView>

      {/* Fitur Cepat */}
      <View style={styles.featuresContainer}>
        {features.map((item) => (
          <Pressable key={item.id} style={styles.featureCard}>
            {item.icon}
            <Text style={styles.featureText}>{item.name}</Text>
          </Pressable>
        ))}
      </View>

      {/* Promo Produk */}
      <Text style={styles.sectionHeader}>🔥 Promo Produk</Text>
      {promoProducts.map((item) => (
        <View key={item.id} style={styles.productCard}>
          <Image source={item.image} style={styles.productImage} />
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.productPrice}>{item.price}</Text>
          <Pressable style={styles.buttonDetail} onPress={() => router.push(`/detail?id=${item.id}`)}>
            <Text style={styles.buttonText}>Detail Produk</Text>
          </Pressable>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAFAFA", padding: 12 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  searchContainer: { flex: 1, flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 8, paddingHorizontal: 10, height: 40, borderWidth: 1, borderColor: "#ddd" },
  searchInput: { flex: 1, fontSize: 14 },
  chatIcon: { marginLeft: 12 },
  bannerContainer: { marginVertical: 12 },
  banner: { width: 300, height: 120, borderRadius: 8, marginRight: 12 },
  featuresContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginBottom: 16 },
  featureCard: { width: "30%", backgroundColor: "#fff", borderRadius: 8, padding: 12, alignItems: "center", marginBottom: 12, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  featureText: { marginTop: 6, fontSize: 12, fontWeight: "600", textAlign: "center" },
  sectionHeader: { fontSize: 18, fontWeight: "700", color: "#000", marginBottom: 12 },
  productCard: { backgroundColor: "#fff", borderRadius: 12, marginBottom: 16, padding: 10, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  productImage: { width: "100%", height: 150, borderRadius: 8 },
  productName: { fontSize: 14, fontWeight: "600", marginTop: 8 },
  productPrice: { fontSize: 14, fontWeight: "700", color: "#FF6600", marginTop: 4 },
  buttonDetail: { marginTop: 8, backgroundColor: "#FF6600", paddingVertical: 6, borderRadius: 6, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 12 },
});
