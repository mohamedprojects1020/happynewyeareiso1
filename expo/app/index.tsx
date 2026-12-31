import { Amiri_400Regular, Amiri_700Bold } from "@expo-google-fonts/amiri";
import { ArefRuqaa_400Regular, ArefRuqaa_700Bold } from "@expo-google-fonts/aref-ruqaa";
import { Cinzel_500Medium } from "@expo-google-fonts/cinzel";
import { Marcellus_400Regular } from "@expo-google-fonts/marcellus";
import { useFonts } from "expo-font";
import { SymbolView } from "expo-symbols";
import { useCallback, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Bouquet } from "@/components/gift/Bouquet";
import { Countdown } from "@/components/gift/Countdown";
import { Envelope } from "@/components/gift/Envelope";
import { Final } from "@/components/gift/Final";
import { Friendship } from "@/components/gift/Friendship";
import { Letter } from "@/components/gift/Letter";
import { MusicControl } from "@/components/gift/MusicControl";
import { NewYear } from "@/components/gift/NewYear";
import { OwnerPreview } from "@/components/gift/OwnerPreview";
import { Password } from "@/components/gift/Password";
import { Poem } from "@/components/gift/Poem";
import { Reveal } from "@/components/gift/Reveal";
import { Tree } from "@/components/gift/Tree";
import { canEnter, checkOwnerCode, firstStage, nextStage, previousStage, STAGES, type Stage } from "@/lib/gift";
import { isLovablePreview } from "@/lib/previewHost";
import { symbolProps } from "@/lib/symbols";
import { fonts, gift } from "@/lib/theme";

// One screen that plays the gift in order: only the current scene is ever mounted, so nothing ahead can show early.
export default function GiftScreen() {
  const insets = useSafeAreaInsets();
  const [fontsReady] = useFonts({ Amiri_400Regular, Amiri_700Bold, ArefRuqaa_400Regular, ArefRuqaa_700Bold, Cinzel_500Medium, Marcellus_400Regular });
  const [stage, setStage] = useState<Stage>(() => firstStage(Date.now()));
  // Owner preview lives in memory only: it ends when the app closes and never reaches anyone else's phone.
  const [preview, setPreview] = useState(false);
  const [ownerGate, setOwnerGate] = useState(false);
  const [run, setRun] = useState(0);

  const go = useCallback(
    (to: Stage | undefined) => {
      if (!to || !canEnter(to, Date.now(), preview)) return;
      setStage(to);
      setRun((n) => n + 1);
    },
    [preview],
  );
  const forward = useCallback(() => go(nextStage(stage)), [go, stage]);
  const replay = useCallback(() => setRun((n) => n + 1), []);

  if (!fontsReady) return <View style={{ flex: 1, backgroundColor: gift.ink }} />;

  if (ownerGate) {
    return (
      <View style={{ flex: 1, backgroundColor: gift.ink }}>
        <Password
          title="OWNER CODE"
          action="START PREVIEW"
          check={checkOwnerCode}
          onCancel={() => setOwnerGate(false)}
          onUnlock={() => {
            setOwnerGate(false);
            setPreview(true);
          }}
        />
      </View>
    );
  }

  const scene = {
    countdown: <Countdown onDone={forward} onSecret={() => setOwnerGate(true)} />,
    reveal: <NewYear onDone={forward} />,
    password: <Password onUnlock={forward} />,
    envelope: <Envelope onOpened={forward} />,
    letter: <Letter onContinue={forward} />,
    poem: <Poem onContinue={forward} />,
    tree: <Tree onContinue={forward} />,
    friendship: <Friendship onContinue={forward} />,
    bouquet: <Bouquet onContinue={forward} onReplay={replay} />,
    final: <Final />,
  }[stage];

  // After the letter is open, the visitor can step back to see a section again.
  const canGoBack = !preview && STAGES.indexOf(stage) > STAGES.indexOf("letter");

  return (
    <View style={{ flex: 1, backgroundColor: gift.ink }}>
      <Reveal key={`${stage}-${run}`} duration={900} rise={0} style={StyleSheet.absoluteFill}>
        {scene}
      </Reveal>
      {canGoBack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={() => go(previousStage(stage))}
          className="h-[44px] w-[44px] items-center justify-center rounded-full border-hairline active:opacity-70"
          style={{ position: "absolute", left: 12, top: insets.top + 8, backgroundColor: "rgba(42,7,13,0.86)", borderColor: gift.glassEdge }}
        >
          <SymbolView {...symbolProps("chevron.left")} size={20} tintColor={gift.goldBright} />
        </Pressable>
      ) : null}
      {isLovablePreview && !preview ? (
        // Only inside Lovable's own preview: one tap starts the owner's rehearsal. Visitors never get this button.
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Start owner preview"
          onPress={() => setPreview(true)}
          className="min-h-[44px] justify-center rounded-full border-hairline px-inset active:opacity-70"
          style={{ position: "absolute", left: 12, bottom: insets.bottom + 12, backgroundColor: "rgba(42,7,13,0.86)", borderColor: gift.glassEdge }}
        >
          <Text style={{ fontFamily: fonts.display, fontSize: 13, lineHeight: 18, letterSpacing: 2, color: gift.goldBright }}>START PREVIEW</Text>
        </Pressable>
      ) : null}
      <MusicControl />
      {preview ? <OwnerPreview stage={stage} onJump={go} onReplay={replay} onExit={() => { setPreview(false); setStage(firstStage(Date.now())); setRun((n) => n + 1); }} /> : null}
    </View>
  );
}
