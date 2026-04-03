import { MediaMixPage } from "@/src/features/media-mix/MediaMixPage";
import type { ApiResponse } from "@/src/features/media-mix/types/mediaMix.types";

// Sample API data - in production this would come from an actual API
const apiData: ApiResponse = {
  totalBudget: 10000000,
  stages: [
    {
      id: "AWARENESS",
      name: "AWARENESS (Top)",
      budget: 2500000,
      percentage: 25,
      channels: [
        {
          name: "Paid Social (Reach)",
          allocationPercent: 8,
          budget: 800000,
          target: ["TikTok (Spark Ads)", "Instagram (Reels ads)"],
          focus:
            "Massive reach on creative platforms. Focus on new products (e.g., S-Gel) or high-energy UGC compilation.",
          baseRoas: 2.5,
        },
        {
          name: "Online Video & CTV",
          allocationPercent: 10,
          budget: 1000000,
          target: ["YouTube (Bumper/Pre-roll)", "Connected TV"],
          focus:
            'High-impact, broad storytelling. Reinforce the "Uncap Your Creativity" message.',
          baseRoas: 2.0,
        },
        {
          name: "Display & Programmatic",
          allocationPercent: 4,
          budget: 400000,
          target: ["The Trade Desk", "Google Display Network"],
          focus:
            "High-frequency placement on lifestyle/DIY/Parenting sites. Focus on Back-to-School season.",
          baseRoas: 2.5,
        },
        {
          name: "Experiential & OOH",
          allocationPercent: 3,
          budget: 300000,
          target: [
            "Major Art Festivals",
            "BTS Events",
            "High-Traffic OOH (NYC/LA)",
          ],
          focus:
            "Create memorable brand experiences. Sponsoring creative zones at music or art festivals.",
          baseRoas: 1.5,
        },
      ],
    },
    {
      id: "CONSIDERATION",
      name: "CONSIDERATION (Mid)",
      budget: 3500000,
      percentage: 35,
      channels: [
        {
          name: "Influencer Marketing",
          allocationPercent: 12,
          budget: 1200000,
          target: ["TikTok", "Instagram", "Pinterest", "YouTube"],
          focus:
            "Partnership with micro-influencers in niche communities (Journaling, DIY, Sneaker Customization) to showcase product versatility.",
          baseRoas: 3.5,
        },
        {
          name: "Paid Social (Engagement)",
          allocationPercent: 10,
          budget: 1000000,
          target: [
            "Instagram (Carousel/Stories)",
            "Pinterest (Idea Pins)",
            "TikTok",
          ],
          focus:
            "Focus on video tutorials, complex art projects, and interactive polls to drive engagement and web traffic.",
          baseRoas: 3.0,
        },
        {
          name: "Paid Search (Generic SEM)",
          allocationPercent: 8,
          budget: 800000,
          target: ["Google Ads"],
          focus:
            'Targeting terms like "best markers for artists," "DIY crafts," "back to school supplies."',
          baseRoas: 4.0,
        },
        {
          name: "Content & SEO",
          allocationPercent: 5,
          budget: 500000,
          target: ["usbank.com Blog", "Financial Advisor Partners"],
          focus:
            'Development of long-form guides, financial planning templates, and "How-to" articles focused on credit building and wealth management.',
          baseRoas: 6.0,
        },
      ],
    },
    {
      id: "CONVERSION",
      name: "CONVERSION (Bottom)",
      budget: 3000000,
      percentage: 30,
      channels: [
        {
          name: "Retail Media",
          allocationPercent: 15,
          budget: 1500000,
          target: ["Amazon Ads", "Walmart Connect", "Target Roundel"],
          focus:
            "Crucial. Sponsored products and display ads on major retailer sites to capture immediate intent during BTS and holiday seasons.",
          baseRoas: 5.0,
        },
        {
          name: "Paid Search (Branded SEM)",
          allocationPercent: 5,
          budget: 500000,
          target: ["Google Ads", "Bing Ads"],
          focus:
            'Safeguarding branded terms like "US Bank," "Altitude Reserve," "US Bank checking."',
          baseRoas: 10.0,
        },
        {
          name: "Shopping Ads",
          allocationPercent: 6,
          budget: 600000,
          target: ["Google Shopping", "Bing Shopping"],
          focus:
            "Visually showcasing products with price and availability directly on search result pages.",
          baseRoas: 4.5,
        },
        {
          name: "Paid Social (Retargeting)",
          allocationPercent: 4,
          budget: 400000,
          target: [
            "Instagram (Catalog Ads)",
            "Facebook (Dynamic Product Ads)",
          ],
          focus:
            "Retargeting users who have visited usbank.com or financial aggregator sites with specific products they viewed.",
          baseRoas: 5.0,
        },
      ],
    },
    {
      id: "LOYALTY",
      name: "LOYALTY & ADVOCACY",
      budget: 1000000,
      percentage: 10,
      channels: [
        {
          name: "Organic Social & Community",
          allocationPercent: 4,
          budget: 400000,
          target: ["Instagram", "TikTok", "Pinterest"],
          focus:
            "Community management, actively responding to user content, running UGC contests, amplifying fan art to build a movement.",
          baseRoas: 4.0,
        },
        {
          name: "Email Marketing & CRM",
          allocationPercent: 3,
          budget: 300000,
          target: ["Klaviyo", "Mailchimp"],
          focus:
            'Developing a segmented newsletter (e.g., "U.S. Bank Insider") with exclusive financial tips, early product access, and loyalty rewards.',
          baseRoas: 3.5,
        },
        {
          name: "Customer Reviews & Advocacy",
          allocationPercent: 3,
          budget: 300000,
          target: ["Bazarrvoice", "Influencer Gifting"],
          focus:
            "Program to incentivize high-quality reviews on retail partner sites (Amazon, Walmart, Target) via product sampling.",
          baseRoas: 3.0,
        },
      ],
    },
  ],
};

export default function Page() {
  return <MediaMixPage apiData={apiData} />;
}
