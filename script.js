// 🎀 تفاعل الزر
const btn = document.getElementById("contactBtn");
btn.addEventListener("click", () => {
  btn.innerText = "✨ شكراً لتواصلك 💫";
  btn.style.background = "linear-gradient(90deg, #ffd700, #d1477a)";
  alert("سعداء بتواصلك 💖 تابعي صفحتنا على إنستغرام @TanaRana_Store");
});

// 🌟 أنيميشن الظهور عند التمرير
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

document
  .querySelectorAll('.fadeUp, .slideRight, .slideLeft')
  .forEach(el => observer.observe(el));

observer.observe(document.getElementById("footer"));
