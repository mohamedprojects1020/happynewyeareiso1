import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View } from "react-native";

import { gift } from "@/lib/theme";

import { Fireworks } from "./Fireworks";
import { Particles } from "./Particles";

/** The New Year sky: distant fireworks on film, live bursts over them, gold dust rising. */
export function NightSky() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <View style={[StyleSheet.absoluteFill, { backgroundColor: gift.ink }]} />
      <Image source={require("../../assets/night.jpg")} contentFit="cover" style={[StyleSheet.absoluteFill, { opacity: 0.8 }]} />
      <LinearGradient
        colors={["rgba(18,3,6,0.1)", "rgba(30,5,10,0.72)", "rgba(18,3,6,0.96)"]}
        locations={[0, 0.36, 0.64]}
        style={StyleSheet.absoluteFill}
      />
      <Fireworks />
      <Particles count={16} />
    </View>
  );
}
