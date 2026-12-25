function toggleBlock(elementId, button, showText = "Показать", hideText = "Скрыть") {
    const block = document.getElementById(elementId);
    if (block.style.display === "block") {
        block.style.display = "none";
        button.textContent = showText;
        button.classList.remove("btn-outline-secondary");
        button.classList.add("btn-primary");
    } else {
        block.style.display = "block";
        button.textContent = hideText;
        button.classList.remove("btn-primary");
        button.classList.add("btn-outline-secondary");
    }
}

function toggleCode(elementId, button) {
    toggleBlock(elementId, button, "Показать код", "Скрыть код");
}