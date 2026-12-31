import { Pressable, Text, View } from "react-native";

import { impact } from "@/lib/haptics";
import { fonts, gift } from "@/lib/theme";
import { cn } from "@/lib/utils";

type GoldButtonProps = {
  label: string;
  onPress: () => void;
  /** `quiet` is an outline for a second action beside the main one. */
  variant?: "gold" | "quiet";
  className?: string;
};

export function GoldButton({ label, onPress, variant = "gold", className }: GoldButtonProps) {
  const gold = variant === "gold";
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        impact();
        onPress();
      }}
      className={cn(
        "min-h-[52px] min-w-[200px] items-center justify-center rounded-full px-group active:opacity-80",
        gold ? "bg-primary" : "border border-primary/50",
        className,
      )}
      style={gold ? { boxShadow: `0 0 28px rgba(214,170,92,0.35), 0 6px 16px rgba(0,0,0,0.35)` } : undefined}
    >
      <Text
        className={gold ? "text-primary-foreground" : "text-primary"}
        style={{ fontFamily: fonts.display, fontSize: 15, lineHeight: 20, letterSpacing: 2.5 }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

/** A thin gold rule with a diamond at its centre, the letter-writer's divider. */
export function Flourish({ width = 140 }: { width?: number }) {
  return (
    <View style={{ width, height: 12, flexDirection: "row", alignItems: "center", alignSelf: "center" }}>
      <View style={{ flex: 1, height: 1, backgroundColor: gift.gold, opacity: 0.5 }} />
      <View style={{ width: 7, height: 7, marginHorizontal: 8, backgroundColor: gift.gold, transform: [{ rotate: "45deg" }] }} />
      <View style={{ flex: 1, height: 1, backgroundColor: gift.gold, opacity: 0.5 }} />
    </View>
  );
}
