import THEMES, { BACKGROUNDS, PATTERNS } from "./themeMap.js"

let currentTheme = localStorage.getItem("theme") || "Pink"
let currentBg = localStorage.getItem("background") || "default"

const BG_FOLDER = "/assets/home/ChosenBackgrounds"
const ICON_FOLDER = `${BG_FOLDER}/Icons` // optional custom preview icons

// file extension defaults to png; set ext: "gif" / "jpg" / etc. on an entry in themeMap.js to change it
const bgFile = (b) => `${BG_FOLDER}/${b.id}.${b.ext ?? "png"}`
const patternFile = (p) => `${BG_FOLDER}/Patterns/${p.id}.${p.ext ?? "png"}`

function applyBackground() {
    const style = document.body.style
    const pattern = PATTERNS.find(p => p.id === currentBg)

    if (pattern) {
        // patterns tile at their natural size
        style.backgroundImage = `url(${patternFile(pattern)})`
        style.backgroundRepeat = "repeat"
        style.backgroundSize = "auto"
        style.backgroundPosition = "top left"
    } else {
        const chosen = BACKGROUNDS.some(b => b.id === currentBg) ? currentBg : null
        const bg = chosen ?? (THEMES[currentTheme] ?? THEMES.Pink).defaultBg
        const entry = BACKGROUNDS.find(b => b.id === bg)
        style.backgroundImage = `url(${entry ? bgFile(entry) : `${BG_FOLDER}/${bg}.png`})`
        style.backgroundRepeat = "no-repeat"
        style.backgroundSize = "cover"
        style.backgroundPosition = "center"
    }
}

function setBackground(id) {
    currentBg = id
    localStorage.setItem("background", id)
    applyBackground()
}

function applyGlobalTheme(themeName) {
    const theme = THEMES[themeName] ?? THEMES.Pink
    currentTheme = THEMES[themeName] ? themeName : "Pink"

    localStorage.setItem("theme", currentTheme)

    applyBackground()

    const logo = document.getElementById("logo") // this is vibe coded, beware
    if (logo) {
    const month = new Date().getMonth();
    const pridePaths = [
        "/assets/home/Logo/Pride/LogoAromantic.png",
        "/assets/home/Logo/Pride/LogoAsexual.png",
        "/assets/home/Logo/Pride/LogoBisexual.png",
        "/assets/home/Logo/Pride/LogoDemiromantic.png",
        "/assets/home/Logo/Pride/LogoDemisexual.png",
        "/assets/home/Logo/Pride/LogoGay.png",
        "/assets/home/Logo/Pride/LogoIntersex.png",
        "/assets/home/Logo/Pride/LogoLesbian.png",
        "/assets/home/Logo/Pride/LogoNonbinary.png",
        "/assets/home/Logo/Pride/LogoPansexual.png",
        "/assets/home/Logo/Pride/LogoPride.png",
        "/assets/home/Logo/Pride/LogoTrans.png",
    ];

    if (month === 5) {
        logo.src = pridePaths[Math.floor(Math.random() * pridePaths.length)];
    } else {
        logo.src = `/assets/home/Logo/Logo${currentTheme}.png`;
    }
}

    const ui = document.getElementById("ui")
    if (ui) {
        ui.src = `/assets/home/PageEmpty/RightSidebar/PageSidebar${currentTheme}.png`
    }

    const uiNoSideBar = document.getElementById("uiNoSideBar")
    if (uiNoSideBar) {
        uiNoSideBar.src = `/assets/home/PageEmpty/PageEmpty${currentTheme}.png`
    }

    const uiHome = document.getElementById("uiHome")
    if (uiHome) {
        uiHome.src = `/assets/home/HomePage/Home${currentTheme}.png`
    }

    const notifier = document.querySelectorAll(".notifier")
    notifier.forEach((element => {
        element.src = `/assets/home/SpecialNotifier/${element.dataset.box}/${element.dataset.box}${currentTheme}.png`
    }))

    const secretButtons = document.getElementById("secretButtons")
    if (secretButtons) {
        secretButtons.src =
            `/assets/home/Buttons/BottomSecret/SecretButtonRow${currentTheme}.png`
    }

    document.querySelectorAll(".navbtn").forEach(btn => {
        btn.src = `/assets/home/Buttons/Top/${currentTheme}/${btn.dataset.name}${currentTheme}.png`
    })

    document.documentElement.style.setProperty(
        "--theme-accent",
        theme.accent
    )
}

function getCurrentTheme() {
    return currentTheme
}

function setupDropdown(dropdownSel, toggleSel, menuSel, optionSel, onPick) {
    const dropdown = document.querySelector(dropdownSel)
    const toggle = document.querySelector(toggleSel)
    const menu = document.querySelector(menuSel)
    if (!dropdown || !toggle || !menu) return

    toggle.addEventListener("click", (e) => {
        e.stopPropagation()
        const wasOpen = menu.classList.contains("open")
        closeAllMenus()
        if (!wasOpen) menu.classList.add("open")
    })

    menu.addEventListener("click", (e) => {
        const option = e.target.closest(optionSel)
        if (!option) return
        onPick(option)
        menu.classList.remove("open")
    })
}

function closeAllMenus() {
    document.querySelectorAll(".themeMenu, .bgMenu").forEach(m => m.classList.remove("open"))
}

function initDropdowns() {
    setupDropdown(".themeDropdown", ".themeToggle", ".themeMenu", ".themeOption",
        opt => applyGlobalTheme(opt.dataset.theme))

    setupDropdown(".bgDropdown", ".bgToggle", ".bgMenu", ".bgOption",
        opt => setBackground(opt.dataset.bg))

    document.addEventListener("click", closeAllMenus)
}

// builds the background menu from BACKGROUNDS and PATTERNS (and creates the dropdown if the page lacks one)
function buildBackgroundMenu() {
    const content = document.querySelector(".content")
    if (!content) return

    let dropdown = document.querySelector(".bgDropdown")
    if (!dropdown) {
        dropdown = document.createElement("div")
        dropdown.className = "bgDropdown"
        dropdown.innerHTML =
            `<button class="bgToggle"><img src="/assets/socialmediaicons/ButtonBG.png"></button>` +
            `<div class="bgMenu"></div>`
        content.appendChild(dropdown)
    }

    const option = (id, label, previewHtml) =>
        `<button class="bgOption" data-bg="${id}">${previewHtml}${label}</button>`
    const preview = (url) =>
        `<span class="bgPreview" style="background-image:url(${url})"></span>`

    let html = option("default", "Default", `<span class="bgPreview bgPreviewDefault">?</span>`)
    html += BACKGROUNDS.map(b => option(b.id, b.label, preview(b.icon ? `${ICON_FOLDER}/${b.icon}` : bgFile(b)))).join("")
    if (PATTERNS.length) {
        html += `<div class="bgDivider"></div>`
        html += PATTERNS.map(p => option(p.id, p.label, preview(p.icon ? `${ICON_FOLDER}/${p.icon}` : patternFile(p)))).join("")
    }

    dropdown.querySelector(".bgMenu").innerHTML = html
}

applyGlobalTheme(currentTheme)
buildBackgroundMenu()
initDropdowns()

function revealPage() {
    document.documentElement.classList.remove("theme-loading")
}

// pages that build content dynamically (like home) opt out with <html data-manual-reveal>
if (!document.documentElement.hasAttribute("data-manual-reveal")) {
    const pending = [...document.images].map(img => img.decode().catch(() => {}))
    Promise.race([Promise.all(pending), new Promise(r => setTimeout(r, 1500))]).then(revealPage)
}

export { applyGlobalTheme, getCurrentTheme, setBackground, revealPage }