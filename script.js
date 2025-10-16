// Get buttons
const aboutBtn = document.getElementById("aboutBtn");
const coursesBtn = document.getElementById("coursesBtn");
const helpBtn = document.getElementById("helpBtn");

// Function to open popup
function openPopup(popupId) {
  const popup = document.getElementById(popupId);
  if (popup) {
    popup.style.display = "flex";
  }
}

// Function to close popup
function closePopup(popupId) {
  const popup = document.getElementById(popupId);
  if (popup) {
    popup.style.display = "none";
  }
}

// Event listeners
aboutBtn.addEventListener("click", (e) => {
  e.preventDefault();
  openPopup("aboutPopup");
});

coursesBtn.addEventListener("click", (e) => {
  e.preventDefault();
  openPopup("coursesPopup");
});

helpBtn.addEventListener("click", (e) => {
  e.preventDefault();
  openPopup("helpPopup");
});

// Subject links popup
const subjectLinks = document.querySelectorAll(".subject .dropdown a");

subjectLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const doctorName = "Dr. "; // ممكن تغيّر حسب المادة
    document.querySelector("#subjectPopup .subject-doctor").textContent = doctorName;
    openPopup("subjectPopup");
  });
});

// اظهار الفوتر عند نهاية الصفحة
window.addEventListener("scroll", () => {
  const footer = document.querySelector(".footer");
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = window.scrollY;

  if (scrolled >= scrollableHeight - 50) { // قبل النهاية بشوية يظهر
    footer.classList.add("visible");
  } else {
    footer.classList.remove("visible");
  }
});

// Show dropdown on click for mobile
document.querySelectorAll('.badge').forEach(badge => {
  badge.addEventListener('click', (e) => {
    const dropdown = badge.querySelector('.dropdown');
    if (dropdown) {
      const isVisible = dropdown.style.display === 'flex';
      // Close all dropdowns
      document.querySelectorAll('.dropdown').forEach(d => d.style.display = 'none');
      // Toggle current
      dropdown.style.display = isVisible ? 'none' : 'flex';
    }
  });
});

// Close dropdown if clicked outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.badge')) {
    document.querySelectorAll('.dropdown').forEach(d => d.style.display = 'none');
  }
});


// Click لتشغيل dropdown بدل hover
document.querySelectorAll('.badge').forEach(badge => {
  badge.addEventListener('click', (e) => {
    const dropdown = badge.querySelector('.dropdown');
    if (dropdown) {
      const isVisible = dropdown.style.display === 'flex';
      // اقفل كل القوائم
      document.querySelectorAll('.dropdown').forEach(d => d.style.display = 'none');
      // افتح/اقفل القائمة الحالية
      dropdown.style.display = isVisible ? 'none' : 'flex';
    }
  });
});

// اقفل القوائم لو ضغطت برة
document.addEventListener('click', (e) => {
  if (!e.target.closest('.badge')) {
    document.querySelectorAll('.dropdown').forEach(d => d.style.display = 'none');
  }
});
