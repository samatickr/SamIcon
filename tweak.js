(() => {
    console.log("[SamIcon] Tweak loaded!");

    const style = document.createElement("style");
    style.textContent = `
        .samicon-test {
            display: none;
        }
    `;

    document.documentElement.appendChild(style);
})();
