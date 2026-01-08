/**********************
 MOBILE MENU
**********************/
const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector("nav ul");

menuToggle.addEventListener("click", () => {
  navList.classList.toggle("show");
});

/**********************
 NAVBAR SCROLL EFFECT
**********************/
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.style.background = "#000";
    nav.style.padding = "15px 60px";
  } else {
    nav.style.background = "rgba(0,0,0,.6)";
    nav.style.padding = "20px 60px";
  }
});

/**********************
 LEARN MORE SCROLL
**********************/
const learnBtn = document.querySelector(".content button");
const departmentSection = document.querySelector("#Department");

if (learnBtn) {
  learnBtn.addEventListener("click", () => {
    departmentSection.scrollIntoView({ behavior: "smooth" });
  });
}

/**********************
 BACK TO TOP BUTTON
**********************/
const backToTop = document.createElement("button");
backToTop.innerHTML = "↑";
backToTop.style.position = "fixed";
backToTop.style.bottom = "30px";
backToTop.style.right = "30px";
backToTop.style.padding = "10px 15px";
backToTop.style.border = "none";
backToTop.style.borderRadius = "50%";
backToTop.style.background = "#ff9800";
backToTop.style.color = "#fff";
backToTop.style.fontSize = "18px";
backToTop.style.cursor = "pointer";
backToTop.style.display = "none";
backToTop.style.zIndex = "999";

document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 300 ? "block" : "none";
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/**********************
 SCROLL ANIMATION
**********************/
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.2 }
);

sections.forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(50px)";
  section.style.transition = "all 0.8s ease";
  observer.observe(section);
});

/**********************
 CARD HOVER EFFECT
**********************/
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px)";
    card.style.boxShadow = "0 15px 30px rgba(0,0,0,.3)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
    card.style.boxShadow = "none";
  });
});

/**********************
 PAGE LOADING EFFECT
**********************/
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
  document.body.style.transition = "opacity 0.8s ease";
});
/**********************
 START FORM CONTROL
**********************/
const startForm = document.getElementById("startForm");
const mainSite = document.getElementById("mainSite");
const userForm = document.getElementById("userForm");

userForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  // حفظ البيانات (اختياري)
  localStorage.setItem("userName", name);
  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPhone", phone);

  // إخفاء الفورم وفتح الموقع
  startForm.style.display = "none";
  mainSite.style.display = "block";
});
   const loginForm = document.getElementById("loginForm");

    loginForm.addEventListener("submit", function(e){
      e.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const phone = document.getElementById("phone").value;

      // حفظ البيانات في localStorage
      localStorage.setItem("userName", name);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPhone", phone);

      // تحويل المستخدم للصفحة الرئيسية
      window.location.href = "index.html";
    });
