import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Text } from "@/components/Themed";
import Colors from "@/constants/Colors";

// Mock data for stats (percentage 0-100)
const STATS = [72, 58, 85, 41];

// Mock inventory counts by category
const INVENTORY_COUNTS = {
  meat: 5,
  vegetables: 12,
  fruit: 8,
  beverages: 6,
  highRisk: 3,
};

function ProgressCircle({ value, color }: { value: number; color: string }) {
  return (
    <View style={styles.circleOuter}>
      <View
        style={[
          styles.circleFill,
          {
            height: `${value}%`,
            backgroundColor: color,
          },
        ]}
      />
      <View style={styles.circleInner}>
        <Text style={styles.circleText}>{value}</Text>
      </View>
    </View>
  );
}

function FoodCategoryIcon({
  icon,
  count,
  isHighRisk,
  onPress,
}: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  count: number;
  isHighRisk?: boolean;
  onPress: () => void;
}) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  return (
    <Pressable
      style={[styles.foodIconWrapper, { backgroundColor: colors.background }]}
      onPress={onPress}
    >
      <View
        style={[
          styles.countBubble,
          { backgroundColor: isHighRisk ? "#dc2626" : colors.tint },
        ]}
      >
        <Text style={styles.countText}>{count}</Text>
      </View>
      <View
        style={[styles.foodIconContainer, { borderColor: colors.text + "30" }]}
      >
        <MaterialCommunityIcons name={icon} size={36} color={colors.text} />
      </View>
    </Pressable>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const goToInventory = (filter?: string) => {
    router.push({
      pathname: "/(tabs)/inventory",
      params: filter ? { filter } : {},
    });
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            This Week
          </Text>
          <View style={styles.statsRow}>
            {STATS.map((value, i) => (
              <ProgressCircle key={i} value={value} color={colors.tint} />
            ))}
          </View>
        </View>

        <View
          style={[styles.inventorySection, { borderColor: colors.text + "20" }]}
        >
          <View style={styles.inventoryHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Fridge & Freezer
            </Text>
            <Pressable
              style={({ pressed }) => [
                styles.chevronButton,
                { opacity: pressed ? 0.6 : 1 },
              ]}
              onPress={() => goToInventory()}
            >
              <Ionicons name="chevron-forward" size={24} color={colors.tint} />
            </Pressable>
          </View>
          <View style={styles.foodIconsGrid}>
            <FoodCategoryIcon
              icon="food-drumstick"
              count={INVENTORY_COUNTS.meat}
              onPress={() => goToInventory("meat")}
            />
            <FoodCategoryIcon
              icon="carrot"
              count={INVENTORY_COUNTS.vegetables}
              onPress={() => goToInventory("vegetables")}
            />
            <FoodCategoryIcon
              icon="food-apple"
              count={INVENTORY_COUNTS.fruit}
              onPress={() => goToInventory("fruit")}
            />
            <FoodCategoryIcon
              icon="cup"
              count={INVENTORY_COUNTS.beverages}
              onPress={() => goToInventory("beverages")}
            />
            <FoodCategoryIcon
              icon="emoticon-sad"
              count={INVENTORY_COUNTS.highRisk}
              isHighRisk
              onPress={() => goToInventory("highRisk")}
            />
          </View>
        </View>

        <View style={[styles.aiSection, { borderColor: colors.text + "20" }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            AI Cookbook
          </Text>
          <View
            style={[styles.aiInputBar, { backgroundColor: colors.text + "15" }]}
          >
            <Text style={[styles.aiPlaceholder, { color: colors.text + "99" }]}>
              Ask for meal ideas, inventory help, or health tips...
            </Text>
            <View
              style={[styles.submitButton, { backgroundColor: colors.tint }]}
            >
              <MaterialCommunityIcons
                name="food"
                size={20}
                color="#fff"
                style={{ transform: [{ rotate: "-45deg" }] }}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  statsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    gap: 12,
  },
  circleOuter: {
    width: 64,
    height: 64,
    borderRadius: 32,
    overflow: "hidden",
    backgroundColor: "rgba(0,0,0,0.08)",
    justifyContent: "flex-end",
  },
  circleFill: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    minHeight: 2,
  },
  circleInner: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  circleText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  inventorySection: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 24,
  },
  inventoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  chevronButton: {
    padding: 4,
    alignSelf: "flex-end",
  },
  foodIconsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  foodIconWrapper: {
    width: "18%",
    minWidth: 60,
    alignItems: "center",
  },
  countBubble: {
    position: "absolute",
    top: -4,
    right: 8,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  countText: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#fff",
  },
  foodIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  aiSection: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  aiInputBar: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  aiPlaceholder: {
    flex: 1,
    fontSize: 14,
  },
  submitButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
});
