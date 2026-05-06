document.addEventListener("DOMContentLoaded", () => {

  // ================= NAV =================
  const hamburger = document.querySelector('.hamburger');
  const navList = document.querySelector('nav ul');

  if (hamburger && navList) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navList.classList.toggle('active');
    });
  }

  // ================= DARK MODE =================
  const darkModeButton = document.getElementById('darkModeButton');
  const body = document.body;

  if (darkModeButton) {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      body.classList.add("dark-mode");
      darkModeButton.checked = true;
    } else {
      body.classList.remove("dark-mode");
      darkModeButton.checked = false;
    }

    darkModeButton.addEventListener("change", () => {
      if (darkModeButton.checked) {
        body.classList.add("dark-mode");
        localStorage.setItem("theme", "light");
      } else {
        body.classList.remove("dark-mode");
        localStorage.setItem("theme", "dark");
      }
    });
  }

  // ================= SCROLL HEADER =================
  let lastScroll = 0;
  const header = document.querySelector("header");

  if (header) {
    window.addEventListener("scroll", () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > lastScroll && currentScroll > 100) {
        header.classList.add("hide");
        header.classList.remove("show");
      } else {
        header.classList.add("show");
        header.classList.remove("hide");
      }

      lastScroll = currentScroll;
    });
  }

  // ================= CODE EFFECT =================
  const container = document.getElementById("code-layer");

  if (!container) {
    console.warn("⚠️ #code-layer tidak ditemukan");
    return;
  }

  const codeTexts = [
`if (desire.level > 0) {
  unlock("core");
}`,
`mode = "blind";
vision.locked = true;`,
`signal.send("XO");
connection.stable();`,
`knife.secured();
threat.level = low;`,
`navigate("lost_island");
map.loaded = true;`,
`asset.status = "not_for_sale";
access.readonly();`,
`load("the_sin:vanish");
status.resolved = true;`,
`boot("border:day_one");
system.online();`,
`karma.balance();
cycle.continue();`,

// ERROR
`system scanning...
ERROR!
system halted`,
`memory overflow...
ERROR!
memory corrupted`
  ];

  function randomPosition() {
    return {
      x: Math.random() * (window.innerWidth - 300),
      y: Math.random() * (window.innerHeight - 150)
    };
  }

  function typeEffect(el, text, speed = 30) {
    let i = 0;

    const typing = setInterval(() => {
      const current = text.slice(0, i + 1);

      if (current.includes("ERROR!")) {
        el.innerHTML = current.replace(/ERROR!/g, `<span class="error">ERROR!</span>`);
      } else {
        el.textContent = current;
      }

      i++;

      if (i >= text.length) {
        clearInterval(typing);

        setTimeout(() => {
          deleteEffect(el);
        }, 800);
      }
    }, speed);
  }

  function deleteEffect(el) {
    const deleting = setInterval(() => {
      el.textContent = el.textContent.slice(1);
      if (el.textContent.length === 0) {
        clearInterval(deleting);
        el.remove();
      }
    }, 25);
  }

  function spawnCodeBox() {
    // 🔥 MAX 2 BOX
    if (document.querySelectorAll('.code-box').length >= 2) return;

    const box = document.createElement("div");
    box.classList.add("code-box");

    const text = codeTexts[Math.floor(Math.random() * codeTexts.length)];

    const pos = randomPosition();
    box.style.left = pos.x + "px";
    box.style.top = pos.y + "px";

    container.appendChild(box);
    typeEffect(box, text);
  }

  // 🔥 CONTROLLED SPAWN (INTELLIGENT LOOP)
  function controlledSpawn() {
    const currentBoxes = document.querySelectorAll('.code-box').length;

    if (currentBoxes < 2) {
      spawnCodeBox();
    }

    setTimeout(controlledSpawn, 2000); // cek tiap 2 detik
  }

  // START
  controlledSpawn();


  // ================= DETAIL =================
  window.openDetail = function(id) {
    document.getElementById(id).classList.add("active");
  }

  window.closeDetail = function(id) {
    document.getElementById(id).classList.remove("active");
  }

  // ================= FILTER =================
  const btns = document.querySelectorAll('.filter-btns span');
  const items = document.querySelectorAll('.img-greens .item');

  if (btns.length && items.length) {
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        let filter = btn.getAttribute('data-filter');

        items.forEach(item => {
          item.style.display =
            (filter === item.getAttribute('data-category')) ? "block" : "none";
        });
      });
    });
  }

});