import { Image } from "expo-image";
import { useEffect, useRef, useState } from "react";
import { Pressable, Text, useWindowDimensions, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";

import { impact, success } from "@/lib/haptics";
import { startMusic } from "@/lib/music";
import { fonts, gift } from "@/lib/theme";

import { Backdrop, Glow } from "./Backdrop";
import { GoldButton } from "./GoldButton";
import { Particles } from "./Particles";
import { Reveal } from "./Reveal";

const ease = Easing.inOut(Easing.cubic);

export function Envelope({ onOpened }: { onOpened: () => void }) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const W = Math.min(width - 64, 330);
  const H = Math.round(W * 0.68);
  const flapH = Math.round(H * 0.6);
  const sealSize = Math.round(W * 0.3);
  const [opening, setOpening] = useState(false);
  const done = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const float = useSharedValue(0);
  const seal = useSharedValue(0);
  const closed = useSharedValue(1);
  const opened = useSharedValue(0);
  const letter = useSharedValue(0);

  useEffect(() => {
    float.value = withRepeat(withTiming(1, { duration: 2600, easing: Easing.inOut(Easing.sin) }), -1, true);
    return () => clearTimeout(done.current);
  }, [float]);

  const open = () => {
    if (opening) return;
    setOpening(true);
    // The one place the song starts, inside the visitor's own tap.
    startMusic();
    impact();
    seal.value = withSequence(withTiming(0.35, { duration: 320, easing: Easing.out(Easing.quad) }), withTiming(1, { duration: 520, easing: ease }));
    closed.value = withDelay(700, withTiming(0, { duration: 480, easing: Easing.in(Easing.cubic) }));
    opened.value = withDelay(1180, withTiming(1, { duration: 520, easing: Easing.out(Easing.cubic) }));
    letter.value = withDelay(1750, withTiming(1, { duration: 1500, easing: ease }));
    done.current = setTimeout(() => {
      success();
      onOpened();
    }, 3700);
  };

  const floating = useAnimatedStyle(() => ({ transform: [{ translateY: -5 + float.value * 10 }] }));
  const sealStyle = useAnimatedStyle(() => {
    const s = seal.value;
    // Presses in, swells, then lifts away as the wax gives.
    const scale = s < 0.35 ? 1 - (s / 0.35) * 0.1 : 0.9 + ((s - 0.35) / 0.65) * 0.75;
    return {
      opacity: s < 0.35 ? 1 : 1 - (s - 0.35) / 0.65,
      transform: [{ translateY: -((s > 0.35 ? s - 0.35 : 0) * 60) }, { rotate: `${s * 28}deg` }, { scale }],
    };
  });
  const closedFlap = useAnimatedStyle(() => ({ opacity: closed.value > 0.02 ? 1 : 0, transform: [{ scaleY: closed.value }] }));
  const openFlap = useAnimatedStyle(() => ({ opacity: opened.value > 0.02 ? 1 : 0, transform: [{ scaleY: opened.value }] }));
  const letterStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -letter.value * H * 0.72 }, { scale: 1 + letter.value * 0.04 }],
  }));

  return (
    <View style={{ flex: 1 }}>
      <Backdrop light={0.44} strength={0.36} />
      <Particles count={18} />
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <Reveal duration={1500} rise={24}>
          <Animated.View style={floating}>
            <Pressable
              onPress={open}
              accessibilityRole="button"
              accessibilityLabel="Open your gift"
              style={{ width: W, height: H + flapH, justifyContent: "flex-end" }}
            >
              <View style={{ position: "absolute", left: (W - W * 1.7) / 2, top: flapH + H / 2 - W * 0.85 }} pointerEvents="none">
                <Glow size={W * 1.7} strength={0.32} />
              </View>
              <View style={{ width: W, height: H, boxShadow: "0 24px 44px rgba(0,0,0,0.55), 0 0 40px rgba(214,170,92,0.12)", borderRadius: 6 }}>
                {/* inside of the envelope */}
                <View style={{ position: "absolute", width: W, height: H, borderRadius: 6, backgroundColor: gift.wineDeep }} />
                {/* the flap once it has swung open, behind the letter */}
                <Animated.View style={[{ position: "absolute", left: 0, top: -flapH, width: W, height: flapH, transformOrigin: "bottom" }, openFlap]}>
                  <Svg width={W} height={flapH}>
                    <Defs>
                      <LinearGradient id="inner" x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0" stopColor={gift.burgundy} />
                        <Stop offset="1" stopColor={gift.wine} />
                      </LinearGradient>
                    </Defs>
                    <Path d={`M0 ${flapH} L${W / 2} 4 L${W} ${flapH} Z`} fill="url(#inner)" stroke={gift.goldDeep} strokeWidth={1} strokeLinejoin="round" />
                  </Svg>
                </Animated.View>
                {/* the letter */}
                <Animated.View
                  style={[
                    {
                      position: "absolute",
                      left: W * 0.07,
                      top: H * 0.06,
                      width: W * 0.86,
                      height: H * 0.88,
                      borderRadius: 4,
                      backgroundColor: gift.cream,
                      boxShadow: "0 2px 10px rgba(0,0,0,0.35)",
                      alignItems: "center",
                      paddingTop: H * 0.12,
                    },
                    letterStyle,
                  ]}
                >
                  <Text style={{ fontFamily: fonts.display, fontSize: 13, lineHeight: 18, letterSpacing: 4, color: gift.burgundy }}>FOR EISO</Text>
                  <View style={{ width: "46%", height: 1, backgroundColor: gift.goldDeep, opacity: 0.6, marginTop: 10 }} />
                  <View style={{ width: "64%", height: 1, backgroundColor: gift.goldDeep, opacity: 0.25, marginTop: 14 }} />
                  <View style={{ width: "58%", height: 1, backgroundColor: gift.goldDeep, opacity: 0.25, marginTop: 12 }} />
                </Animated.View>
                {/* the pocket in front of the letter */}
                <Svg width={W} height={H} style={{ position: "absolute" }}>
                  <Defs>
                    <LinearGradient id="side" x1="0" y1="0" x2="1" y2="1">
                      <Stop offset="0" stopColor={gift.burgundyBright} />
                      <Stop offset="1" stopColor={gift.burgundy} />
                    </LinearGradient>
                    <LinearGradient id="base" x1="0" y1="0" x2="0" y2="1">
                      <Stop offset="0" stopColor={gift.burgundyBright} />
                      <Stop offset="1" stopColor={gift.wine} />
                    </LinearGradient>
                  </Defs>
                  <Path d={`M0 3 L${W * 0.52} ${H * 0.56} L0 ${H - 3} Z`} fill="url(#side)" />
                  <Path d={`M${W} 3 L${W * 0.48} ${H * 0.56} L${W} ${H - 3} Z`} fill={gift.burgundy} />
                  <Path
                    d={`M3 ${H} L${W / 2} ${H * 0.5} L${W - 3} ${H} Z`}
                    fill="url(#base)"
                    stroke={gift.goldDeep}
                    strokeOpacity={0.55}
                    strokeWidth={1}
                    strokeLinejoin="round"
                  />
                </Svg>
                {/* the flap, closed */}
                <Animated.View style={[{ position: "absolute", left: 0, top: 0, width: W, height: flapH, transformOrigin: "top" }, closedFlap]}>
                  <Svg width={W} height={flapH}>
                    <Defs>
                      <LinearGradient id="flap" x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0" stopColor={gift.burgundy} />
                        <Stop offset="1" stopColor={gift.burgundyBright} />
                      </LinearGradient>
                    </Defs>
                    <Path d={`M0 0 L${W} 0 L${W / 2} ${flapH - 4} Z`} fill="url(#flap)" stroke={gift.gold} strokeOpacity={0.7} strokeWidth={1} strokeLinejoin="round" />
                  </Svg>
                </Animated.View>
                {/* the seal on the point of the flap */}
                <Animated.View
                  pointerEvents="none"
                  style={[{ position: "absolute", left: (W - sealSize) / 2, top: flapH - sealSize * 0.62, width: sealSize, height: sealSize }, sealStyle]}
                >
                  <Image
                    source={require("../../assets/seal.png")}
                    contentFit="contain"
                    accessibilityLabel="Gold wax seal with the letter E"
                    style={{ width: sealSize, height: sealSize }}
                  />
                </Animated.View>
              </View>
            </Pressable>
          </Animated.View>
        </Reveal>
        <View style={{ minHeight: 52, marginTop: 48 }}>
          {opening ? null : (
            <Reveal delay={900} duration={1200}>
              <GoldButton label="OPEN YOUR GIFT" onPress={open} />
            </Reveal>
          )}
        </View>
      </View>
    </View>
  );
}
