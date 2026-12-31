import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { LETTER } from "@/lib/content";
import { readable } from "@/lib/layout";
import { fonts, gift } from "@/lib/theme";

import { Backdrop } from "./Backdrop";
import { Flourish, GoldButton } from "./GoldButton";
import { Particles } from "./Particles";
import { Reveal } from "./Reveal";

const FIRST = 900;
const STEP = 1900;

export function Letter({ onContinue }: { onContinue: () => void }) {
  const insets = useSafeAreaInsets();
  const end = FIRST + LETTER.length * STEP;
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), end);
    return () => clearTimeout(timer);
  }, [end]);
  return (
    <View style={{ flex: 1 }}>
      <Backdrop light={0.3} strength={0.22} />
      <Particles count={12} />
      <ScrollView
        contentContainerStyle={[
          readable,
          { flexGrow: 1, justifyContent: "center", paddingTop: insets.top + 64, paddingBottom: insets.bottom + 32 },
        ]}
        className="px-margin"
        showsVerticalScrollIndicator={false}
      >
        <Reveal duration={1200} rise={0}>
          <Flourish />
        </Reveal>
        <View style={{ marginTop: 32, gap: 16 }}>
          {LETTER.map((paragraph, i) => (
            <Reveal key={i} delay={FIRST + i * STEP} duration={1500} rise={12}>
              <Text
                style={{
                  fontFamily: i === 0 ? fonts.letterBold : fonts.letter,
                  fontSize: i === 0 ? 27 : 21,
                  lineHeight: i === 0 ? 50 : 40,
                  color: i === 0 ? gift.goldBright : gift.cream,
                  textAlign: "center",
                  writingDirection: "rtl",
                }}
              >
                {paragraph}
              </Text>
            </Reveal>
          ))}
        </View>
        <Reveal delay={end - 600} duration={1200} rise={0} style={{ marginTop: 32 }}>
          <Flourish />
        </Reveal>
        <View style={{ minHeight: 52, marginTop: 32, alignItems: "center" }}>
          {ready ? (
            <Reveal duration={900}>
              <GoldButton label="CONTINUE" onPress={onContinue} />
            </Reveal>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}
