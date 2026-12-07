import {
  Anton,
  Archivo_Black,
  Bebas_Neue,
  Chivo,
  Cormorant_Garamond,
  Darker_Grotesque,
  Familjen_Grotesk,
  Geist,
  Gloock,
  IBM_Plex_Sans,
  Inter_Tight,
  Italiana,
  Lexend,
  Outfit,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Rubik_Mono_One,
  Sora,
  Space_Mono,
  Work_Sans,
  Young_Serif,
  Bricolage_Grotesque,
  DM_Sans,
  DM_Serif_Display,
  Fraunces,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Manrope,
  Space_Grotesk,
  Syne,
  Unbounded,
} from "next/font/google";

// Every font the tweaks panel can pick. Only the defaults are preloaded.
const bricolage = Bricolage_Grotesque({ variable: "--f-bricolage", subsets: ["latin"], preload: false });
const syne = Syne({ variable: "--f-syne", subsets: ["latin"], preload: false });
const fraunces = Fraunces({ variable: "--f-fraunces", subsets: ["latin"], style: ["normal", "italic"] });
const anton = Anton({ variable: "--f-anton", subsets: ["latin"], weight: "400", preload: false });
const unbounded = Unbounded({ variable: "--f-unbounded", subsets: ["latin"], preload: false });
const instrument = Instrument_Serif({ variable: "--f-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"], preload: false });
const dmSerif = DM_Serif_Display({ variable: "--f-dmserif", subsets: ["latin"], weight: "400", style: ["normal", "italic"], preload: false });
const spaceGrotesk = Space_Grotesk({ variable: "--f-space", subsets: ["latin"], preload: false });
const dmSans = DM_Sans({ variable: "--f-dmsans", subsets: ["latin"], preload: false });
const inter = Inter({ variable: "--f-inter", subsets: ["latin"], preload: false });
const manrope = Manrope({ variable: "--f-manrope", subsets: ["latin"], preload: false });
const mono = JetBrains_Mono({ variable: "--f-mono", subsets: ["latin"], preload: false });

const archivoBlack = Archivo_Black({ subsets: ["latin"], preload: false, variable: "--f-archivo", weight: "400" });
const bebas = Bebas_Neue({ subsets: ["latin"], preload: false, variable: "--f-bebas", weight: "400" });
const playfair = Playfair_Display({ subsets: ["latin"], preload: false, variable: "--f-playfair", style: ["normal", "italic"] });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], preload: false, variable: "--f-cormorant", weight: ["400", "500", "600"], style: ["normal", "italic"] });
const gloock = Gloock({ subsets: ["latin"], preload: false, variable: "--f-gloock", weight: "400" });
const youngSerif = Young_Serif({ subsets: ["latin"], preload: false, variable: "--f-youngserif", weight: "400" });
const rubikMono = Rubik_Mono_One({ subsets: ["latin"], preload: false, variable: "--f-rubikmono", weight: "400" });
const familjen = Familjen_Grotesk({ subsets: ["latin"], preload: false, variable: "--f-familjen" });
const darker = Darker_Grotesque({ subsets: ["latin"], preload: false, variable: "--f-darker" });
const italiana = Italiana({ subsets: ["latin"], preload: false, variable: "--f-italiana", weight: "400" });
const interTight = Inter_Tight({ subsets: ["latin"], preload: false, variable: "--f-intertight" });
const outfit = Outfit({ subsets: ["latin"], variable: "--f-outfit" });
const sora = Sora({ subsets: ["latin"], preload: false, variable: "--f-sora" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], preload: false, variable: "--f-jakarta" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], preload: false, variable: "--f-plex", weight: ["400", "500", "600"] });
const workSans = Work_Sans({ subsets: ["latin"], preload: false, variable: "--f-worksans" });
const geist = Geist({ subsets: ["latin"], preload: false, variable: "--f-geist" });
const spaceMono = Space_Mono({ subsets: ["latin"], preload: false, variable: "--f-spacemono", weight: ["400", "700"] });
const lexend = Lexend({ subsets: ["latin"], preload: false, variable: "--f-lexend" });
const chivo = Chivo({ subsets: ["latin"], preload: false, variable: "--f-chivo" });

export const fontVariables = [
  bricolage, syne, fraunces, anton, unbounded, instrument, dmSerif,
  spaceGrotesk, dmSans, inter, manrope, mono,
  archivoBlack, bebas, playfair, cormorant, gloock, youngSerif, rubikMono,
  familjen, darker, italiana, interTight, outfit, sora, jakarta, plex,
  workSans, geist, spaceMono, lexend, chivo,
]
  .map((f) => f.variable)
  .join(" ");
