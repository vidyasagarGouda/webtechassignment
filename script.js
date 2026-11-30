// ----- Dark / light theme (remembered between pages) -----
function applyTheme() {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }
}

function toggleTheme() {
    document.body.classList.toggle("dark");
    var mode = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", mode);
}

// ----- Greeting based on time of day (home page) -----
function showGreeting() {
    var hour = new Date().getHours();
    var text = "Good Evening";
    if (hour < 12) {
        text = "Good Morning";
    } else if (hour < 17) {
        text = "Good Afternoon";
    }
    var el = document.getElementById("greeting");
    if (el) {
        el.textContent = text + "!";
    }
}

function welcomeMessage() {
    alert("Welcome to my Personal Resume Website!");
}

// ----- jQuery effects -----
$(document).ready(function () {
    applyTheme();
    showGreeting();

    // Fade in the main content
    $(".container, .home").hide().fadeIn(800);

   
    // Highlight table rows on hover
    $("table tr").hover(
        function () { $(this).css("opacity", "0.8"); },
        function () { $(this).css("opacity", "1"); }
    );

    // Theme button
    $("#themeBtn").click(toggleTheme);

    // Print resume button
    $("#printBtn").click(function () {
        window.print();
    });

    // Current year in footer
    $("#year").text(new Date().getFullYear());
});
