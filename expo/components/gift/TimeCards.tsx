import { Text, View } from "react-native";

import { RollingNumber } from "@/components/ui/RollingNumber";
import { fonts, gift } from "@/lib/theme";
import type { TimeParts } from "@/lib/time";

const pad = (n: number) => String(n).padStart(2, "0");

const UNITS: { key: keyof TimeParts; label: string }[] = [
  { key: "days", label: "DAYS" },
  { key: "hours", label: "HOURS" },
  { key: "minutes", label: "MINUTES" },
  { key: "seconds", label: "SECONDS" },
];

/** Four glass cards whose gold figures roll as the seconds pass. */
export function TimeCards({ parts }: { parts: TimeParts }) {
  return (
    <View
      className="flex-row gap-stack self-stretch"
      accessible
      accessibilityLabel={UNITS.map((u) => `${parts[u.key]} ${u.label.toLowerCase()}`).join(", ")}
    >
      {UNITS.map((unit) => (
        <View
          key={unit.key}
          className="flex-1 items-center rounded-card border-hairline py-inset"
          style={{
            backgroundColor: gift.glass,
            borderColor: gift.glassEdge,
            boxShadow: "0 0 24px rgba(214,170,92,0.10), inset 0 1px 0 rgba(245,233,211,0.10)",
          }}
        >
          <RollingNumber value={parts[unit.key]} format={pad} size={30} weight="medium" color={gift.goldBright} fontFamily={fonts.figure} />
          <Text
            allowFontScaling={false}
            style={{ fontFamily: fonts.display, fontSize: 10, lineHeight: 14, letterSpacing: 1.4, color: gift.creamSoft, marginTop: 6 }}
          >
            {unit.label}
          </Text>
        </View>
      ))}
    </View>
  );
}
