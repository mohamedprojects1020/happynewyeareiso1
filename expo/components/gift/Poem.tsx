import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { POEM } from "@/lib/content";
import { readable } from "@/lib/layout";
import { fonts, gift } from "@/lib/theme";

import { Backdrop, Glow } from "./Backdrop";
import { GoldButton } from "./GoldButton";
import { Particles } from "./Particles";
import { Reveal } from "./Reveal";

const FIRST = 1200;
const STEP = 4200;

export function Poem({ onContinue }: { onContinue: () => void }) {
  const insets = useSafeAreaInsets();
  const end = FIRST + POEM.length * STEP;
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), end);
    return () => clearTimeout(timer);
  }, [end]);
  return (
    <View style={{ flex: 1 }}>
      <Backdrop light={0.46} strength={0.2} />
      <Particles count={10} />
      <ScrollView
        contentContainerStyle={[
          readable,
          { flexGrow: 1, justifyContent: "center", paddingTop: insets.top + 64, paddingBottom: insets.bottom + 32 },
        ]}
        className="px-inset"
        showsVerticalScrollIndicator={false}
      >
        <View style={{ gap: 32 }}>
          {POEM.map((couplet, i) => (
            <View key={i} style={{ alignItems: "center", justifyContent: "center" }}>
              <View style={{ position: "absolute" }} pointerEvents="none">
                <Reveal delay={FIRST + i * STEP} duration={2400} rise={0} from={0.7}>
                  <Glow size={300} strength={0.16} />
                </Reveal>
              </View>
              <Reveal delay={FIRST + i * STEP} duration={2200} rise={10}>
                {couplet.map((line) => (
                  <Text
                    key={line}
                    style={{ fontFamily: fonts.poem, fontSize: 21, lineHeight: 44, color: gift.cream, textAlign: "center", writingDirection: "rtl" }}
                  >
                    {line}
                  </Text>
                ))}
              </Reveal>
            </View>
          ))}
        </View>
        <View style={{ minHeight: 52, marginTop: 48, alignItems: "center" }}>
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
