// === Navbar Toggle ===
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
  menuToggle.classList.toggle("active");

  const icon = menuToggle.querySelector("i");
  if (navbar.classList.contains("active")) {
    icon.classList.replace("fa-bars", "fa-times");
  } else {
    icon.classList.replace("fa-times", "fa-bars");
  }
});

// Close navbar on link click
document.querySelectorAll("#navbar a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.querySelector("i").classList.replace("fa-times", "fa-bars");
  });
});

// === Lightbox Image Popup ===
const cards = document.querySelectorAll(".card");
const lightbox = document.getElementById("lightbox");
const lbImage = document.getElementById("lb-image");
const lbTitle = document.getElementById("lb-title");
const lbDesc = document.getElementById("lb-desc");
const lbClose = document.getElementById("lb-close");

cards.forEach(card => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img").src;
    const title = card.querySelector("h4").innerText;
    const desc = card.querySelector("p").innerText;

    lbImage.src = img;
    lbTitle.innerText = title;
    lbDesc.innerText = desc;
    lightbox.classList.add("open");
  });
});

lbClose.addEventListener("click", () => {
  lightbox.classList.remove("open");
});



