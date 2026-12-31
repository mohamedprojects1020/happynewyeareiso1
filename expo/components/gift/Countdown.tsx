import { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useNow } from "@/components/native/useNow";
import { EARLY_MESSAGE } from "@/lib/content";
import { tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { fonts, gift } from "@/lib/theme";
import { NEW_YEAR_2027, splitTime } from "@/lib/time";

import { Flourish } from "./GoldButton";
import { NightSky } from "./NightSky";
import { Reveal } from "./Reveal";
import { TimeCards } from "./TimeCards";

type CountdownProps = {
  onDone: () => void;
  /** Seven quick taps on the title: the owner's hidden way in. */
  onSecret: () => void;
};

export function Countdown({ onDone, onSecret }: CountdownProps) {
  const insets = useSafeAreaInsets();
  const now = useNow("second");
  const left = NEW_YEAR_2027 - now.getTime();
  const finished = left <= 0;
  const [early, setEarly] = useState(0);
  const taps = useRef<number[]>([]);

  useEffect(() => {
    if (finished) onDone();
  }, [finished, onDone]);

  useEffect(() => {
    if (!early) return;
    const timer = setTimeout(() => setEarly(0), 5200);
    return () => clearTimeout(timer);
  }, [early]);

  const titleTap = () => {
    const t = Date.now();
    taps.current = [...taps.current.filter((at) => t - at < 3000), t];
    if (taps.current.length >= 7) {
      taps.current = [];
      onSecret();
    }
  };

  return (
    <Pressable
      accessibilityLabel="Countdown to 2027"
      onPress={() => {
        tick();
        setEarly((n) => n + 1);
      }}
      style={{ flex: 1 }}
    >
      <NightSky />
      <View
        style={[readable, { flex: 1, justifyContent: "center", paddingTop: insets.top, paddingBottom: insets.bottom }]}
        className="px-margin"
      >
        <Reveal duration={1400} rise={14}>
          <Pressable onPress={titleTap} className="min-h-[44px] items-center justify-center">
            <Text
              style={{ fontFamily: fonts.display, fontSize: 22, lineHeight: 34, letterSpacing: 4, color: gift.goldBright, textAlign: "center", textShadowColor: "rgba(18,3,6,0.9)", textShadowRadius: 14, textShadowOffset: { width: 0, height: 0 } }}
            >
              COUNTING DOWN TO 2027 ✨
            </Text>
          </Pressable>
        </Reveal>
        <Reveal delay={500} duration={1400} style={{ marginTop: 32, marginBottom: 32 }}>
          <Flourish />
        </Reveal>
        <Reveal delay={800} duration={1400} rise={18}>
          <TimeCards parts={splitTime(left)} />
        </Reveal>
      </View>

      {early ? (
        <View
          key={early}
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, { justifyContent: "flex-end", paddingBottom: insets.bottom + 48 }]}
          className="px-margin"
        >
          <Reveal duration={450} rise={24}>
            <View
              className="items-center rounded-card border-hairline px-margin py-margin"
              style={{
                backgroundColor: "rgba(74,10,20,0.94)",
                borderColor: gift.glassEdge,
                boxShadow: "0 0 36px rgba(214,170,92,0.22), 0 12px 28px rgba(0,0,0,0.5)",
              }}
            >
              {EARLY_MESSAGE.map((line, i) => (
                <Text
                  key={line}
                  style={{
                    fontFamily: i === 0 ? fonts.letterBold : fonts.letter,
                    fontSize: i === 0 ? 24 : 19,
                    lineHeight: i === 0 ? 44 : 36,
                    color: i === 0 ? gift.goldBright : gift.cream,
                    textAlign: "center",
                    writingDirection: "rtl",
                  }}
                >
                  {line}
                </Text>
              ))}
            </View>
          </Reveal>
        </View>
      ) : null}
    </Pressable>
  );
}
