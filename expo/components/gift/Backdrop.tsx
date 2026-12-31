import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, useWindowDimensions, View } from "react-native";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";

import { gift } from "@/lib/theme";

type GlowProps = { size: number; color?: string; strength?: number };

/** A soft round light, drawn once. */
export function Glow({ size, color = gift.gold, strength = 0.35 }: GlowProps) {
  return (
    <Svg width={size} height={size} pointerEvents="none">
      <Defs>
        <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={color} stopOpacity={strength} />
          <Stop offset="0.45" stopColor={color} stopOpacity={strength * 0.35} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Rect width={size} height={size} fill="url(#glow)" />
    </Svg>
  );
}

type BackdropProps = {
  /** Where the warm light sits, as a fraction of the screen height. */
  light?: number;
  strength?: number;
};

/** The room every scene plays in: wine-dark walls and one warm light. */
export function Backdrop({ light = 0.42, strength = 0.3 }: BackdropProps) {
  const { width, height } = useWindowDimensions();
  const size = Math.max(width, height) * 1.1;
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient
        colors={[gift.ink, gift.wineDeep, gift.wine, gift.wineDeep, gift.ink]}
        locations={[0, 0.25, 0.5, 0.78, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View style={{ position: "absolute", left: (width - size) / 2, top: height * light - size / 2 }}>
        <Glow size={size} color={gift.burgundyBright} strength={strength + 0.25} />
      </View>
      <View style={{ position: "absolute", left: (width - size * 0.6) / 2, top: height * light - size * 0.3 }}>
        <Glow size={size * 0.6} strength={strength} />
      </View>
    </View>
  );
}
