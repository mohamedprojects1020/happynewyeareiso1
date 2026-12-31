import { useEffect, type ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from "react-native-reanimated";

type RevealProps = {
  delay?: number;
  duration?: number;
  /** Points it rises while appearing. */
  rise?: number;
  /** Starts this much larger or smaller and settles to its size. */
  from?: number;
  /** Layout only: opacity and transform belong to the reveal. */
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/** Content that appears softly after `delay` ms and stays. */
export function Reveal({ delay = 0, duration = 1000, rise = 10, from = 1, style, children }: RevealProps) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withDelay(delay, withTiming(1, { duration, easing: Easing.out(Easing.cubic) }));
  }, [delay, duration, p]);
  const animated = useAnimatedStyle(() => ({
    opacity: p.value,
    transform: [{ translateY: (1 - p.value) * rise }, { scale: from + (1 - from) * p.value }],
  }));
  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}
