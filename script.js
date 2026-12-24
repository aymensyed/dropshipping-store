
document.addEventListener("DOMContentLoaded", () => {

  // CINEMATIC LOADER
  const loader = document.getElementById("loader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hide");
      document.querySelectorAll(".hero .reveal").forEach(el => {
        el.classList.add("visible");
      });
    }, 1700);
  });

  // SCROLL REVEAL ANIMATIONS
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const siblings = Array.from(
          entry.target.parentElement.querySelectorAll(".reveal")
        );
        const delay = siblings.indexOf(entry.target);

        entry.target.style.transitionDelay =
          `${Math.max(0, delay) * 100}ms`;

        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  document.querySelectorAll(".reveal").forEach(el => {
    if (!el.closest(".hero")) {
      revealObserver.observe(el);
    }
  });

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.textContent =
      navLinks.classList.contains("open") ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.textContent = "☰";
    });
  });

  // SEARCH PANEL
  const searchPanel = document.getElementById("searchPanel");
  const searchToggle = document.getElementById("searchToggle");
  const searchClose = document.getElementById("searchClose");
  const searchInput = document.getElementById("searchInput");
  const searchMessage = document.getElementById("searchMessage");

  searchToggle.addEventListener("click", () => {
    searchPanel.classList.add("open");
    setTimeout(() => searchInput.focus(), 300);
  });

  searchClose.addEventListener("click", () => {
    searchPanel.classList.remove("open");
  });

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    const products = document.querySelectorAll(".product-card");
    let matches = 0;

    products.forEach(product => {
      const name = product.querySelector("h3").textContent.toLowerCase();
      const match = name.includes(query);

      product.style.display = !query || match ? "" : "none";
      if (query && match) matches++;
    });

    searchMessage.textContent = query
      ? `${matches} matching featured product(s).`
      : "";
  });

  // ADD TO BAG
  let cartCount = 0;
  const cartDisplay = document.getElementById("cartCount");
  const toast = document.getElementById("toast");

  document.querySelectorAll(".quick-add").forEach(button => {
    button.addEventListener("click", () => {
      cartCount++;
      cartDisplay.textContent = cartCount;

      const productName = button.dataset.name;
      toast.textContent = `${productName} ADDED TO YOUR BAG`;

      toast.classList.add("show");

      setTimeout(() => {
        toast.classList.remove("show");
      }, 2200);
    });
  });

});
