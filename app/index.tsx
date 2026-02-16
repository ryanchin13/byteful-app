import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Text } from "@/components/Themed";
import Colors from "@/constants/Colors";

const FOOD_PUNS = [
  "Lettuce turnip the beet!",
  "You're one in a melon!",
  "Don't go bacon my heart!",
  "I'm rooting for you!",
  "Olive you so much!",
  "You're the apple of my eye!",
  "That's a-maize-ing!",
  "I'm soy into you!",
];

export default function SignInScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const [punIndex, setPunIndex] = useState(0);
  const [fadeAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    const interval = setInterval(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        setPunIndex((i) => (i + 1) % FOOD_PUNS.length);
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }).start();
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [fadeAnim]);

  const handleSignIn = () => {
    router.replace("/(tabs)");
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Byteful</Text>

        <View style={styles.dividerContainer}>
          <View
            style={[styles.dividerLine, { backgroundColor: colors.text }]}
          />
          <View
            style={[styles.knifeIcon, { backgroundColor: colors.background }]}
          >
            <Ionicons
              name="restaurant"
              size={24}
              color={colors.text}
              style={styles.knife}
            />
          </View>
          <View
            style={[styles.dividerLine, { backgroundColor: colors.text }]}
          />
        </View>

        <View style={styles.buttonGroup}>
          <Pressable
            style={({ pressed }) => [
              styles.signInButton,
              { backgroundColor: colors.tint, opacity: pressed ? 0.8 : 1 },
            ]}
            onPress={handleSignIn}
          >
            <Ionicons name="logo-google" size={20} color="#fff" />
            <Text style={styles.buttonText}>Continue with Gmail</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.signInButton,
              { backgroundColor: colors.text, opacity: pressed ? 0.8 : 1 },
            ]}
            onPress={handleSignIn}
          >
            <Ionicons name="logo-apple" size={20} color={colors.background} />
            <Text style={[styles.buttonText, { color: colors.background }]}>
              Continue with Apple
            </Text>
          </Pressable>
        </View>

        <Animated.View style={[styles.punsContainer, { opacity: fadeAnim }]}>
          <Text
            style={[styles.punText, { color: colors.text }]}
            numberOfLines={1}
          >
            {FOOD_PUNS[punIndex]}
          </Text>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: 100,
  },
  content: {
    alignItems: "center",
    width: "100%",
    maxWidth: 320,
  },
  title: {
    fontSize: 42,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "80%",
    marginTop: 24,
    marginBottom: 40,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  knifeIcon: {
    paddingHorizontal: 12,
  },
  knife: {
    transform: [{ rotate: "-90deg" }],
  },
  buttonGroup: {
    width: "100%",
    gap: 12,
  },
  signInButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 10,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  punsContainer: {
    marginTop: 60,
    paddingHorizontal: 20,
    minHeight: 24,
  },
  punText: {
    fontSize: 14,
    fontStyle: "italic",
    textAlign: "center",
  },
});
