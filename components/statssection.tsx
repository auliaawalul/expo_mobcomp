import React from "react";
import { View, Text, StyleSheet } from "react-native";

type StatItemProps = {
  title: string;
  value: string;
};

function StatItem({ title, value }: StatItemProps) {
  return (
    <View style={styles.statItem}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );
}

export default function StatsSection() {
  return (
    <View style={styles.statsContainer}>
      <StatItem title="Semester" value="VI" />
      <StatItem  title="Program Studi" value=" D4 - TO" />
      <StatItem title="Perguruan Tinggi" value="PPNS" />
    </View>
  );
}

const styles = StyleSheet.create({
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginTop: 20,
    alignItems: "center",
  },
  statItem: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    marginHorizontal: 5,
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: "center",
    elevation: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#610796",
  },
  statTitle: {
    fontSize: 12,
    color: "#171718",
    marginTop: 6,
  },
});