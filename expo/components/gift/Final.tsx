import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { fonts, gift } from "@/lib/theme";

import { Backdrop, Glow } from "./Backdrop";
import { Flourish } from "./GoldButton";
import { Particles } from "./Particles";
import { Reveal } from "./Reveal";

export function Final() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1 }}>
      <Backdrop light={0.46} strength={0.34} />
      <Particles count={22} kind="stars" />
      <Particles count={9} kind="hearts" />
      <Particles count={12} />
      <View
        style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingTop: insets.top + 64, paddingBottom: insets.bottom + 32 }}
        className="px-margin"
      >
        <View style={{ position: "absolute" }} pointerEvents="none">
          <Reveal delay={200} duration={3000} rise={0} from={0.6}>
            <Glow size={460} strength={0.3} />
          </Reveal>
        </View>
        <Reveal delay={700} duration={2200} rise={14}>
          <Text style={{ fontFamily: fonts.display, fontSize: 20, lineHeight: 34, letterSpacing: 0.5, color: gift.cream, textAlign: "center" }}>
            I Hope To Always See You Happy 🤍
          </Text>
        </Reveal>
        <Reveal delay={3300} duration={1600} rise={0} style={{ marginTop: 32, marginBottom: 32 }}>
          <Flourish width={170} />
        </Reveal>
        <Reveal delay={4200} duration={2400} rise={14}>
          <Text
            style={{
              fontFamily: fonts.display,
              fontSize: 25,
              lineHeight: 40,
              letterSpacing: 0.5,
              color: gift.goldBright,
              textAlign: "center",
              textShadowColor: "rgba(214,170,92,0.5)",
              textShadowRadius: 22,
              textShadowOffset: { width: 0, height: 0 },
            }}
          >
            Happy New Year, EISO ✨
          </Text>
        </Reveal>
      </View>
    </View>
  );
}
