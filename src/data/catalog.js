import { Category, Product, TrackProduct, WearProduct } from "../models/storeModels";

export const categories = [
  new Category("music", "Music", "Albums, posters and playable track cards"),
  new Category("apparel", "Apparel", "Washed hoodies, tees and tour clothes"),
  new Category("accessories", "Accessories", "Patches, chains, masks and stickers"),
];

export const products = [
  new TrackProduct("track-shinners", "SHINNERS13 track card", 9, "music", "2017 breakout single with a raw horrorcore/trap-metal pulse.", "https://open.spotify.com/embed/track/2ETnI2LP8XPJJWi5onUQYW"),
  new TrackProduct("track-draino", "DRAINO feat. Denzel Curry", 11, "music", "Melodic pressure, dread and mosh-pit energy from Vol. 2.", "https://open.spotify.com/embed/track/3xkHsmpQCBMytMJNiDf3Ii"),
  new TrackProduct("track-yellow", "YELLOW PISS track card", 8, "music", "A noisy, abrasive Vol. 3 era anthem built for violent bass.", "https://open.spotify.com/embed/track/5It63u7o3vEah0bYRx2Qos"),
  new TrackProduct("track-screaming", "SCREAMING AT THE RAIN", 10, "music", "One of the duo's most emotional cuts: rage, grief and alienation.", "https://open.spotify.com/embed/track/6RVzNy3lH7NcRrCwMlGk3K"),
  new WearProduct("hoodie-red", "Graffiti washed zip hoodie", 95, "apparel", "Red acid-wash hoodie inspired by official store drops.", ["S", "M", "L", "XL"]),
  new WearProduct("tee-logo", "City Morgue logo tee", 38, "apparel", "Black tee with distressed logo print.", ["S", "M", "L", "XL"]),
  new Product("patch-war", "Wardog patch set", 18, "accessories", "Canvas patches for jackets, bags and battle vests."),
  new Product("chain-sleeze", "Sleeze chain accessory", 32, "accessories", "Chrome-toned accessory with industrial attitude."),
  new Product("poster-mba", "My Bloody America poster", 24, "music", "Album-era wall print with red-black tour energy."),
  new Product("mask-toxic", "Toxic Boogaloo face mask", 22, "accessories", "Stage-inspired mask for a loud outfit finish."),
];

export const tracks = [
  {
    id: "shinners",
    title: "SHINNERS13",
    year: "2017",
    album: "City Morgue Vol 1: Hell or High Water",
    cover: "https://i.scdn.co/image/ab67616d0000b273d6bfd532a7f07f18d5242e32",
    embed: "https://open.spotify.com/embed/track/2ETnI2LP8XPJJWi5onUQYW",
    story: "The early viral spark: blown-out bass, shouted hooks and video imagery that made the duo feel dangerous before the debut album landed.",
  },
  {
    id: "33rd",
    title: "33RD BLAKK GLASS",
    year: "2018",
    album: "Vol. 1 era",
    cover: "https://i.scdn.co/image/ab67616d0000b273d6bfd532a7f07f18d5242e32",
    embed: "https://open.spotify.com/embed/track/3iGNoYfOmXlmgnGlyq8YGm",
    story: "A statement single where metal riffs and New York street rap collide: less polish, more impact.",
  },
  {
    id: "draino",
    title: "DRAINO",
    year: "2019",
    album: "City Morgue Vol 2: As Good as Dead",
    cover: "https://i.scdn.co/image/ab67616d0000b273c8f06a46bc7cc0335ea1a674",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/8f/3b/60/8f3b605f-ab87-260f-b890-6a6e713a09bb/mzaf_17647657926879874789.plus.aac.p.m4a",
    story: "A darker, more melodic expansion with Denzel Curry: pain, paranoia and aggression without losing the mosh energy.",
  },
  {
    id: "yellow",
    title: "YELLOW PISS",
    year: "2021",
    album: "City Morgue Volume 3: Bottom of the Barrel",
    cover: "https://i.scdn.co/image/ab67616d0000b273089b18a1b7af8a9c4e03dd19",
    embed: "https://open.spotify.com/embed/track/5It63u7o3vEah0bYRx2Qos",
    story: "A compact blast of ugly distortion and chant-like delivery, showing how far the duo could push abrasive rap.",
  },
];

export const timeline = [
  ["2016", "ZillaKami and SosMula form City Morgue in New York, fusing trap, hardcore rap, punk and metal aesthetics."],
  ["2017", "Early singles and videos, especially SHINNERS13, spread through underground rap circles and YouTube controversy."],
  ["2018", "Vol. 1: Hell or High Water arrives through Hikari-ULTRA/Republic, turning internet chaos into a defined album world."],
  ["2019", "Vol. 2: As Good as Dead gives the project a bigger chart moment and wider rock/rap crossover audience."],
  ["2020-2021", "Toxic Boogaloo and Vol. 3 sharpen the group's violent, distorted production and apocalyptic branding."],
  ["2023", "My Bloody America becomes the final full City Morgue album cycle, followed by heavy touring."],
  ["2024", "The duo's activity winds down; ZillaKami and SosMula focus on separate solo lanes and the project is treated as inactive."],
];

export const concerts = [
  "City Morgue: My Bloody America U.S. Tour 2024",
  "City Morgue: As Good As Dead Tour",
  "City Morgue: Grey Day appearances",
  "ZillaKami solo festival and club sets",
  "SosMula solo Sleez Religion era shows",
];
