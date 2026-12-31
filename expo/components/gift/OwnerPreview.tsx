import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { STAGE_NAMES, STAGES, type Stage } from "@/lib/gift";
import { fonts, gift } from "@/lib/theme";

type OwnerPreviewProps = {
  stage: Stage;
  onJump: (stage: Stage) => void;
  onReplay: () => void;
  onExit: () => void;
};

/** The owner's rehearsal controls. Shown only after the owner's code, on this phone, until the app is closed. */
export function OwnerPreview({ stage, onJump, onReplay, onExit }: OwnerPreviewProps) {
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const label = { fontFamily: fonts.display, fontSize: 13, lineHeight: 18, letterSpacing: 2, color: gift.goldBright } as const;
  const row = "min-h-[48px] flex-row items-center justify-between px-inset active:bg-secondary";

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Owner preview"
        onPress={() => setOpen(true)}
        className="min-h-[44px] justify-center rounded-full border-hairline px-inset active:opacity-70"
        style={{ position: "absolute", left: 12, top: insets.top + 8, backgroundColor: "rgba(42,7,13,0.86)", borderColor: gift.glassEdge }}
      >
        <Text style={label}>PREVIEW</Text>
      </Pressable>
      {open ? (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: gift.veil, justifyContent: "flex-end" }]}>
          <Pressable accessibilityLabel="Close preview list" onPress={() => setOpen(false)} style={{ flex: 1 }} />
          <View
            className="rounded-t-hero border-hairline bg-card"
            style={{ borderColor: gift.glassEdge, paddingBottom: insets.bottom + 12, maxHeight: "80%" }}
          >
            <Text style={[label, { textAlign: "center", paddingVertical: 16 }]}>OWNER PREVIEW</Text>
            <ScrollView>
              {STAGES.map((s, i) => (
                <Pressable
                  key={s}
                  accessibilityRole="button"
                  className={row}
                  onPress={() => {
                    setOpen(false);
                    onJump(s);
                  }}
                >
                  <Text className={s === stage ? "text-primary" : "text-foreground"} style={{ fontSize: 17, lineHeight: 22 }}>
                    {i + 1}. {STAGE_NAMES[s]}
                  </Text>
                  {s === stage ? <Text className="text-muted-foreground" style={{ fontSize: 13 }}>showing</Text> : null}
                </Pressable>
              ))}
              <View className="mx-inset my-stack h-hairline bg-border" />
              <Pressable
                accessibilityRole="button"
                className={row}
                onPress={() => {
                  setOpen(false);
                  onReplay();
                }}
              >
                <Text className="text-primary" style={{ fontSize: 17, lineHeight: 22 }}>Replay this section</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                className={row}
                onPress={() => {
                  setOpen(false);
                  onExit();
                }}
              >
                <Text className="text-destructive" style={{ fontSize: 17, lineHeight: 22 }}>Leave preview</Text>
              </Pressable>
            </ScrollView>
          </View>
        </View>
      ) : null}
    </>
  );
}
