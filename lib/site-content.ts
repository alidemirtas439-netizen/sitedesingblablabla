// All visitor-facing product copy and prices live here so they can be changed in one place.

// Discord invite link. While it is empty, the Join button only shows a notice.
export const discordUrl = "https://discord.gg/ummNKgyHSx";

export const plan = {
  name: "Monthly",
  price: "$10",
  period: "per month",
  note: "One membership. Everything included.",
  perks: [
    "Movement",
    "Aimbot",
    "Triggerbot",
    "Seeded Trigger",
    "World Modulations",
    "Skinchanger",
    "Rich Misc Features",
    "Lua API",
  ],
} as const;

export const features = [
  {
    title: "Movement",
    tag: "Movement",
    text: "Best movement features: subtick bhop, jumpbug, edgebug, pixelsurf, and more!",
  },
  {
    title: "Aimbot",
    tag: "Aim",
    text: "Subtle, configurable aiming assistance with smooth curves, FOV/reaction tuning, and recoil control.",
  },
  {
    title: "Triggerbot",
    tag: "Aim",
    text: "Fast, customizable trigger timing, hitchance/delay settings, and clean target checks.",
  },
  {
    title: "Seeded Trigger",
    tag: "Aim",
    text: "Spread-seed-aware trigger logic that checks weapon spread/seed state before firing.",
  },
  {
    title: "World Modulations",
    tag: "Visuals",
    text: "Lighting, atmosphere, sky/fog/prop/material tuning, and visual modulation controls.",
  },
  {
    title: "Skinchanger",
    tag: "Inventory",
    text: "Weapon, knife, glove, and agent customization with wear, seed, and float/nametag support.",
  },
  {
    title: "Rich Misc Features",
    tag: "Utility",
    text: "Practical match utilities, HUD/viewmodel tweaks, config/preset management, and quality-of-life extras.",
  },
  {
    title: "Lua API",
    tag: "Scripting",
    text: "Full Lua scripting support for custom modules, automation, and extensions. Write your own scripts and extend the menu.",
  },
] as const;

export const faqs = [
  {
    q: "What does the membership include?",
    a: "Every HushHook feature and the Lua API, for $10 a month. There are no tiers or add-ons.",
  },
  {
    q: "Is there a rage mode?",
    a: "No. HushHook is a legit and movement internal.",
  },
  {
    q: "Can I write my own scripts?",
    a: "Yes. The Lua API is part of the membership and supports custom modules, automation, and extensions.",
  },
  {
    q: "How do payments work?",
    a: "All memberships and payments are handled through our Discord server. Join, open a purchase request, and the team takes you through payment there.",
  },
  {
    q: "How quickly do I get access?",
    a: "Access is granted in Discord as soon as your payment is confirmed.",
  },
  {
    q: "Where can I ask questions or get help?",
    a: "Join our Discord. The link is at the bottom of this page.",
  },
] as const;

export const purchaseNotice = {
  title: "Continue on Discord",
  text: "You are being redirected to our Discord server to complete your purchase. All memberships and payments are handled securely through Discord.",
  action: "Continue to Discord",
} as const;

export const trust = [
  {
    title: "Private & Secure",
    points: ["Privacy-first architecture", "Discreet access", "Regular updates"],
  },
  {
    title: "We Value Our Customers",
    points: ["Fast support", "Community-driven improvements", "Reliable assistance"],
  },
] as const;

export const steps = ["Join Discord", "Get Membership", "Load & Play"] as const;
