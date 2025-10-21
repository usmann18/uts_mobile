import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text } from "react-native";

// gambar lokal
const elektronik = require("../../assets/images/elektronik.jpg");
const fashionPria = require("../../assets/images/fashion_pria.jpg");
const fashionWanita = require("../../assets/images/fashion_wanita.jpg");
const olahraga = require("../../assets/images/olahraga.jpg");
const atk = require("../../assets/images/atk.jpg");
const gaming = require("../../assets/images/gaming.jpg");
const aksesoris = require("../../assets/images/aksesoris.jpg");
const jamtangan = require("../../assets/images/jam_tangan.jpg");
const kameraa = require("../../assets/images/kameraa.jpg");
const sepatu = require("../../assets/images/sepatu.jpg");
const tas = require("../../assets/images/tas.jpg");
const alat = require("../../assets/images/alat.jpg");

interface Category {
  name: string;
  image: any;
  route: "/(tabs)/kategori" | "/(tabs)/keranjang" | "/(tabs)/profile"; // contoh rute valid
}

export default function KategoriScreen() {
  const router = useRouter();

  const categories: Category[] = [
    { name: "Elektronik", image: elektronik, route: "/(tabs)/kategori" },
    { name: "Fashion Pria", image: fashionPria, route: "/(tabs)/kategori" },
    { name: "Fashion Wanita", image: fashionWanita, route: "/(tabs)/kategori" },
    { name: "Olahraga", image: olahraga, route: "/(tabs)/kategori" },
    { name: "atk", image: atk, route: "/(tabs)/kategori" },
    { name: "gaming", image: gaming, route: "/(tabs)/kategori" },
    { name: "aksesoris", image: aksesoris, route: "/(tabs)/kategori" },
    { name: "jam tagan", image: jamtangan, route: "/(tabs)/kategori" },
    { name: "kameraa", image: kameraa, route: "/(tabs)/kategori" },
    { name: "sepatu", image: sepatu, route: "/(tabs)/kategori" },
    { name: "tas", image: tas, route: "/(tabs)/kategori" },
    { name: "alat", image: alat, route: "/(tabs)/kategori" },

  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {categories.map((item, index) => (
        <Pressable
          key={index}
          style={styles.card}
          onPress={() => router.push(item.route)} // aman TypeScript
        >
          <Image source={item.image} style={styles.image} />
          <Text style={styles.text}>{item.name}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    marginBottom: 16,
    backgroundColor: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 100,
    resizeMode: "cover",
  },
  text: {
    padding: 8,
    fontSize: 16,
    fontWeight: "bold",
  },
});
