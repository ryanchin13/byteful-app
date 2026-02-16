import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Keyboard,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Text } from "@/components/Themed";
import Colors from "@/constants/Colors";

// Mock data for all available stat bubbles
const ALL_STATS = [
  { id: "calories", label: "Calories", value: 72 },
  { id: "protein", label: "Protein", value: 58 },
  { id: "water", label: "Water", value: 85 },
  { id: "exercise", label: "Exercise", value: 41 },
  { id: "sleep", label: "Sleep", value: 65 },
  { id: "vegetables", label: "Veggies", value: 52 },
];

// Mock inventory counts by category
const INVENTORY_COUNTS = {
  meat: 5,
  vegetables: 12,
  fruit: 8,
  beverages: 6,
  highRisk: 3,
};

// Helper function to get gradient colors based on value
function getGradientColors(value: number): [string, string] {
  // Red for low (0%), Yellow for mid (50%), Green for high (100%)
  if (value <= 33) {
    // Red gradient - lighter to ensure contrast
    return ["#fee2e2", "#fca5a5"];
  } else if (value <= 66) {
    // Yellow gradient - lighter to ensure contrast
    return ["#fef3c7", "#fcd34d"];
  } else {
    // Green gradient - lighter to ensure contrast
    return ["#dcfce7", "#86efac"];
  }
}

function StatBubble({
  stat,
  onRemove,
  editMode,
  onEditModeStart,
}: {
  stat: (typeof ALL_STATS)[0];
  onRemove: () => void;
  editMode: boolean;
  onEditModeStart: () => void;
}) {
  const [isPressed, setIsPressed] = useState(false);
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const [gradientStart, gradientEnd] = getGradientColors(stat.value);

  const handleLongPress = () => {
    onEditModeStart();
  };

  return (
    <View style={styles.statBubbleContainer}>
      <Pressable
        onLongPress={handleLongPress}
        onPressIn={() => setIsPressed(true)}
        onPressOut={() => setIsPressed(false)}
        style={[
          styles.circleOuter,
          { opacity: isPressed ? 0.8 : 1 },
          { borderColor: colors.text + "40" },
        ]}
      >
        <LinearGradient
          colors={[gradientStart, gradientEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[
            styles.circleFill,
            {
              height: `${stat.value}%`,
            },
          ]}
        />
        <View style={styles.circleInner}>
          <Text style={[styles.circleText, { color: colors.text }]}>
            {stat.value}
          </Text>
        </View>
      </Pressable>

      {editMode && (
        <Pressable
          style={[
            styles.removeBubble,
            { backgroundColor: "#dc2626" },
          ]}
          onPress={onRemove}
        >
          <Ionicons name="close" size={14} color="#fff" />
        </Pressable>
      )}

      <Text style={[styles.bubbleLabel, { color: colors.text }]}>
        {stat.label}
      </Text>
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
  const [aiInput, setAiInput] = useState("");
  const [visibleStatIds, setVisibleStatIds] = useState(
    ALL_STATS.slice(0, 4).map((s) => s.id)
  );
  const [modalVisible, setModalVisible] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const goToInventory = (filter?: string) => {
    router.push({
      pathname: "/(tabs)/inventory",
      params: filter ? { filter } : {},
    });
  };

  const handleSubmit = () => {
    Keyboard.dismiss();
    // AI prompt logic will go here
    setAiInput("");
  };

  const toggleStatVisibility = (statId: string) => {
    setVisibleStatIds((prev) =>
      prev.includes(statId)
        ? prev.filter((id) => id !== statId)
        : [...prev, statId]
    );
  };

  const removeStatBubble = (statId: string) => {
    setVisibleStatIds((prev) => prev.filter((id) => id !== statId));
  };

  const visibleStats = ALL_STATS.filter((stat) =>
    visibleStatIds.includes(stat.id)
  );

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
        <View style={styles.statsSectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            This Week
          </Text>
          <Pressable
            style={({ pressed }) => [
              styles.plusButton,
              { opacity: pressed ? 0.6 : 1 },
            ]}
            onPress={() => setModalVisible(true)}
          >
            <Ionicons name="add" size={24} color={colors.tint} />
          </Pressable>
        </View>

        <Pressable
          style={styles.statsRowContainer}
          onPress={() => editMode && setEditMode(false)}
        >
          <View style={styles.statsRow}>
            {visibleStats.map((stat) => (
              <StatBubble
                key={stat.id}
                stat={stat}
                onRemove={() => removeStatBubble(stat.id)}
                editMode={editMode}
                onEditModeStart={() => setEditMode(true)}
              />
            ))}
          </View>
        </Pressable>

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={[styles.modalOverlay, { backgroundColor: colors.text + "40" }]}>
            <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
              <View style={styles.modalHeader}>
                <Text style={[styles.modalTitle, { color: colors.text }]}>
                  Select Metrics
                </Text>
                <Pressable onPress={() => setModalVisible(false)}>
                  <Ionicons name="close" size={24} color={colors.text} />
                </Pressable>
              </View>

              <ScrollView style={styles.modalScroll}>
                {ALL_STATS.map((stat) => (
                  <Pressable
                    key={stat.id}
                    style={[
                      styles.modalOption,
                      {
                        backgroundColor: visibleStatIds.includes(stat.id)
                          ? colors.tint + "20"
                          : "transparent",
                      },
                    ]}
                    onPress={() => toggleStatVisibility(stat.id)}
                  >
                    <Text style={[styles.modalOptionText, { color: colors.text }]}>
                      {stat.label}
                    </Text>
                    {visibleStatIds.includes(stat.id) && (
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color={colors.tint}
                      />
                    )}
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>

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
            <TextInput
              style={[styles.aiInput, { color: colors.text }]}
              placeholder="Ask for meal ideas, inventory help, or health tips..."
              placeholderTextColor={colors.text + "99"}
              value={aiInput}
              onChangeText={setAiInput}
              onSubmitEditing={handleSubmit}
              returnKeyType="send"
            />
            <Pressable
              style={[styles.submitButton, { backgroundColor: colors.tint }]}
              onPress={handleSubmit}
            >
              <MaterialCommunityIcons
                name="pizza"
                size={20}
                color="#fff"
                style={{ transform: [{ rotate: "-90deg" }] }}
              />
            </Pressable>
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
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  statsSectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  plusButton: {
    padding: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  statsRowContainer: {
    flex: 1,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    gap: 12,
    marginBottom: 24,
    flexWrap: "wrap",
  },
  statBubbleContainer: {
    alignItems: "center",
    width: "22%",
    minWidth: 70,
    position: "relative",
  },
  circleOuter: {
    width: 64,
    height: 64,
    borderRadius: 32,
    overflow: "hidden",
    backgroundColor: "rgba(0,0,0,0.08)",
    justifyContent: "flex-end",
    borderWidth: 2,
    marginBottom: 8,
    borderColor: "rgb(255, 255, 255)",
  },
  circleFill: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    minHeight: 2,
    width: "100%",
  },
  circleInner: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  circleText: {
    fontSize: 16,
    fontWeight: "bold",
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  bubbleLabel: {
    fontSize: 12,
    fontWeight: "500",
    textAlign: "center",
  },
  removeBubble: {
    position: "absolute",
    top: -8,
    right: -8,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "80%",
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  modalScroll: {
    maxHeight: "100%",
  },
  modalOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  modalOptionText: {
    fontSize: 16,
    fontWeight: "500",
  },
  inventorySection: {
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
    color: "#000000",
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
  aiInput: {
    flex: 1,
    fontSize: 14,
    padding: 0,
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
