
document.getElementById("hamburger").onclick = function () {
    document.getElementById("menu").classList.toggle("active");
};

function closeAlert() {
    document.getElementById("alertOverlay").style.display = "none";
    localStorage.setItem("alertSeen", "yes");
}

window.onload = function () {
    if (!localStorage.getItem("alertSeen")) {
      document.getElementById("alertOverlay").style.display = "flex";
    }
};

const popup = document.getElementById("actionPopup");
const closeBtn = document.getElementById("closePopup");

let closedByUser = false;

window.addEventListener("scroll", () => {
  if (closedByUser) return;

  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;

  if (scrollPercent >= 50) {
    popup.classList.add("show");
  }
});

closeBtn.addEventListener("click", () => {
  popup.classList.remove("show");
  closedByUser = true;
});
