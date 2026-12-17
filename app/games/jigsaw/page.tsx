import ThemeWall from "../theme-wall";
import { GAME_CATEGORIES } from "@/lib/games";
import { gamePageMetadata, gameStructuredData } from "@/lib/game-seo";

const category = GAME_CATEGORIES.jigsaw;

export const metadata = gamePageMetadata(category);

export default function JigsawGamesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(gameStructuredData(category)),
        }}
      />
      <ThemeWall category={category} />
    </>
  );
}
