import React from "react";
import { View, Text, StyleSheet } from "react-native";

function SettingItem({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

export default function PengaturanContent() {
  return (
    <View>
      <Text style={styles.sectionTitle}>Daftar Pengaturan</Text>

      <SettingItem
        title="Kelola Akun"
        subtitle="Kelola dan ubah informasi akun mahasiswa PPNS"
      />
      <SettingItem
        title="Informasi Akademik"
        subtitle="Layanan informasi dan pengumuman resmi dari kemahasiswaan PPNS"
      />
      <SettingItem
        title="Notifikasi"
        subtitle="Setel fitur notifikasi kartu profil mahasiswa PPNS"
      />
      <SettingItem
        title="Tema"
        subtitle="Ubah latar belakang warna tema tampilan kartu profil mahasiswa"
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
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#610796",
  },
});