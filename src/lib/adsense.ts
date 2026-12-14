export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || '';

export const DEFAULT_AD_SLOT =
  process.env.NEXT_PUBLIC_ADSENSE_SLOT_DEFAULT ||
  process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_MID ||
  '2477477066';

export const ADSENSE_SLOTS = {
  homeMid: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_MID || DEFAULT_AD_SLOT,
  homeBottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_BOTTOM || DEFAULT_AD_SLOT,
  articleMid: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_MID || DEFAULT_AD_SLOT,
  articleBottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_BOTTOM || DEFAULT_AD_SLOT,
  listingBottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_LISTING_BOTTOM || DEFAULT_AD_SLOT,
  profileBottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_PROFILE_BOTTOM || DEFAULT_AD_SLOT,
  toolsBottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOLS_BOTTOM || DEFAULT_AD_SLOT,
} as const;

export const hasDedicatedInArticleSlot = Boolean(
  process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_MID,
);
