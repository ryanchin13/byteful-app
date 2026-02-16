import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Text } from "@/components/Themed";
import Colors from "@/constants/Colors";

// TODO: Replace with algorithm to calculate severity based on expiry, time in fridge, etc.
// For now using hardcoded severity values (0-100, higher = more at risk)
const MOCK_ITEMS = [
  { id: "1", name: "Chicken breast", category: "meat", severity: 15 },
  { id: "2", name: "Milk", category: "dairy", severity: 75 },
  { id: "3", name: "Spinach", category: "vegetables", severity: 90 },
  { id: "4", name: "Apples", category: "fruit", severity: 20 },
  { id: "5", name: "Leftover pasta", category: "highRisk", severity: 95 },
  { id: "6", name: "Orange juice", category: "beverages", severity: 40 },
  { id: "7", name: "Yogurt", category: "dairy", severity: 55 },
  { id: "8", name: "Forgotten leftovers", category: "highRisk", severity: 100 },
];

function getSeverityColor(severity: number): string {
  // Gradient: yellow (low) -> orange (mid) -> red (high)
  if (severity >= 75) return "#dc2626"; // red
  if (severity >= 50) return "#ea580c"; // orange
  return "#ca8a04"; // yellow
}

export default function InventoryScreen() {
  const params = useLocalSearchParams<{ filter?: string }>();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const filter = params.filter;

  const filteredItems = filter
    ? MOCK_ITEMS.filter((i) => i.category === filter)
    : MOCK_ITEMS;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          {filter ? `Inventory: ${filter}` : "Full Inventory"}
        </Text>
      </View>

      <View style={styles.list}>
        {filteredItems.map((item) => {
          const severityColor = getSeverityColor(item.severity);
          return (
            <View
              key={item.id}
              style={[
                styles.itemRow,
                {
                  backgroundColor: colors.text + "08",
                  borderLeftColor: severityColor,
                },
              ]}
            >
              <MaterialCommunityIcons
                name="food"
                size={24}
                color={severityColor}
                style={styles.itemIcon}
              />
              <Text style={[styles.itemName, { color: colors.text }]}>
                {item.name}
              </Text>
              <View
                style={[
                  styles.severityBadge,
                  { backgroundColor: severityColor },
                ]}
              >
                <Text style={styles.severityText}>{item.severity}%</Text>
              </View>
            </View>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
  },
  list: {
    flex: 1,
    padding: 16,
    gap: 8,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 8,
    borderLeftWidth: 4,
  },
  itemIcon: {
    marginRight: 12,
  },
  itemName: {
    flex: 1,
    fontSize: 16,
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  severityText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#fff",
  },
});
