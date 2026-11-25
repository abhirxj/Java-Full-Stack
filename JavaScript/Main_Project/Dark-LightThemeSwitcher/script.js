// let themeBtn = document.getElementById("themeToggle");
// themeBtn.addEventListener("click" , function(){
//     let mode = themeBtn.textContent;
//     if(mode == "Light \n Mode")
//         themeBtn.textContent = "Dark \n Mode";
//     else
//         themeBtn.textContent = "Light \n Mode";
//     document.body.classList.toggle("dark-theme");
// })
// localStorage.setItem("theme","dark");

// let savedTheme =localStorage.getItem("theme");
// document.body.classList.contains("savedTheme");


let themeBtn = document.getElementById("themeToggle");

// 1. Load previously saved theme
let savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeBtn.textContent = "Light Mode";
} else {
    document.body.classList.remove("dark-theme");
    themeBtn.textContent = "Dark Mode";
}

// 2. Handle button click
themeBtn.addEventListener("click", function () {

    // Toggle the theme
    document.body.classList.toggle("dark-theme");

    // 3. Check which theme is currently active
    let isDark = document.body.classList.contains("dark-theme");

    // 4. Save theme and update button text
    if (isDark) {
        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeBtn.textContent = "Dark Mode";
    }
});
