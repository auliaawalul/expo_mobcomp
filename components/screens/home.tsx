import React from "react";
import { View, Text, StyleSheet } from "react-native";
import ProfileCard from "D:/expo_mobcomp/expo_mobcomp/components/profilecard";
import StatsSection from "D:/expo_mobcomp/expo_mobcomp/components/statssection";

export default function HomeContent() {
  return (
    <View>
      <ProfileCard />
      <StatsSection />

      <Text style={styles.sectionTitle}>Tentang Saya</Text>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          Saya adalah mahasiswa aktif Semester 6 dari Program Studi D4 - Teknik Otomasi Politeknik Perkapalan Negeri Surabaya. Saya dikukuhkan menjadi mahasiswa baru PPNS pada tahun 2023. Saya berasal dari Kabupaten Ponorogo, Jawa Timur dan sekarang tinggal di rumah kost Jalan Gebang Kidul No. 56C, Gebang Putih, Sukolilo, Surabaya.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    marginTop: 25,
    marginHorizontal: 20,
    marginBottom: 10,
  },
  infoBox: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
  },
  infoText: {
    fontSize: 15,
    color: "#111827",
  },
});