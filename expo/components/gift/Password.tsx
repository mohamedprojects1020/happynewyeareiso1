import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Input } from "@/components/ui/Input";
import { checkPassword } from "@/lib/gift";
import { success } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { symbolProps } from "@/lib/symbols";
import { fonts, gift } from "@/lib/theme";

import { Backdrop } from "./Backdrop";
import { GoldButton } from "./GoldButton";
import { Particles } from "./Particles";
import { Reveal } from "./Reveal";

type PasswordProps = {
  onUnlock: () => void;
  title?: string;
  /** Decides whether what was typed opens the lock. */
  check?: (input: string) => boolean;
  action?: string;
  onCancel?: () => void;
};

export function Password({ onUnlock, title = "ENTER THE PASSWORD", check = checkPassword, action = "UNLOCK", onCancel }: PasswordProps) {
  const insets = useSafeAreaInsets();
  const [value, setValue] = useState("");
  const [wrong, setWrong] = useState(false);
  const shake = useSharedValue(0);
  const shaking = useAnimatedStyle(() => ({ transform: [{ translateX: shake.value }] }));

  const submit = () => {
    if (check(value)) {
      success();
      onUnlock();
      return;
    }
    setWrong(true);
    shake.value = withSequence(
      withTiming(-10, { duration: 60 }),
      withTiming(10, { duration: 70 }),
      withTiming(-7, { duration: 70 }),
      withTiming(7, { duration: 70 }),
      withTiming(0, { duration: 60 }),
    );
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <Backdrop light={0.4} />
      <Particles count={14} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          readable,
          { flexGrow: 1, justifyContent: "center", alignItems: "center", paddingTop: insets.top + 32, paddingBottom: insets.bottom + 32 },
        ]}
        className="px-margin"
      >
        <Reveal duration={1200}>
          <View
            className="h-[72px] w-[72px] items-center justify-center rounded-full border-hairline"
            style={{ borderColor: gift.glassEdge, backgroundColor: gift.glass, boxShadow: "0 0 36px rgba(214,170,92,0.28)" }}
          >
            <SymbolView {...symbolProps("lock.fill")} size={28} tintColor={gift.goldBright} />
          </View>
        </Reveal>
        <Reveal delay={250} duration={1200} style={{ marginTop: 32 }}>
          <Text style={{ fontFamily: fonts.display, fontSize: 20, lineHeight: 28, letterSpacing: 4, color: gift.goldBright, textAlign: "center" }}>
            {title}
          </Text>
        </Reveal>
        <Reveal delay={500} duration={1200} style={{ marginTop: 32, alignSelf: "stretch", alignItems: "center" }}>
          <Animated.View style={[{ alignSelf: "stretch", maxWidth: 320, width: "100%", marginHorizontal: "auto" }, shaking]}>
            <Input
              value={value}
              onChangeText={(text) => {
                setValue(text);
                setWrong(false);
              }}
              onSubmitEditing={submit}
              secureTextEntry
              keyboardType="number-pad"
              returnKeyType="done"
              autoCorrect={false}
              autoComplete="off"
              accessibilityLabel="Password"
              placeholder="• • • • • • •"
              className="min-h-[56px] rounded-full border border-primary/40 bg-input text-center text-xl text-foreground"
              style={{ letterSpacing: 6, boxShadow: wrong ? "0 0 22px rgba(255,160,140,0.35)" : "0 0 22px rgba(214,170,92,0.18)" }}
            />
          </Animated.View>
          <View style={{ minHeight: 44, justifyContent: "center" }}>
            {wrong ? (
              <Reveal duration={300} rise={4}>
                <Text className="text-center text-destructive" style={{ fontFamily: fonts.display, fontSize: 15, lineHeight: 22, letterSpacing: 0.5 }}>
                  That is not the one. Try again.
                </Text>
              </Reveal>
            ) : null}
          </View>
          <GoldButton label={action} onPress={submit} />
          {onCancel ? <GoldButton label="CANCEL" variant="quiet" onPress={onCancel} className="mt-item" /> : null}
        </Reveal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
