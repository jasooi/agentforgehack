import "dotenv/config";
import { buildCampaignPack } from "@/agents/orchestrator";

/**
 * Run the whole agent pipeline from the terminal — no frontend needed.
 *   npm run agent:smoke
 * Works out of the box (mock search) even before you wire any keys.
 */
async function main() {
  const pack = await buildCampaignPack({
    target: "china-rednote", // try "singapore-instagram" too
    business: {
      name: "Kotani Kiln",
      category: "Kiyomizu-yaki pottery workshop",
      location: "Higashiyama, Kyoto",
      hours: "10:00-17:00, closed Wednesdays",
      trustedFacts: [
        "90-minute hand-building experience, no wheel required",
        "Fee 4,500 yen per person, includes firing and domestic shipping",
        "English-speaking instructor available on weekends",
      ],
    },
    sourceCopyJa:
      "清水焼の窯元で、手びねり陶芸体験。初心者歓迎、90分で湯のみやお茶碗を作れます。焼き上がりは後日発送します。",
    bookingUrl: "https://example.com/book/kotani",
    onStep: (e) => console.error("[step]", JSON.stringify(e)),
  });

  console.log("\n===== CAMPAIGN PACK =====\n");
  console.log(JSON.stringify(pack, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
