import { Image } from "expo-image";
import { ScrollView, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TREE_LINE } from "@/lib/content";
import { fonts, gift } from "@/lib/theme";

import { Backdrop, Glow } from "./Backdrop";
import { GoldButton } from "./GoldButton";
import { Particles } from "./Particles";
import { Reveal } from "./Reveal";

// The uploaded picture's own shape; it is shown whole, never cropped or stretched.
const RATIO = 1479 / 1536;

export function Tree({ onContinue }: { onContinue: () => void }) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const room = height - insets.top - insets.bottom;
  const picWidth = Math.min(width - 40, 560, room * 0.56 * RATIO);
  const picHeight = picWidth / RATIO;
  return (
    <View style={{ flex: 1 }}>
      <Backdrop light={0.4} strength={0.12} />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, alignItems: "center", justifyContent: "center", paddingTop: insets.top + 64, paddingBottom: insets.bottom + 32 }}
        className="px-margin"
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: picWidth, height: picHeight, alignItems: "center", justifyContent: "center" }}>
          <View style={{ position: "absolute" }} pointerEvents="none">
            <Reveal delay={300} duration={2200} rise={0} from={0.4}>
              <Glow size={picWidth * 1.7} strength={0.42} />
            </Reveal>
          </View>
          <Reveal delay={2400} duration={2400} rise={18} from={1.06}>
            <View
              style={{
                width: picWidth,
                height: picHeight,
                borderRadius: 18,
                overflow: "hidden",
                borderWidth: 1,
                borderColor: gift.glassEdge,
                boxShadow: "0 0 48px rgba(214,170,92,0.28), 0 18px 36px rgba(0,0,0,0.5)",
              }}
            >
              <Image
                source={require("../../assets/names-tree.png")}
                contentFit="contain"
                accessibilityLabel="The names tree"
                style={{ width: "100%", height: "100%" }}
              />
            </View>
          </Reveal>
        </View>
        <Reveal delay={5000} duration={1600} style={{ marginTop: 32 }}>
          <Text
            style={{ fontFamily: fonts.letterBold, fontSize: 23, lineHeight: 44, color: gift.goldBright, textAlign: "center", writingDirection: "rtl" }}
          >
            {TREE_LINE}
          </Text>
        </Reveal>
        <Reveal delay={6400} duration={1000} style={{ marginTop: 32 }}>
          <GoldButton label="CONTINUE" onPress={onContinue} />
        </Reveal>
      </ScrollView>
      {/* a few gold lights arrive before the picture does */}
      <Reveal delay={1200} duration={1800} rise={0} style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, pointerEvents: "none" }}>
        <Particles count={14} />
      </Reveal>
    </View>
  );
}
