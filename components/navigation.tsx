import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from "react-native";

type MenuKey = "home" | "jadwal" | "tugas" | "pengaturan";

type NavigationDrawerProps = {
  visible: boolean;
  selectedMenu: MenuKey;
  onClose: () => void;
  onSelectMenu: (menu: MenuKey) => void;
};

type DrawerItemProps = {
  title: string;
  active?: boolean;
  onPress: () => void;
};

function DrawerItem({ title, active = false, onPress }: DrawerItemProps) {
  return (
    <TouchableOpacity
      style={[styles.drawerItem, active && styles.drawerItemActive]}
      onPress={onPress}
    >
      <Text style={[styles.drawerItemText, active && styles.drawerItemTextActive]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

export default function NavigationDrawer({
  visible,
  selectedMenu,
  onClose,
  onSelectMenu,
}: NavigationDrawerProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />

        <View style={styles.drawer}>
          <Text style={styles.drawerTitle}>Bar Navigasi Menu</Text>

          <DrawerItem
            title="Beranda Profil"
            active={selectedMenu === "home"}
            onPress={() => onSelectMenu("home")}
          />
          <DrawerItem
            title="Jadwal Mata Kuliah"
            active={selectedMenu === "jadwal"}
            onPress={() => onSelectMenu("jadwal")}
          />
          <DrawerItem
            title="Tugas Proyek"
            active={selectedMenu === "tugas"}
            onPress={() => onSelectMenu("tugas")}
          />
          <DrawerItem
            title="Pengaturan"
            active={selectedMenu === "pengaturan"}
            onPress={() => onSelectMenu("pengaturan")}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  backdrop: {
    flex: 1,
  },
  drawer: {
    width: 250,
    backgroundColor: "#e7a1d8",
    paddingTop: 60,
    paddingHorizontal: 20,
    elevation: 10,
  },
  drawerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 20,
  },
  drawerItem: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  drawerItemActive: {
    backgroundColor: "#DBEAFE",
  },
  drawerItemText: {
    fontSize: 16,
    color: "#374151",
    fontWeight: "500",
  },
  drawerItemTextActive: {
    color: "#2563EB",
    fontWeight: "700",
  },
});