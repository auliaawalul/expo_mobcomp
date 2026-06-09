import React from "react";
import { View, Text, StyleSheet } from "react-native";

function JadwalItem({
  hari,
  matkul,
  jam,
  dosen,
}: {
  hari: string;
  matkul: string;
  jam: string;
  dosen: string;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{matkul}</Text>
      <Text style={styles.subtitle}>{hari}</Text>
      <Text style={styles.subtitle}>{dosen}</Text>
      <Text style={styles.time}>{jam}</Text>
    </View>
  );
}

export default function JadwalContent() {
  return (
    <View>
      <Text style={styles.sectionTitle}>Jadwal Mata Kuliah D4 - TOVIC</Text>

      <JadwalItem
        hari="Senin"
        matkul="Praktikum Pembuatan Miniatur SCADA"
        dosen="Ryan Yudha Aditya, S.ST., M.T."
        jam="14:05 - 16:50 WIB"
      />
      <JadwalItem
        hari="Rabu"
        matkul="Praktikum Mobile Computing"
        dosen="Muhammad Khoirul Hasin, Mustika Kurnia Mayangsari, S.Kom., M.Kom."
        jam="08:00 - 10:35 WIB"
      />
      <JadwalItem
        hari="Kamis"
        matkul="Perancangan dan Simulasi Sistem Kendali"
        dosen="Prof. Dr. Eng. Mohammad Abu Jamiin, S.T., M.T."
        jam="14:05 - 16:50 WIB"
      />
        <JadwalItem
        hari="Jumat"
        matkul="Praktikum Otomasi dan Robotika"
        dosen="Noorman Rinanto, S.T., M.T., Ph.D."
        jam="07:30 - 10:05 WIB"
      />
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
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    fontSize: 15,
    color: "#5d076e",
    marginTop: 4,
  },
  time: {
    fontSize: 15,
    color: "#610796",
    marginTop: 8,
    fontWeight: "700",
  },
});