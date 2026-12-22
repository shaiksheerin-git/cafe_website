// SELECT NAVIGATION ELEMENTS

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// MOBILE NAVIGATION

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// CLOSE MENU AFTER CLICKING A LINK

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// WELCOME MESSAGE IN CONSOLE

console.log("Welcome to Velvet Brew Cafe!");


// FOOTER YEAR

const copyright = document.querySelector(".copyright");

copyright.textContent =
    `© ${new Date().getFullYear()} Velvet Brew. All Rights Reserved.`;