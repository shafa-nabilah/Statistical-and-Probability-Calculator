function redirect(url) {
  window.location.href = url;
}

const names = ["Shafa Nabilah Rizqullah Famahira", "Naura Rizky", "Xiao Kuang"];
const nameRotator = document.getElementById("name-rotator");
let currentIndex = 0;

function rotateNames() {
  nameRotator.textContent = names[currentIndex];
  currentIndex = (currentIndex + 1) % names.length;
}




