export interface Tip {
  id: string;
  title: string;
  content: string;
  category: string;
  type: "tip" | "avoid";
  tags: string[];
}

export const tipsData: Tip[] = [
  // Posting and Content Creation Tips
  {
    id: "niche-expertise",
    title: "Focus on One Niche Subject",
    content:
      "Focus on one niche subject you know deeply (e.g., plumbing, menswear, Indian food); post one unexpected insight daily in under 5 sentences for 6 months to build expertise and get promoted by the algorithm.",
    category: "Content Creation",
    type: "tip",
    tags: ["niche", "expertise", "algorithm"],
  },
  {
    id: "medium-form-content",
    title: "Use Medium-Form Content",
    content:
      "Use medium-form content (1-2 paragraphs) to hook readers without losing them—short enough to explain an idea, long enough to provoke reactions.",
    category: "Content Creation",
    type: "tip",
    tags: ["content-length", "engagement"],
  },
  {
    id: "balance-content-strategy",
    title: "Balance Content Strategy (80/20 Rule)",
    content:
      "Balance your content: 80% niche expertise/thought leadership for depth, 20% humor/shitposts for reach. This builds emotional connections while maintaining authority and broad visibility.",
    category: "Content Creation",
    type: "tip",
    tags: ["balance", "engagement", "strategy", "reach"],
  },
  {
    id: "provoke-discussion",
    title: "Craft Posts to Provoke Discussion",
    content:
      "Craft posts to provoke discussion rather than standalone statements—the comments section is where the real value emerges.",
    category: "Content Creation",
    type: "tip",
    tags: ["engagement", "discussion", "value"],
  },
  {
    id: "start-as-replyguy",
    title: 'Start as a "Replyguy"',
    content:
      'Hone your style by starting as a "replyguy" in obscurity, adapting through algorithm changes and trends like the "Thread Boy Epidemic."',
    category: "Content Creation",
    type: "tip",
    tags: ["strategy", "growth", "adaptation"],
  },
  {
    id: "be-funny-human",
    title: "Be Funny and Human",
    content:
      "Be funny and human in your posting; humor helps survive PR crises and reduces risk if you don't take yourself too seriously.",
    category: "Content Creation",
    type: "tip",
    tags: ["personality", "humor", "risk-management"],
  },

  // Growth and Monetization Strategies
  {
    id: "demonstrate-knowledge",
    title: "Demonstrate Superior Knowledge",
    content:
      "Use X to demonstrate superior knowledge and skip the status ladder, proving smarts faster than traditional years of grinding.",
    category: "Growth & Monetization",
    type: "tip",
    tags: ["expertise", "credibility", "efficiency"],
  },
  {
    id: "invest-in-network",
    title: "Invest Heavily in Your X Network",
    content:
      "Invest heavily in your X network; it's the highest-upside platform due to AI-powered interest matching, turning subcultures into full communities.",
    category: "Growth & Monetization",
    type: "tip",
    tags: ["networking", "ai", "communities"],
  },
  {
    id: "follow-characters",
    title: 'Follow "Characters" Over Niches',
    content:
      'X thrives on "characters" over strict niches—follow recurring personalities in unexpected areas (e.g., real estate) for engaging, TV-show-like experiences.',
    category: "Growth & Monetization",
    type: "tip",
    tags: ["personality", "engagement", "strategy"],
  },
  {
    id: "steal-modernize",
    title: "Steal and Modernize Ideas",
    content:
      "Steal proven ideas (e.g., from Paul Graham) but modernize them with current examples while developing your own voice.",
    category: "Growth & Monetization",
    type: "tip",
    tags: ["strategy", "content", "voice"],
  },
  {
    id: "post-everyday-subjects",
    title: "Post About Everyday Subjects",
    content:
      "For broader reach, post about everyday subjects like furniture or food—it's not \"LinkedIn,\" it's building authentic connections.",
    category: "Growth & Monetization",
    type: "tip",
    tags: ["reach", "authenticity", "connection"],
  },
  {
    id: "use-visual-proof",
    title: "Use Visual Proof for Credibility",
    content:
      "Attach screenshots, charts, or memes to prove your points—visuals in posts double engagement and build credibility (e.g., App Store rankings, metrics screenshots).",
    category: "Content Creation",
    type: "tip",
    tags: ["visuals", "credibility", "engagement"],
  },
  {
    id: "reply-to-50-percent",
    title: "Reply to 50%+ of Interactions",
    content:
      "Reply to at least half of your interactions—this builds loyalty, turns users into advocates, and your replies often go viral, exposing your main posts to new audiences.",
    category: "Growth & Monetization",
    type: "tip",
    tags: ["engagement", "community", "viral"],
  },
  {
    id: "post-mid-week-peak",
    title: "Post Mid-Week for Maximum Reach",
    content:
      "Post consistently mid-week for peak reach—daily posting with mid-week focus aligns with when your audience is most active and engaged.",
    category: "Content Creation",
    type: "tip",
    tags: ["timing", "consistency", "reach"],
  },
  {
    id: "build-long-term-authority",
    title: "Build for Long-Term Authority, Not Quick Wins",
    content:
      "Use X to prove value and build authority over time—the endgame is charging for endorsements/consulting as the 'world's expert' in your niche.",
    category: "Growth & Monetization",
    type: "tip",
    tags: ["authority", "monetization", "strategy"],
  },
  {
    id: "unite-global-audience",
    title: "Create Unifying Content for Global Reach",
    content:
      "Post content that unites global users rather than fragmenting by region or politics—X rewards unifying content that appeals to broad audiences.",
    category: "Growth & Monetization",
    type: "tip",
    tags: ["global", "unifying", "reach"],
  },
  {
    id: "post-now-topics",
    title: "Focus on 'Now' Topics and Trends",
    content:
      "Post about current trends, personal wins, or timely topics to ride platform momentum—X's growth amplifies everyone, so align with the platform's energy.",
    category: "Content Creation",
    type: "tip",
    tags: ["timing", "trends", "momentum"],
  },

  // What to Avoid
  {
    id: "avoid-ai-generated-content",
    title: "Avoid AI-Generated Content and Profiles",
    content:
      "Steer clear of AI-generated profiles, avatars, bots, or spam—they distort worldviews, get eliminated, and authenticity matters for long-term success.",
    category: "What to Avoid",
    type: "avoid",
    tags: ["ai", "spam", "authenticity", "bots"],
  },
  {
    id: "avoid-low-quality-spam",
    title: "Don't Post Low-Quality Spam Content",
    content:
      'Don\'t post LinkedIn-style threads, AI hype, "threadboy" spam, or generic motivational quotes—this gets deboosted as low-quality content. Post useful information instead.',
    category: "What to Avoid",
    type: "avoid",
    tags: ["spam", "quality", "algorithm", "content-quality"],
  },
  {
    id: "avoid-liking-own-posts",
    title: "Don't Like Your Own Posts",
    content:
      "Avoid liking your own posts—the algorithm halves your reputation score as a penalty.",
    category: "What to Avoid",
    type: "avoid",
    tags: ["algorithm", "reputation", "penalty"],
  },
  {
    id: "avoid-gifs-2025",
    title: "Skip GIFs in 2025",
    content: "Skip GIFs in 2025; they're seen as super cringe and outdated.",
    category: "What to Avoid",
    type: "avoid",
    tags: ["trends", "content", "outdated"],
  },
  {
    id: "avoid-instagram-sharing",
    title: "Limit Instagram Sharing",
    content:
      "Don't share to Instagram more than 3 times if you want to maintain visibility (it triggers restrictions).",
    category: "What to Avoid",
    type: "avoid",
    tags: ["cross-posting", "restrictions", "visibility"],
  },
  {
    id: "avoid-unsolicited-advice",
    title: "Avoid Unsolicited Advice",
    content:
      "Beware of unsolicited advice or over-seriousness; it increases PR vulnerability and makes you seem less human.",
    category: "What to Avoid",
    type: "avoid",
    tags: ["advice", "pr", "personality"],
  },
  {
    id: "avoid-mandatory-profile-pics",
    title: "Don't Require Profile Pics for New Users",
    content:
      "For new users, ignore requiring profile pics in onboarding—it causes high drop-off; prefill from contacts instead.",
    category: "What to Avoid",
    type: "avoid",
    tags: ["onboarding", "ux", "drop-off"],
  },
  {
    id: "avoid-selling-engagement",
    title: "Don't Sell Likes or Followers",
    content:
      "Avoid 'selling likes/followers' posts—this leads to instant suspension and is considered the 'scourge' of the platform.",
    category: "What to Avoid",
    type: "avoid",
    tags: ["spam", "suspension", "authenticity"],
  },
  {
    id: "avoid-blaming-algorithm",
    title: "Don't Blame Algorithm Without Reflection",
    content:
      "If reach drops, check your content first—'What if the algo never changed and it was you?' Focus on resonance, not excuses.",
    category: "What to Avoid",
    type: "avoid",
    tags: ["algorithm", "self-reflection", "content-quality"],
  },
  {
    id: "avoid-100-percent-style",
    title: "Don't Go All-In on One Style",
    content:
      "Avoid 100% serious or 100% memes—balance is key for depth (expertise) and reach (fun). Pure spam or overly political content fragments audiences.",
    category: "What to Avoid",
    type: "avoid",
    tags: ["balance", "fragmentation", "strategy"],
  },
];

export const categories = [
  "All",
  "Content Creation",
  "Growth & Monetization",
  "What to Avoid",
];

export const tipTypes = [
  { value: "all", label: "All" },
  { value: "tip", label: "Tips" },
  { value: "avoid", label: "What to Avoid" },
];
