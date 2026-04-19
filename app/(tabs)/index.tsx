import { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const [goalInput, setGoalInput] = useState("2500");
  const [drinkInput, setDrinkInput] = useState("250");
  const [water, setWater] = useState(0);

  const goal = Number(goalInput) || 0;
  const drinkAmount = Number(drinkInput) || 0;
  const progress = goal > 0 ? Math.min((water / goal) * 100, 100) : 0;
  const remaining = Math.max(goal - water, 0);
  const isGoalReached = goal > 0 && water >= goal;

  const hydrationStatus = useMemo(() => {
    if (goal <= 0) return "Set your daily goal";
    if (progress >= 100) return "Goal completed";
    if (progress >= 75) return "Almost there";
    if (progress >= 40) return "Good progress";
    return "Keep drinking";
  }, [goal, progress]);

  const handleAddWater = (amount?: number) => {
    const value = amount ?? drinkAmount;
    if (value > 0) {
      setWater((prev) => prev + value);
    }
  };

  const handleReset = () => {
    setWater(0);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.brand}>BZREH TRACKING APP</Text>
            <Text style={styles.headerTitle}>Water Reminder</Text>
            <Text style={styles.headerSubtitle}>
              Build a better hydration habit, one glass at a time.
            </Text>
          </View>

          <View style={styles.heroCard}>
            <View style={styles.heroTopRow}>
              <View style={styles.glassCircle}>
                <Text style={styles.glassEmoji}>🥛</Text>
              </View>

              <View style={styles.heroBadge}>
                <Text style={styles.heroBadgeText}>{hydrationStatus}</Text>
              </View>
            </View>

            <Text style={styles.heroTitle}>Add a glass of water</Text>
            <Text style={styles.heroSubtitle}>
              Track your daily intake and stay consistent throughout the day.
            </Text>

            <Text style={styles.mainAmount}>{water} ml</Text>
            <Text style={styles.goalLine}>
              {goal > 0
                ? `${Math.round(progress)}% of ${goal} ml completed`
                : "Enter your target to begin"}
            </Text>

            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>

            <View style={styles.quickAddRow}>
              <TouchableOpacity
                style={styles.quickAddButton}
                onPress={() => handleAddWater(100)}
              >
                <Text style={styles.quickAddText}>+100</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.quickAddButton}
                onPress={() => handleAddWater(250)}
              >
                <Text style={styles.quickAddText}>+250</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.quickAddButton}
                onPress={() => handleAddWater(500)}
              >
                <Text style={styles.quickAddText}>+500</Text>
              </TouchableOpacity>
            </View>
          </View>

          {isGoalReached && (
            <View style={styles.successCard}>
              <Text style={styles.successEmoji}>🎉</Text>
              <Text style={styles.successTitle}>Congrats!</Text>
              <Text style={styles.successText}>
                You reached your daily hydration goal today. Keep it up!
              </Text>
            </View>
          )}

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Remaining</Text>
              <Text style={styles.statValue}>{remaining} ml</Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Custom Drink</Text>
              <Text style={styles.statValue}>{drinkAmount || 0} ml</Text>
            </View>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.sectionTitle}>Today’s Settings</Text>

            <Text style={styles.label}>Daily Goal (ml)</Text>
            <TextInput
              style={styles.input}
              value={goalInput}
              onChangeText={setGoalInput}
              keyboardType="numeric"
              placeholder="Example: 2500"
              placeholderTextColor="#7c8aa5"
            />

            <Text style={styles.label}>Custom Add Amount (ml)</Text>
            <TextInput
              style={styles.input}
              value={drinkInput}
              onChangeText={setDrinkInput}
              keyboardType="numeric"
              placeholder="Example: 250"
              placeholderTextColor="#7c8aa5"
            />

            <TouchableOpacity
              style={styles.addButton}
              onPress={() => handleAddWater()}
            >
              <Text style={styles.addButtonText}>+ Add Water</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
              <Text style={styles.resetButtonText}>Reset Progress</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.tipCard}>
            <Text style={styles.tipTitle}>Hydration Tip</Text>
            <Text style={styles.tipText}>
              Try drinking one glass after waking up, one with meals, and one
              after training to hit your target more easily.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#07111f",
  },
  flex: {
    flex: 1,
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginTop: 10,
    marginBottom: 20,
  },
  brand: {
    color: "#38bdf8",
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 8,
  },
  headerSubtitle: {
    color: "#94a3b8",
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 330,
  },
  heroCard: {
    backgroundColor: "#0d1b2d",
    borderRadius: 28,
    padding: 22,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#19314d",
  },
  heroTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  glassCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#112840",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#27507c",
  },
  glassEmoji: {
    fontSize: 34,
  },
  heroBadge: {
    backgroundColor: "#123252",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#27507c",
  },
  heroBadgeText: {
    color: "#7dd3fc",
    fontWeight: "700",
    fontSize: 13,
  },
  heroTitle: {
    color: "#ffffff",
    fontSize: 25,
    fontWeight: "800",
    marginBottom: 6,
  },
  heroSubtitle: {
    color: "#9fb0c7",
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 22,
  },
  mainAmount: {
    color: "#67e8f9",
    fontSize: 42,
    fontWeight: "800",
    marginBottom: 8,
  },
  goalLine: {
    color: "#cbd5e1",
    fontSize: 15,
    marginBottom: 16,
  },
  progressBar: {
    width: "100%",
    height: 14,
    backgroundColor: "#16304d",
    borderRadius: 999,
    overflow: "hidden",
    marginBottom: 16,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#38bdf8",
    borderRadius: 999,
  },
  quickAddRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  quickAddButton: {
    flex: 1,
    backgroundColor: "#122338",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1f3551",
  },
  quickAddText: {
    color: "#e2e8f0",
    fontSize: 15,
    fontWeight: "700",
  },
  successCard: {
    backgroundColor: "#0f2b24",
    borderRadius: 24,
    padding: 20,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#1d5b4b",
    alignItems: "center",
  },
  successEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  successTitle: {
    color: "#dcfce7",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 6,
  },
  successText: {
    color: "#bbf7d0",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 18,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#0d1b2d",
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: "#19314d",
  },
  statLabel: {
    color: "#8ea4bf",
    fontSize: 13,
    marginBottom: 8,
  },
  statValue: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "800",
  },
  formCard: {
    backgroundColor: "#0d1b2d",
    borderRadius: 28,
    padding: 22,
    borderWidth: 1,
    borderColor: "#19314d",
    marginBottom: 18,
  },
  sectionTitle: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 18,
  },
  label: {
    color: "#d7e3f2",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#122338",
    color: "#ffffff",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 15,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#1f3551",
  },
  addButton: {
    backgroundColor: "#0ea5e9",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 6,
    marginBottom: 12,
  },
  addButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "800",
  },
  resetButton: {
    backgroundColor: "#1e293b",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },
  resetButtonText: {
    color: "#e2e8f0",
    fontSize: 16,
    fontWeight: "700",
  },
  tipCard: {
    backgroundColor: "#0d1b2d",
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: "#19314d",
  },
  tipTitle: {
    color: "#7dd3fc",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 8,
  },
  tipText: {
    color: "#cbd5e1",
    fontSize: 14,
    lineHeight: 21,
  },
});