import React, { useRef, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { TrueSheet } from "@lodev09/react-native-true-sheet";

export default function App() {
  const sheetRef = useRef<TrueSheet>(null);

  useEffect(() => {
    sheetRef.current?.present(1);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Background content (should not bleed through)</Text>
      <View style={styles.colorBlock} />

      <TrueSheet
        ref={sheetRef}
        detents={[0.15, 0.5, 0.9]}
        initialDetentIndex={1}
        dismissible={false}
        dimmed={false}
        scrollable={true}
        grabber={true}
        backgroundColor="#1a1a2e"
      >
        <View style={styles.sheetContent}>
          <Text style={styles.sheetTitle}>TrueSheet</Text>
          <Text style={styles.sheetText}>
            On macOS "Designed for iPhone/iPad", this sheet background should be
            solid dark (#1a1a2e) but instead shows liquid glass — the colorful
            background bleeds through.
          </Text>
          <Text style={styles.sheetText}>
            On a real iOS device (iPhone, iOS 26+), the background is correctly
            solid.
          </Text>
        </View>
      </TrueSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ff6b6b",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    padding: 20,
  },
  colorBlock: {
    width: 200,
    height: 200,
    backgroundColor: "#4ecdc4",
    borderRadius: 20,
  },
  sheetContent: {
    padding: 20,
  },
  sheetTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
  sheetText: {
    color: "#ccc",
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 12,
  },
});
