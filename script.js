//form validation example
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Message sent successfully!");
  });
  function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
  }

  if (localStorage.pageCount) {
    localStorage.pageCount = Number(localStorage.pageCount) + 1;
  } else {
    localStorage.pageCount = 1;
  }
  alert("You have visited this site " + localStorage.pageCount + " times.");
  
