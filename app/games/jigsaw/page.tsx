import type { Metadata } from "next";
import ThemeWall from "../theme-wall";
import { GAME_CATEGORIES } from "@/lib/games";

export const metadata: Metadata = {
  title: "拼圖解謎｜The Lost Truth 遺失的真相",
  description:
    "拼好照片，找回消失的信。五種類型、共三十關拼圖解謎，每關 3 道觀察推理題，手機電腦都能玩。",
  alternates: { canonical: "/games/jigsaw" },
};

export default function JigsawGamesPage() {
  return <ThemeWall category={GAME_CATEGORIES.jigsaw} />;
}
