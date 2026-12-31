import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming, type SharedValue } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { rand, useSceneClock } from "@/components/ui/scene";
import { fonts, gift } from "@/lib/theme";

import { Backdrop } from "./Backdrop";
import { GoldButton } from "./GoldButton";
import { Particles } from "./Particles";
import { Reveal } from "./Reveal";

const ROSE = [require("../../assets/rose.png"), require("../../assets/rose2.png")];

// Where each rose rests, as fractions of the wrap's box, back row first so the front ones overlap them.
const ROSES: { x: number; y: number; size: number }[] = [
  const ROSES: { x: number; y: number; size: number }[] = [
  { x: 0.50, y: 0.10, size: 0.31 },
  { x: 0.30, y: 0.15, size: 0.30 },
  { x: 0.70, y: 0.15, size: 0.30 },
  { x: 0.16, y: 0.25, size: 0.29 },
  { x: 0.84, y: 0.25, size: 0.29 },
  { x: 0.39, y: 0.25, size: 0.32 },
  { x: 0.61, y: 0.25, size: 0.32 },
  { x: 0.27, y: 0.36, size: 0.30 },
  { x: 0.73, y: 0.36, size: 0.30 },
  { x: 0.50, y: 0.39, size: 0.33 },
];
];

// The staging, in seconds from entering the scene.
const FLY = 1.2;
const FLY_GAP = 0.42;
const FLY_TIME = 2.2;
const LEAVES = 6.2;
const ARRANGE = 7.4;
const WRAP = 9.0;
const FOLD = 9.9;
const RIBBON = 11.6;
const PLACE = 13.0;
const TITLE = 14.6;
const END = 16;

function clamp01(v: number) {
  "worklet";
  return Math.min(1, Math.max(0, v));
}
function easeOut(v: number) {
  "worklet";
  const c = clamp01(v);
  return 1 - (1 - c) * (1 - c) * (1 - c);
}
function easeInOut(v: number) {
  "worklet";
  const c = clamp01(v);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}
function overshoot(v: number) {
  "worklet";
  const c = clamp01(v) - 1;
  return 1 + 2.2 * c * c * c + 1.2 * c * c;
}

function Rose({ i, t, W, H }: { i: number; t: SharedValue<number>; W: number; H: number }) {
  const spot = ROSES[i];
  const size = spot.size * W;
  const animated = useAnimatedStyle(() => {
    const cx = 0.5 * W;
    const cy = 0.22 * H;
    const tx = spot.x * W;
    const ty = spot.y * H;
    // First gathered loosely around the middle, then drawn in to a balanced arrangement.
    const gx = cx + (tx - cx) * 1.5 + (rand(i, 1) - 0.5) * 26;
    const gy = cy + (ty - cy) * 1.5 + (rand(i, 2) - 0.5) * 26;
    const angle = i * 2.4 + 0.6;
    const sx = cx + Math.cos(angle) * 560;
    const sy = cy + Math.sin(angle) * 620;
    const fly = easeOut((t.value - FLY - i * FLY_GAP) / FLY_TIME);
    const settle = easeInOut((t.value - ARRANGE) / 1.5);
    const x = sx + (gx - sx) * fly + (tx - gx) * settle;
    const y = sy + (gy - sy) * fly + (ty - gy) * settle;
    const rest = (rand(i, 3) - 0.5) * 50;
    const spin = rest + (1 - fly) * (rand(i, 4) > 0.5 ? 200 : -200) + (1 - settle) * (rand(i, 5) - 0.5) * 30;
    return {
      opacity: clamp01(fly * 5),
      transform: [{ translateX: x - size / 2 }, { translateY: y - size / 2 }, { rotate: `${spin}deg` }, { scale: 0.55 + 0.45 * fly }],
    };
  });
  return (
    <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: size, height: size }, animated]}>
      <Image source={ROSE[i % 2]} contentFit="contain" style={{ width: size, height: size }} />
    </Animated.View>
  );
}

function Petal({ i, clock, width, height }: { i: number; clock: SharedValue<number>; width: number; height: number }) {
  const size = 16 + rand(i, 11) * 14;
  const animated = useAnimatedStyle(() => {
    const speed = 26 + rand(i, 12) * 22;
    const travel = height + 80;
    const y = ((clock.value * speed + rand(i, 13) * travel) % travel) - 40;
    const x = rand(i, 14) * width + Math.sin(clock.value * 0.8 + i * 2) * 26;
    return {
      opacity: 0.75,
      transform: [{ translateX: x }, { translateY: y }, { rotate: `${clock.value * (20 + rand(i, 15) * 30) + i * 60}deg` }],
    };
  });
  return (
    <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: size, height: size }, animated]}>
      <Image source={require("../../assets/petal.png")} contentFit="contain" style={{ width: size, height: size }} />
    </Animated.View>
  );
}

function Petals() {
  const { width, height } = useWindowDimensions();
  const clock = useSceneClock(6);
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Petal key={i} i={i} clock={clock} width={width} height={height} />
      ))}
    </View>
  );
}

type BouquetProps = { onContinue: () => void; onReplay: () => void };

/** The bouquet is never shown finished: roses arrive one by one, then leaves, paper, ribbon, and it is set down. */
export function Bouquet({ onContinue, onReplay }: BouquetProps) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const room = height - insets.top - insets.bottom;
  const W = Math.min(width - 96, 300, (room * 0.5) / 1.5);
  const H = W * 1.5;
  const t = useSharedValue(0);
  const [petals, setPetals] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    t.value = withTiming(END, { duration: END * 1000, easing: Easing.linear });
    const a = setTimeout(() => setPetals(true), RIBBON * 1000);
    const b = setTimeout(() => setFinished(true), (TITLE + 1.2) * 1000);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [t]);

  const group = useAnimatedStyle(() => {
    const d = clamp01((t.value - PLACE) / 1.5);
    return { transform: [{ translateY: -34 + 34 * overshoot(d) }, { rotate: `${Math.sin(d * Math.PI) * -2.2}deg` }] };
  });
  const leaves = useAnimatedStyle(() => {
    const l = easeOut((t.value - LEAVES) / 1.6);
    return { opacity: clamp01(l * 2.5), transform: [{ translateY: (1 - l) * 90 }, { scale: 0.7 + 0.3 * l }] };
  });
  const wrapBack = useAnimatedStyle(() => {
    const w = easeOut((t.value - WRAP) / 1.4);
    return { opacity: w, transform: [{ translateY: (1 - w) * 46 }, { scale: 0.88 + 0.12 * w }] };
  });
  const foldLeft = useAnimatedStyle(() => {
    const f = easeInOut((t.value - FOLD) / 1.2);
    return { opacity: clamp01(f * 3), transform: [{ translateX: -(1 - f) * W * 0.1 }, { rotate: `${(1 - f) * -8}deg` }, { scaleX: 0.35 + 0.65 * f }] };
  });
  const foldRight = useAnimatedStyle(() => {
    const f = easeInOut((t.value - FOLD - 0.5) / 1.2);
    return { opacity: clamp01(f * 3), transform: [{ translateX: (1 - f) * W * 0.1 }, { rotate: `${(1 - f) * 8}deg` }, { scaleX: 0.35 + 0.65 * f }] };
  });
  const ribbon = useAnimatedStyle(() => {
    const r = (t.value - RIBBON) / 1.1;
    const o = overshoot(r);
    return { opacity: clamp01(r * 4), transform: [{ scaleX: 0.15 + 0.85 * o }, { scaleY: 0.5 + 0.5 * o }] };
  });
  const title = useAnimatedStyle(() => {
    const p = easeOut((t.value - TITLE) / 1.3);
    return { opacity: p, transform: [{ translateY: (1 - p) * 12 }] };
  });

  const bow = W * 0.46;
  return (
    <View style={{ flex: 1 }}>
      <Backdrop light={0.42} strength={0.3} />
      <Particles count={16} />
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingTop: insets.top + 64, paddingBottom: insets.bottom + 32 }}>
        <Animated.View style={[{ minHeight: 56, justifyContent: "center" }, title]}>
          <Text
            style={{
              fontFamily: fonts.display,
              fontSize: 34,
              lineHeight: 46,
              letterSpacing: 8,
              color: gift.goldBright,
              textAlign: "center",
              textShadowColor: "rgba(214,170,92,0.5)",
              textShadowRadius: 20,
              textShadowOffset: { width: 0, height: 0 },
            }}
          >
            FOR EISO
          </Text>
        </Animated.View>
        <Animated.View
          accessible
          accessibilityLabel="A bouquet of red roses for Eiso"
          style={[{ width: W, height: H, marginTop: 32 }, group]}
        >
          <Animated.View style={[{ position: "absolute", width: W, height: H }, wrapBack]}>
            <Image source={require("../../assets/wrap.png")} contentFit="contain" style={{ width: W, height: H }} />
          </Animated.View>
          <Animated.View style={[{ position: "absolute", left: W * 0.02, top: -H * 0.05, width: W * 0.96, height: W * 0.96 * (527 / 600) }, leaves]}>
            <Image source={require("../../assets/leaves.png")} contentFit="contain" style={{ width: "100%", height: "100%" }} />
          </Animated.View>
          {ROSES.map((_, i) => (
            <Rose key={i} i={i} t={t} W={W} H={H} />
          ))}
          <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: W / 2, height: H, overflow: "hidden", transformOrigin: "left" }, foldLeft]}>
            <Image source={require("../../assets/wrap-front.png")} contentFit="contain" style={{ width: W, height: H }} />
          </Animated.View>
          <Animated.View style={[{ position: "absolute", left: W / 2, top: 0, width: W / 2, height: H, overflow: "hidden", transformOrigin: "right" }, foldRight]}>
            <Image source={require("../../assets/wrap-front.png")} contentFit="contain" style={{ width: W, height: H, marginLeft: -W / 2 }} />
          </Animated.View>
          <Animated.View style={[{ position: "absolute", left: (W - bow) / 2, top: H * 0.8 - bow * 0.27, width: bow, height: bow }, ribbon]}>
            <Image source={require("../../assets/ribbon.png")} contentFit="contain" style={{ width: bow, height: bow }} />
          </Animated.View>
        </Animated.View>
        <View style={{ minHeight: 52, marginTop: 32, flexDirection: "row", gap: 12 }}>
          {finished ? (
            <>
              <Reveal duration={900}>
                <GoldButton label="REPLAY" variant="quiet" onPress={onReplay} className="min-w-[120px] px-margin" />
              </Reveal>
              <Reveal delay={150} duration={900}>
                <GoldButton label="CONTINUE" onPress={onContinue} className="min-w-[150px]" />
              </Reveal>
            </>
          ) : null}
        </View>
      </View>
      {petals ? <Petals /> : null}
    </View>
  );
}
