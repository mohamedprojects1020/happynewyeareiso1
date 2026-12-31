import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useNow } from "@/components/native/useNow";
import { readable } from "@/lib/layout";
import { fonts, gift } from "@/lib/theme";
import { FRIENDSHIP_START, splitTime } from "@/lib/time";

import { Backdrop } from "./Backdrop";
import { Flourish, GoldButton } from "./GoldButton";
import { Particles } from "./Particles";
import { Reveal } from "./Reveal";
import { TimeCards } from "./TimeCards";

export function Friendship({ onContinue }: { onContinue: () => void }) {
  const insets = useSafeAreaInsets();
  const now = useNow("second");
  return (
    <View style={{ flex: 1 }}>
      <Backdrop light={0.44} strength={0.3} />
      <Particles count={14} />
      <ScrollView
        contentContainerStyle={[
          readable,
          { flexGrow: 1, alignItems: "center", justifyContent: "center", paddingTop: insets.top + 64, paddingBottom: insets.bottom + 32 },
        ]}
        className="px-margin"
        showsVerticalScrollIndicator={false}
      >
        <Reveal duration={1300}>
          <Text style={{ fontFamily: fonts.display, fontSize: 28, lineHeight: 38, letterSpacing: 5, color: gift.goldBright, textAlign: "center" }}>
            OUR FRIENDSHIP
          </Text>
        </Reveal>
        <Reveal delay={350} duration={1300} rise={0} style={{ marginTop: 12 }}>
          <Text style={{ fontFamily: fonts.display, fontSize: 13, lineHeight: 18, letterSpacing: 3, color: gift.creamSoft, textAlign: "center" }}>
            SINCE 27 JULY 2026
          </Text>
        </Reveal>
        <Reveal delay={600} duration={1300} rise={0} style={{ marginTop: 32, marginBottom: 32 }}>
          <Flourish />
        </Reveal>
        <Reveal delay={800} duration={1400} rise={18} style={{ alignSelf: "stretch" }}>
          <TimeCards parts={splitTime(now.getTime() - FRIENDSHIP_START)} />
        </Reveal>
        <Reveal delay={1700} duration={1000} style={{ marginTop: 48 }}>
          <GoldButton label="CONTINUE" onPress={onContinue} />
        </Reveal>
      </ScrollView>
    </View>
  );
}
