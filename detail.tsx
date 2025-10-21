import React, { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

// gambar lokal (sesuaikan path)
const laptop = require("../../assets/images/laptop.jpg");

export default function DetailScreen() {
  const [quantity, setQuantity] = useState(1);

  const product = {
    name: "Laptop ASUS",
    price: 18500000,
    image: laptop, // pakai gambar lokal
    desc: "🔥 DIJUAL: MONSTER PERFORMA! ASUS ROG Strix SCAR 18 - Spesifikasi DEWA untuk Gaming & Produktivitas Maksimal! Para gamer serius dan profesional kreatif, persiapkan diri Anda untuk merasakan kekuatan komputasi tanpa batas.",
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={product.image} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>Rp {product.price.toLocaleString()}</Text>

        {/* Quantity */}
        <View style={styles.qtyContainer}>
          <Pressable onPress={() => setQuantity(Math.max(1, quantity - 1))} style={styles.qtyBtn}>
            <Text style={styles.qtyBtnText}>-</Text>
          </Pressable>
          <Text style={styles.qtyText}>{quantity}</Text>
          <Pressable onPress={() => setQuantity(quantity + 1)} style={styles.qtyBtn}>
            <Text style={styles.qtyBtnText}>+</Text>
          </Pressable>
        </View>

        {/* Tambah ke keranjang */}
        <Pressable
          style={styles.buttonCart}
          onPress={() => alert(`${product.name} ditambahkan ke keranjang!`)}
        >
          <Text style={styles.buttonText}>Tambah ke Keranjang</Text>
        </Pressable>

        {/* Deskripsi */}
        <Text style={styles.desc}>{product.desc}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAFAFA" },
  image: { width: "100%", height: 300, borderRadius: 8 },
  info: { padding: 16 },
  name: { fontSize: 22, fontWeight: "700", marginBottom: 8 },
  price: { fontSize: 18, fontWeight: "700", color: "#FF6600", marginBottom: 12 },
  qtyContainer: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  qtyBtn: { backgroundColor: "#eee", paddingHorizontal: 14, paddingVertical: 6, borderRadius: 4 },
  qtyBtnText: { fontSize: 18, fontWeight: "700" },
  qtyText: { marginHorizontal: 12, fontSize: 16 },
  buttonCart: { backgroundColor: "#FF6600", paddingVertical: 12, borderRadius: 8, alignItems: "center", marginBottom: 16 },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  desc: { fontSize: 14, color: "#333", lineHeight: 20 },
});
