document.getElementById("welcomeBtn").addEventListener("click", function() {
  document.getElementById("welcomeMsg").textContent = "أهلاً بيك في موقع البحث! 🎉";
});

document.getElementById("colorBtn").addEventListener("click", function() {
  document.body.style.backgroundColor = "lightgreen";
});

document.getElementById("hideBtn").addEventListener("click", function() {
  let table = document.getElementById("myTable");
  if (table.style.display === "none") {
    table.style.display = "table";
    this.textContent = "إخفاء الجدول";
  } else {
    table.style.display = "none";
    this.textContent = "إظهار الجدول";
  }
});

