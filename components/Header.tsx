import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";

type HeaderProps = {
  title: string;
  onMenuPress: () => void;
};

export default function Header({ title, onMenuPress }: HeaderProps) {
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
        <Text style={styles.menuIcon}>☰</Text>
      </TouchableOpacity>

      <Text style={styles.headerTitle}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#610796",
    paddingTop: Platform.OS === "android" ? 15 : 10,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    flexDirection: "row",
    alignItems: "center",
  },
  menuButton: {
    marginRight: 14,
    padding: 4,
  },
  menuIcon: {
    fontSize: 26,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },
});