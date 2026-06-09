import React from "react";
import { View, Text, StyleSheet } from "react-native";

function TugasItem({
  title,
  matakuliah,
  deadline,
}: {
  title: string;
  matakuliah: string;
  deadline: string;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.title}>{matakuliah}</Text>
      <Text style={styles.deadline}>Batas Waktu: {deadline}</Text>
    </View>
  );
}

export default function TugasContent() {
  return (
    <View>
      <Text style={styles.sectionTitle}>Daftar Tugas Proyek</Text>

      <TugasItem title="Progres ke-3 Computer Integration Manufacture (CIM)" matakuliah="Praktikum Pembuatan Miniatur SCADA" deadline="28 Maret 2026" />
      <TugasItem title="Praktikum Component & Layouting" matakuliah="Praktikum Mobile Computing" deadline="25 Maret 2026" />
      <TugasItem title="Laporan Kajian Teori Jurnal" matakuliah="Perancangan dan Simulasi Sistem Kendali" deadline="2 April 2026" />
      <TugasItem title="Progres ke-6 2-Wheel Self-Balancing Robot" matakuliah="Praktikum Otomasi dan Robotika" deadline="27 Maret 2026" />
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginTop: 20,
    marginHorizontal: 20,
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginBottom: 10,
    padding: 16,
    borderRadius: 16,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },

  matakuliah: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  deadline: {
    marginTop: 8,
    fontSize: 14,
    color: "#DC2626",
    fontWeight: "bold",
  },
});