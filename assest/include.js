document.addEventListener("DOMContentLoaded", () => {
    includeHTML("navbar", "navbar.html");
    includeHTML("footer", "footer.html");
});

function includeHTML(id, file) {
    fetch(file)
        .then(response => response.text())
        .then(data => document.getElementById(id).innerHTML = data);
}
