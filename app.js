
function toggleTheme() {
    document.body.classList.toggle("dark");

    const btn = document.querySelector("button");

    if(document.body.classList.contains("dark")){
        btn.innerHTML = "☀️ Light Mode";
    } else {
        btn.innerHTML = "🌙 Dark Mode";
    }
}
