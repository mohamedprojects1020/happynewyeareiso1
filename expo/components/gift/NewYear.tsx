import { useEffect } from "react";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { success } from "@/lib/haptics";
import { fonts, gift } from "@/lib/theme";

import { Glow } from "./Backdrop";
import { Flourish } from "./GoldButton";
import { NightSky } from "./NightSky";
import { Reveal } from "./Reveal";

const NAME = ["E", "I", "S", "O"];

/** Midnight: the greeting writes itself in gold, then gives way to the password. */
export function NewYear({ onDone }: { onDone: () => void }) {
  const insets = useSafeAreaInsets();
  useEffect(() => {
    success();
    const timer = setTimeout(onDone, 7200);
    return () => clearTimeout(timer);
  }, [onDone]);
  return (
    <View style={{ flex: 1 }}>
      <NightSky />
      <View
        accessible
        accessibilityLabel="Happy New Year, Eiso"
        style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingTop: insets.top, paddingBottom: insets.bottom }}
        className="px-margin"
      >
        <View style={{ position: "absolute" }} pointerEvents="none">
          <Reveal duration={2600} rise={0} from={0.6}>
            <Glow size={420} strength={0.4} />
          </Reveal>
        </View>
        <Reveal delay={500} duration={1500} rise={16}>
          <Text style={{ fontFamily: fonts.display, fontSize: 22, lineHeight: 32, letterSpacing: 5, color: gift.cream, textAlign: "center" }}>
            HAPPY NEW YEAR,
          </Text>
        </Reveal>
        <View style={{ flexDirection: "row", alignItems: "baseline", marginTop: 12 }}>
          {NAME.map((letter, i) => (
            <Reveal key={letter} delay={1700 + i * 320} duration={1100} rise={26}>
              <Text
                style={{
                  fontFamily: fonts.display,
                  fontSize: 76,
                  lineHeight: 92,
                  letterSpacing: 6,
                  color: gift.goldBright,
                  textShadowColor: "rgba(214,170,92,0.55)",
                  textShadowRadius: 24,
                  textShadowOffset: { width: 0, height: 0 },
                }}
              >
                {letter}
              </Text>
            </Reveal>
          ))}
          <Reveal delay={3200} duration={900} rise={0} from={0.4}>
            <Text style={{ fontSize: 34, lineHeight: 92 }}> ✨</Text>
          </Reveal>
        </View>
        <Reveal delay={3600} duration={1200} rise={0} style={{ marginTop: 20 }}>
          <Flourish width={180} />
        </Reveal>
      </View>
    </View>
  );
}
