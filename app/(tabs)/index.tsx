import React, { useState } from "react";
import { StyleSheet, StatusBar, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "D:/expo_mobcomp/expo_mobcomp/components/Header";
import NavigationDrawer from "D:/expo_mobcomp/expo_mobcomp/components/navigation";
import HomeContent from "D:/expo_mobcomp/expo_mobcomp/components/screens/home";
import JadwalContent from "D:/expo_mobcomp/expo_mobcomp/components/screens/jadwal";
import TugasContent from "D:/expo_mobcomp/expo_mobcomp/components/screens/tugas";
import PengaturanContent from "D:/expo_mobcomp/expo_mobcomp/components/screens/setelan";

type MenuKey = "home" | "jadwal" | "tugas" | "pengaturan";

export default function HomeScreen() {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState<MenuKey>("home");

  const handleSelectMenu = (menu: MenuKey) => {
    setSelectedMenu(menu);
    setDrawerVisible(false);
  };

  const renderContent = () => {
    switch (selectedMenu) {
      case "jadwal":
        return <JadwalContent />;
      case "tugas":
        return <TugasContent />;
      case "pengaturan":
        return <PengaturanContent />;
      case "home":
      default:
        return <HomeContent />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#610796"
        translucent={false}
      />

      <Header title="Kartu Profil Mahasiswa" onMenuPress={() => setDrawerVisible(true)} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {renderContent()}
      </ScrollView>

      <NavigationDrawer
        visible={drawerVisible}
        selectedMenu={selectedMenu}
        onClose={() => setDrawerVisible(false)}
        onSelectMenu={handleSelectMenu}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e7a1d8",
  },
  scrollContent: {
    paddingBottom: 30,
  },
});