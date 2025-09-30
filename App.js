import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, StatusBar } from "react-native";

export default function App() {
  const defaultColor = "#000000";
  const activeColors = ["#e74c3c", "#1f77b4", "#2ecc71", "#8e44ad"];
  const [active, setActive] = useState([false, false, false, false]);

  const toggle = (i) => {
    setActive((prev) => {
      const copy = [...prev];
      copy[i] = !copy[i];
      return copy;
    });
  };

  const texts = ["Text1", "Text2", "Text3", "Text4"];
  const buttons = ["Button1", "Button2", "Button3", "Button4"];

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.topArea}>
        {buttons.map((label, i) => (
          <Pressable
            key={label}
            onPress={() => toggle(i)}
            style={({ pressed }) => [
              styles.btn,
              pressed && { transform: [{ scale: 0.98 }] },
            ]}
          >
            <Text style={styles.btnText}>{label}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.bottomArea}>
        {texts.map((t, i) => (
          <View key={t} style={styles.itemBox}>
            <Text
              style={[
                styles.itemText,
                { color: active[i] ? activeColors[i] : defaultColor },
              ]}
            >
              {t}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingTop: 24,
    justifyContent: "flex-start",
  },

  topArea: {
    width: "90%",
    backgroundColor: "#c9c9c9",
    borderRadius: 8,
    paddingVertical: 24,
    paddingHorizontal: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
  },

  btn: {
    width: "40%",
    backgroundColor: "#f2f2f2",
    borderWidth: 6,
    borderColor: "#cddc39",
    borderRadius: 6,
    paddingVertical: 8,
    alignItems: "center",            
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },

  btnText: {
    fontSize: 16,
    fontWeight: "600",
  },

  bottomArea: {
    width: "90%",
    backgroundColor: "#f4b6c2",
    borderRadius: 8,
    paddingVertical: 24,
    paddingHorizontal: 12,
    marginTop: 16,
    gap: 16,
  },

  
  itemBox: {
    alignSelf: "center",
    width: "70%",
    borderWidth: 6,
    borderColor: "#cddc39",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "transparent",
  },


  itemText: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
});
