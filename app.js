/* =========================================
   GAD FRAMES
   DARK / LIGHT MODE SYSTEM
========================================= */

const themeToggle = document.querySelector(".theme-toggle");

/* =========================================
   LOAD SAVED THEME
========================================= */

const savedTheme = localStorage.getItem("gad-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  
  if (themeToggle) {
    themeToggle.textContent = "☀️";
  }
  
} else {
  
  document.body.classList.remove("dark-mode");
  
  if (themeToggle) {
    themeToggle.textContent = "🌙";
  }
}


/* =========================================
   THEME TOGGLE
========================================= */

if (themeToggle) {
  
  themeToggle.addEventListener("click", function() {
    
    document.body.classList.toggle("dark-mode");
    
    const darkMode =
      document.body.classList.contains("dark-mode");
    
    
    /* ===============================
       DARK MODE
    =============================== */
    
    if (darkMode) {
      
      localStorage.setItem(
        "gad-theme",
        "dark"
      );
      
      themeToggle.textContent = "☀️";
      
    }
    
    
    /* ===============================
       LIGHT MODE
    =============================== */
    
    else {
      
      localStorage.setItem(
        "gad-theme",
        "light"
      );
      
      themeToggle.textContent = "🌙";
      
    }
    
  });
  
}