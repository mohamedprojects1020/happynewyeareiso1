import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Pressable, View, type GestureResponderEvent } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { tick } from "@/lib/haptics";
import { setMusicVolume, toggleMusic, useMusic } from "@/lib/music";
import { symbolProps } from "@/lib/symbols";
import { gift } from "@/lib/theme";

const TRACK = 120;

/** A small gold note in the corner once the song has begun: tap it for play or pause and the volume. */
export function MusicControl() {
  const insets = useSafeAreaInsets();
  const music = useMusic();
  const [open, setOpen] = useState(false);
  if (!music.started) return null;

  const slide = (e: GestureResponderEvent) => setMusicVolume((e.nativeEvent.locationX - 10) / (TRACK - 20));
  const chrome = {
    backgroundColor: "rgba(42,7,13,0.86)",
    borderColor: gift.glassEdge,
    boxShadow: "0 0 18px rgba(214,170,92,0.2), 0 4px 12px rgba(0,0,0,0.4)",
  } as const;

  return (
    <View style={{ position: "absolute", right: 12, top: insets.top + 8, flexDirection: "row", alignItems: "center" }}>
      {open ? (
        <View className="mr-stack min-h-[44px] flex-row items-center rounded-full border-hairline pl-inline pr-item" style={chrome}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={music.playing ? "Pause music" : "Play music"}
            onPress={() => {
              tick();
              toggleMusic();
            }}
            className="h-[44px] w-[44px] items-center justify-center active:opacity-60"
          >
            <SymbolView {...symbolProps(music.playing ? "pause.fill" : "play.fill")} size={20} tintColor={gift.goldBright} />
          </Pressable>
          <View
            accessible
            accessibilityRole="adjustable"
            accessibilityLabel="Music volume"
            accessibilityValue={{ min: 0, max: 100, now: Math.round(music.volume * 100) }}
            accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
            onAccessibilityAction={(e) => setMusicVolume(music.volume + (e.nativeEvent.actionName === "increment" ? 0.1 : -0.1))}
            onStartShouldSetResponder={() => true}
            onMoveShouldSetResponder={() => true}
            onResponderGrant={slide}
            onResponderMove={slide}
            style={{ width: TRACK, height: 44, justifyContent: "center" }}
          >
            <View pointerEvents="none" style={{ marginHorizontal: 10, height: 3, borderRadius: 2, backgroundColor: "rgba(245,233,211,0.2)" }}>
              <View style={{ width: `${music.volume * 100}%`, height: 3, borderRadius: 2, backgroundColor: gift.gold }} />
            </View>
            <View
              pointerEvents="none"
              style={{
                position: "absolute",
                left: 10 + music.volume * (TRACK - 20) - 7,
                width: 14,
                height: 14,
                borderRadius: 7,
                backgroundColor: gift.goldBright,
                boxShadow: "0 0 8px rgba(243,213,142,0.7)",
              }}
            />
          </View>
        </View>
      ) : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={open ? "Hide music controls" : "Music controls"}
        onPress={() => setOpen((v) => !v)}
        className="h-[44px] w-[44px] items-center justify-center rounded-full border-hairline active:opacity-70"
        style={chrome}
      >
        <SymbolView {...symbolProps(open ? "xmark" : "music.note")} size={20} tintColor={music.playing ? gift.goldBright : gift.creamSoft} />
      </Pressable>
    </View>
  );
}
