// Shared navigation for all portfolio pages.
(() => {
    const projects = [
    [
        "cozy-reading-room",
        "Cozy Reading Room"
    ],
    [
        "nosy-clock-generator",
        "Nosy Clock Generator"
    ],
    [
        "creative-time-visualization",
        "Creative Time Visualization"
    ],
    [
        "the-uncanny-king",
        "The Uncanny King"
    ],
    [
        "heartbeat-illusion",
        "Heartbeat Illusion"
    ],
    [
        "nyc-marathon-training",
        "NYC Marathon Training"
    ],
    [
        "cambio",
        "Cambio Card Game"
    ]
];
    const currentPage = document.body.dataset.page;
    const nav = document.getElementById("site-navigation");
    const menu = document.createElement("ul");
    menu.className = "project-menu";

    function addLink(parent, label, href, className) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.textContent = label;
        link.href = href;
        if (className) link.className = className;
        item.appendChild(link);
        parent.appendChild(item);
        return item;
    }

    for (const [slug, title] of projects) {
        const item = addLink(menu, title, slug + ".html", "project-link");
        if (slug === currentPage) {
            item.firstElementChild.setAttribute("aria-current", "page");
            const submenu = document.createElement("ul");
            submenu.className = "submenu";
            addLink(submenu, "Sketch", "#sketch");
            addLink(submenu, "Notes", "#notes");
            item.appendChild(submenu);
        }
    }

    addLink(menu, "Other Works", "other-work.html", "project-link");
    addLink(menu, "Info", "about.html", "project-link");
    nav.appendChild(menu);

    // Switch views without reloading the p5 sketch.
    const sketch = document.getElementById("sketch-view");
    const notes = document.getElementById("notes-view");
    if (sketch && notes) {
        function showView() {
            const showNotes = location.hash === "#notes";
            sketch.hidden = showNotes;
            notes.hidden = !showNotes;
            for (const link of menu.querySelectorAll(".submenu a")) {
                const selected = link.hash === (showNotes ? "#notes" : "#sketch");
                if (selected) link.setAttribute("aria-current", "location");
                else link.removeAttribute("aria-current");
            }
        }
        window.addEventListener("hashchange", showView);
        showView();
    }
})();
