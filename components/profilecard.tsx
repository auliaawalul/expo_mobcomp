import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

export default function ProfileCard() {
  return (
    <View style={styles.card}>
      <Image
        source={require("D:/expo_mobcomp/expo_mobcomp/assets/images/WhatsApp Image 2026-03-13 at 03.03.09.jpeg")}
        style={styles.avatar}
      />
      <Text style={styles.name}>Aulia Awalul Rizky Tetuka Aji</Text>
      <Text style={styles.info}>NRP 0923040062</Text>
      <Text style={styles.info}>Kelas D4 - TOVIC</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#d3c15b",
    marginHorizontal: 20,
    marginTop: -10,
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    elevation: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 12,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
  },
  info: {
    fontSize: 15,
    color: "#111827",
    fontWeight: "bold",
    marginTop: 4,
  },
});