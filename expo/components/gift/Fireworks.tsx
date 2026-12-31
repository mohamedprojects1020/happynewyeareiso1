import { StyleSheet, useWindowDimensions, View } from "react-native";
import Animated, { useAnimatedStyle, type SharedValue } from "react-native-reanimated";

import { useSceneClock } from "@/components/ui/scene";
import { gift } from "@/lib/theme";

type Burst = { x: number; y: number; radius: number; color: string; period: number; offset: number; rays: number };

const BURSTS: Burst[] = [
  { x: 0.24, y: 0.16, radius: 78, color: gift.goldBright, period: 4.2, offset: 0, rays: 18 },
  { x: 0.76, y: 0.12, radius: 92, color: gift.gold, period: 5.1, offset: 1.6, rays: 20 },
  { x: 0.52, y: 0.26, radius: 64, color: gift.rose, period: 4.7, offset: 3.1, rays: 16 },
  { x: 0.12, y: 0.29, radius: 44, color: gift.gold, period: 5.6, offset: 2.3, rays: 14 },
  { x: 0.9, y: 0.27, radius: 48, color: gift.goldBright, period: 6.2, offset: 4.4, rays: 14 },
];

function BurstView({ burst, t, width, height }: { burst: Burst; t: SharedValue<number>; width: number; height: number }) {
  const { radius, color, period, offset, rays } = burst;
  const box = radius * 2;
  // One animated layer per burst: the sparks are fixed on a ring and the ring grows, dims and sinks.
  const animated = useAnimatedStyle(() => {
    const phase = ((t.value + offset) % period) / period;
    const grow = Math.min(1, phase / 0.45);
    const eased = 1 - (1 - grow) * (1 - grow) * (1 - grow);
    const opacity = phase < 0.04 ? phase / 0.04 : Math.max(0, 1 - Math.max(0, phase - 0.3) / 0.45);
    return { opacity, transform: [{ translateY: phase * 22 }, { scale: 0.08 + 0.92 * eased }] };
  });
  return (
    <Animated.View
      style={[{ position: "absolute", left: burst.x * width - radius, top: burst.y * height - radius, width: box, height: box }, animated]}
    >
      {Array.from({ length: rays }, (_, i) => {
        const long = i % 2 === 0;
        return (
          <View
            key={i}
            style={{
              position: "absolute",
              left: radius - 1,
              top: 0,
              width: 2,
              height: box,
              transform: [{ rotate: `${(360 / rays) * i}deg` }],
            }}
          >
            <View style={{ marginTop: long ? 0 : radius * 0.28, width: 2, height: long ? 16 : 10, borderRadius: 1, backgroundColor: color }} />
            <View style={{ marginTop: 3, marginLeft: -0.5, width: 3, height: 3, borderRadius: 1.5, backgroundColor: gift.cream, opacity: 0.8 }} />
          </View>
        );
      })}
    </Animated.View>
  );
}

/** Slow gold bursts in the upper sky, one after another. */
export function Fireworks() {
  const { width, height } = useWindowDimensions();
  const t = useSceneClock(1.2);
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {BURSTS.map((burst, i) => (
        <BurstView key={i} burst={burst} t={t} width={width} height={height} />
      ))}
    </View>
  );
}
