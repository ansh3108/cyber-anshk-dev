"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import {
  ActivityCalendar as ReactActivityCalendar,
  type Activity,
} from "react-activity-calendar";

const LIGHT_THEME = ["#C9BFA8", "#C5F06E", "#93E03A", "#4FCB2F", "#1F7A33"];
const DARK_THEME = ["#443A2B", "#2F6B3A", "#4C9A3F", "#7BCF4A", "#B8F34A"];

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export function ActivityCalendar({ data }: { data: Activity[] }) {
  const { resolvedTheme } = useTheme();
  // Hydration-safe "is mounted" check: render the light palette on the
  // server, then switch to the resolved theme once hydrated.
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <ReactActivityCalendar
      data={data}
      colorScheme={isDark ? "dark" : "light"}
      fontSize={12}
      blockRadius={1}
      showColorLegend={false}
      showTotalCount={false}
      theme={{
        light: LIGHT_THEME,
        dark: DARK_THEME,
      }}
    />
  );
}
