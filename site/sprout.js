// Plant has no photos yet, so it appears as a sprout drawn in square dots,
// like the Doto numerals. <span data-sprout></span> becomes the drawing;
// add data-grow to have it grow from the pot up (growSprout(el) replays it).

const SPROUT = [
    "........###..",
    ".......#####.",
    ".###...#####.",
    "#####..####..",
    "######.###...",
    ".#######.....",
    "...####......",
    "......#......",
    "......#......",
    "......#......",
    "..#########..",
    "...#######...",
    "...#######...",
    "....#####....",
];

const style = document.createElement("style");
style.textContent = `
@keyframes sprout-in { from { opacity: 0; transform: scale(0.2); } to { opacity: 1; transform: scale(1); } }
.sprout.growing rect { transform-box: fill-box; transform-origin: center; animation: sprout-in 0.35s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--from-bottom) * 70ms); }
`;
document.head.append(style);

function drawSprout(el) {
    const w = SPROUT[0].length;
    const h = SPROUT.length;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.setAttribute("class", "sprout");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", el.dataset.label || "Plant, drawn as a sprout");
    SPROUT.forEach((row, y) => {
        [...row].forEach((c, x) => {
            if (c !== "#") return;
            const r = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            r.setAttribute("x", x + 0.09);
            r.setAttribute("y", y + 0.09);
            r.setAttribute("width", 0.82);
            r.setAttribute("height", 0.82);
            r.setAttribute("rx", 0.1);
            r.style.setProperty("--from-bottom", String(h - 1 - y));
            svg.append(r);
        });
    });
    el.replaceChildren(svg);
    if ("grow" in el.dataset) growSprout(el);
}

window.growSprout = (el) => {
    const svg = el.querySelector("svg");
    if (!svg) return;
    svg.classList.remove("growing");
    void svg.getBoundingClientRect();
    svg.classList.add("growing");
};

document.querySelectorAll("[data-sprout]").forEach(drawSprout);
