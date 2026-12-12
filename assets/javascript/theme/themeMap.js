const THEMES = {
    Pink: {
        accent: "#ae008c",
        defaultBg: "LoveCity"
    },
    Aqua: {
        accent: "#00ae70",
        defaultBg: "CarrierHasArrived"
    },
    Blue: {
        accent: "#006cae",
        defaultBg: "spacebg"
    },
    Cyan: {
        accent: "#00ae95",
        defaultBg: "spacebg"
    },
    DeepBlue: {
        accent: "#0000ae",
        defaultBg: "spacebg"
    },
    Golden: {
        accent: "#ae7300",
        defaultBg: "DivineIntervention"
    },
    Green: {
        accent: "#00ae22",
        defaultBg: "Citadel"
    },
    Monochrome: {
        accent: "#575757", //between "#575757" and "white", settle on one later
        defaultBg: "aero" //between aero, Inkatan and monochrome
    },
    Orange: {
        accent: "#ae3c00",
        defaultBg: "CrimsonHills"
    },
    Purple: {
        accent: "#6700ae",
        defaultBg: "Creation"
    },
    Red: {
        accent: "#ae000c",
        defaultBg: "spacebg"
    }
}  

const BACKGROUNDS = [
    { id: "AmethystIsle", label: "Amethyst Isle" },
    { id: "CarrierHasArrived", label: "Carrier Has Arrived" },
    { id: "Creation", label: "Creation", icon: "Creation.png" },
    { id: "CrimsonHills", label: "Crimson Hills" },
    { id: "CrystallinePlain", label: "Crystalline Plain" },
    { id: "Expea", label: "Expea" },
    { id: "FrutigerForgetro", label: "Frutiger Forgetro" },
    { id: "GraveMark", label: "Grave Mark" },
    { id: "Jerka&Taylor", label: "Jerka & Taylor", icon: "Jerka&Taylor.png" },
    { id: "LittleInkaLeft", label: "Little Inka (Left)", icon: "LittleInka.png"  },
    { id: "LittleInkaRight", label: "Little Inka (Right)", icon: "LittleInka.png"  },
    { id: "Lubidvia", label: "Lubidvia" },
    { id: "LoveCity", label: "Love City" },
    { id: "PerfectOrderL", label: "The Perfect Order (Left)", icon: "ThePerfectOrder.png"  },
    { id: "PerfectOrderR", label: "The Perfect Order (Right)", icon: "ThePerfectOrder.png"  },
    { id: "SophieCannotDrive", label: "Sophie Cannot Drive", icon: "SophieCannotDrive.png"  },
]

const PATTERNS = [
    { id: "Dice", label: "Dice", ext: "jpg" },
    { id: "Disc", label: "Disc", ext: "jpg" },
    { id: "MonochromeBubbles", label: "Monochrome Bubbles", ext: "gif" },
    { id: "PouncingCats", label: "Pouncing Cats", ext: "gif" },
    { id: "ShimmeringStars", label: "Shimmering Stars", ext: "gif" },
    { id: "Stars", label: "Stars" },
    { id: "Water", label: "Water", ext: "gif" },
]

export { BACKGROUNDS, PATTERNS }
export default Object.freeze(THEMES)