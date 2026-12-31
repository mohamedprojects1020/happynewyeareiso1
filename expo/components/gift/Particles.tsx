import { StyleSheet, useWindowDimensions, View } from "react-native";
import Animated, { useAnimatedStyle, type SharedValue } from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";

import { rand, useSceneClock } from "@/components/ui/scene";
import { gift } from "@/lib/theme";

type Kind = "dust" | "stars" | "hearts";

type MoteProps = { i: number; t: SharedValue<number>; width: number; height: number; kind: Kind; color: string };

function Mote({ i, t, width, height, kind, color }: MoteProps) {
  const size = kind === "hearts" ? 9 + rand(i, 3) * 8 : kind === "stars" ? 1.5 + rand(i, 3) * 2 : 2 + rand(i, 3) * 3;
  const animated = useAnimatedStyle(() => {
    const speed = kind === "stars" ? 0 : 7 + rand(i, 4) * 15;
    const travel = height + 60;
    const y = height + 30 - ((t.value * speed + rand(i, 2) * travel) % travel);
    const x = rand(i, 1) * width + Math.sin(t.value * (0.3 + rand(i, 5) * 0.5) + i) * (kind === "stars" ? 0 : 12);
    const twinkle = 0.5 + 0.5 * Math.sin(t.value * (0.6 + rand(i, 6) * 1.4) + i * 1.7);
    const base = kind === "hearts" ? 0.18 : 0.15;
    return {
      opacity: base + (kind === "hearts" ? 0.3 : 0.65) * twinkle,
      transform: [{ translateX: x }, { translateY: y }, { scale: 0.8 + 0.3 * twinkle }],
    };
  });
  return (
    <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: size, height: size }, animated]}>
      {kind === "hearts" ? (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Path
            d="M12 21s-7.5-4.6-10-9.3C.4 8.5 2 4.5 5.8 4.5c2.2 0 3.6 1.2 4.6 2.6l1.6 2.2 1.6-2.2c1-1.4 2.4-2.6 4.6-2.6 3.8 0 5.4 4 3.800 7.200C19.500 16.400 12 21 12 21z"
            fill={color}
          />
        </Svg>
      ) : (
        <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color }} />
      )}
    </Animated.View>
  );
}

type ParticlesProps = { count?: number; kind?: Kind; color?: string };

/** Slow drifting lights: gold dust that rises, stars that only twinkle, or tiny hearts. */
export function Particles({ count = 18, kind = "dust", color }: ParticlesProps) {
  const { width, height } = useWindowDimensions();
  const t = useSceneClock(4);
  const tint = color ?? (kind === "hearts" ? gift.rose : kind === "stars" ? gift.cream : gift.goldBright);
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {Array.from({ length: count }, (_, i) => (
        <Mote key={i} i={i + (kind === "hearts" ? 40 : kind === "stars" ? 80 : 0)} t={t} width={width} height={height} kind={kind} color={tint} />
      ))}
    </View>
  );
}
