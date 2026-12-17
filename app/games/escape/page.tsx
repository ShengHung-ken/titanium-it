import type { Metadata } from "next";
import ThemeWall from "../theme-wall";
import { GAME_CATEGORIES } from "@/lib/games";

export const metadata: Metadata = {
  title: "線上解謎｜迷霧之門 MIST GATE",
  description:
    "穿越迷霧，揭開真相。迷霧之門線上密室逃脫：第一人稱 3D 密室《霧鐘古堡》，手機瀏覽器點開即玩。",
  alternates: { canonical: "/games/escape" },
};

export default function EscapeGamesPage() {
  return <ThemeWall category={GAME_CATEGORIES.escape} />;
}
