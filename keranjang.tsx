import React, { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

// gambar lokal
const laptop = require("../../assets/images/laptop.jpg");
const samsung = require("../../assets/images/smartphone.jpg");
const sony = require("../../assets/images/headphone.jpg");

export default function KeranjangScreen() {
  const [cartItems, setCartItems] = useState([
    { id: "1", name: "Laptop Gaming ASUS ROG", price: 18500000, quantity: 1, image: laptop },
    { id: "2", name: "Smartphone Samsung S23 Ultra", price: 15200000, quantity: 2, image: samsung },
    { id: "3", name: "Headphone Wireless Sony", price: 2500000, quantity: 1, image: sony },
  ]);

  const increment = (id: string) => {
    setCartItems(cartItems.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  };

  const decrement = (id: string) => {
    setCartItems(cartItems.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item));
  };

  const removeItem = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll}>
        {cartItems.map(item => (
          <View key={item.id} style={styles.itemCard}>
            <Image source={item.image} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>Rp {item.price.toLocaleString()}</Text>
              <View style={styles.quantityContainer}>
                <Pressable onPress={() => decrement(item.id)} style={styles.qtyButton}><Text>-</Text></Pressable>
                <Text style={styles.quantity}>{item.quantity}</Text>
                <Pressable onPress={() => increment(item.id)} style={styles.qtyButton}><Text>+</Text></Pressable>
              </View>
              <Pressable onPress={() => removeItem(item.id)}>
                <Text style={styles.remove}>Hapus</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.total}>Total: Rp {totalPrice.toLocaleString()}</Text>
        <Pressable style={styles.checkout}>
          <Text style={styles.checkoutText}>Checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAFAFA" },
  scroll: { padding: 12 },
  itemCard: { flexDirection: "row", backgroundColor: "#fff", borderRadius: 12, marginBottom: 12, padding: 10, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  image: { width: 100, height: 100, borderRadius: 8 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: "700", marginBottom: 4 },
  price: { fontSize: 14, fontWeight: "600", color: "#FF6600", marginBottom: 6 },
  quantityContainer: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  qtyButton: { backgroundColor: "#eee", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  quantity: { marginHorizontal: 12, fontSize: 14 },
  remove: { color: "red", fontWeight: "700" },
  footer: { padding: 12, borderTopWidth: 1, borderColor: "#ddd", backgroundColor: "#fff" },
  total: { fontSize: 16, fontWeight: "700", marginBottom: 12 },
  checkout: { backgroundColor: "#FF6600", paddingVertical: 12, borderRadius: 8, alignItems: "center" },
  checkoutText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
