export const businessProfile = {
  name: "Sakura Indigo Workshop",
  nameJp: "桜藍染工房",
  category: "Traditional Craft",
  hours: "10:00 – 18:00 (Closed Tuesdays)",
  location: "Higashiyama-ku, Kyoto",
  bookingUrl: "https://sakura-indigo-craft.jp/reserve",
  description:
    "体験工房で藍染めの伝統を学び、自分だけの作品を作り上げましょう。",
};

export const recentCampaigns = [
  {
    id: "cmp-001",
    target: "China – RedNote",
    status: "Completed",
    date: "2025-07-20",
    market: "China",
    platform: "RedNote",
  },
  {
    id: "cmp-002",
    target: "Singapore – Instagram",
    status: "Completed",
    date: "2025-07-15",
    market: "Singapore",
    platform: "Instagram",
  },
  {
    id: "cmp-003",
    target: "China – RedNote",
    status: "Processing",
    date: "2025-07-24",
    market: "China",
    platform: "RedNote",
  },
];

export const campaignTargets = [
  {
    id: "china-rednote",
    market: "China",
    platform: "RedNote",
    label: "China – RedNote",
    description: "Reach mainland Chinese travelers via Xiaohongshu",
  },
  {
    id: "singapore-instagram",
    market: "Singapore",
    platform: "Instagram",
    label: "Singapore – Instagram",
    description: "Target Singaporean experience-seekers on Instagram",
  },
];

export const agentStatuses = [
  {
    id: "research",
    name: "Research Agent",
    status: "completed" as const,
    progress: 100,
    logs: [
      "Retrieved RedNote trending keywords for Japanese crafts",
      "Analyzed top 10 RedNote posts about traditional dyeing",
      "Compiled market evidence report",
    ],
  },
  {
    id: "localization",
    name: "Localization Agent",
    status: "completed" as const,
    progress: 100,
    logs: [
      "Adapted source copy for Chinese audience",
      "Localized cultural references",
      "Generated platform-specific hashtags",
    ],
  },
  {
    id: "visual",
    name: "Visual Agent",
    status: "running" as const,
    progress: 68,
    logs: [
      "Processing source image",
      "Applying market-specific visual adjustments",
      "Generating carousel variants",
    ],
  },
  {
    id: "factcheck",
    name: "Fact Check Agent",
    status: "waiting" as const,
    progress: 0,
    logs: ["Awaiting visual generation...", "Ready to verify claims"],
  },
  {
    id: "packaging",
    name: "Packaging Agent",
    status: "waiting" as const,
    progress: 0,
    logs: ["Awaiting fact verification...", "Preparing campaign pack"],
  },
];

export const timelineSteps = [
  { id: 1, label: "Market Evidence Retrieved", status: "completed" },
  { id: 2, label: "Localization Complete", status: "completed" },
  { id: 3, label: "Visual Generated", status: "running" },
  { id: 4, label: "Fact Verification", status: "pending" },
  { id: 5, label: "Campaign Pack Ready", status: "pending" },
];

export const localizedCaption = {
  title: "在京都，亲手染出属于你的蓝色记忆",
  body: `来京都旅行，不只是看神社和樱花——你还可以走进百年蓝染工房，亲手体验传统的「型染め」技法。

我们的工作坊提供：
✅ 零基础也能完成的体验课程（约90分钟）
✅ 可带走自己染制的围巾或手帕
✅ 全中文指导，无需日语

📍 东山区・五年坂附近
🕙 每日 10:00–18:00 开放预约`,
  hashtags: [
    "#京都旅行",
    "#蓝染体验",
    "#日本传统工艺",
    "#京都必做",
    "#手作体验",
  ],
  cta: "立即预约 →",
};

export const evidenceReport = [
  {
    id: "ev-001",
    title: "RedNote Japanese Craft Trending Keywords",
    source: "Xiaohongshu Hot Search API",
    timestamp: "2025-07-24 14:32 UTC+8",
    confidence: "High",
    signal: "Traditional craft experiences rank #3 in Japan travel searches",
    verified: true,
  },
  {
    id: "ev-002",
    title: "Top RedNote Posts – Japanese Dyeing Workshops",
    source: "RedNote Content Analysis",
    timestamp: "2025-07-24 14:28 UTC+8",
    confidence: "High",
    signal: "Posts with hands-on craft content receive 2.3x more engagement",
    verified: true,
  },
  {
    id: "ev-003",
    title: "Chinese Traveler Preferences – Japan 2025",
    source: "CTrip Travel Insights Report",
    timestamp: "2025-07-20 09:00 UTC+8",
    confidence: "Medium",
    signal: "Experiential tourism up 45% YoY among Chinese visitors to Japan",
    verified: true,
  },
  {
    id: "ev-004",
    title: "Instagram Singapore – Japan Travel Trends",
    source: "Instagram Explore Data",
    timestamp: "2025-07-22 11:15 UTC+8",
    confidence: "Medium",
    signal: "Singaporean users show strong interest in authentic craft workshops",
    verified: false,
  },
];

export const campaignImages = [
  {
    id: "img-001",
    label: "Main Visual – Workshop Scene",
    url: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&h=600&fit=crop",
  },
  {
    id: "img-002",
    label: "Detail – Indigo Dyeing Process",
    url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=600&fit=crop",
  },
  {
    id: "img-003",
    label: "Result – Finished Craft Piece",
    url: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=800&h=600&fit=crop",
  },
];

export const activityTimeline = [
  {
    id: 1,
    action: "Campaign generated",
    target: "China – RedNote",
    time: "2 hours ago",
  },
  {
    id: 2,
    action: "Campaign generated",
    target: "Singapore – Instagram",
    time: "5 days ago",
  },
  {
    id: 3,
    action: "Business profile updated",
    target: "",
    time: "1 week ago",
  },
  {
    id: 4,
    action: "Source post uploaded",
    target: "",
    time: "1 week ago",
  },
];
