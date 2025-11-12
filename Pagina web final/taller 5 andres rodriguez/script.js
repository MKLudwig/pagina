(function () {
  
  const HERO_IMAGES = [
    "https://i0.wp.com/www.gamerfocus.co/wp-content/uploads/2015/04/Bloodborne-5.jpg?fit=1200%2C675&ssl=1",
    "https://gamingtrend.com/content/images/2025/02/area_bochigai02_1407930869-jpg.webp",
    "https://miro.medium.com/1*BWR8cePEkfgF3zUFN_508w.png",
  ];
  const HERO_ROTATE_MS = 7000; 
  const FADE_DURATION = 600; 
  
  
  document.addEventListener("DOMContentLoaded", () => {
    setupHeroRotation();
    setupSubmenuMobile();
    highlightActiveLink();
    addHeaderDate();
    showWelcomeOnce();
  });

  
  function setupHeroRotation() {
    const hero = document.querySelector(".hero");
    if (!hero) return;

    
    HERO_IMAGES.forEach(src => {
      const i = new Image();
      i.src = src;
    });

    
    hero.style.backgroundSize = "cover";
    hero.style.backgroundPosition = "center";
    hero.style.transition = `opacity ${FADE_DURATION}ms ease`;

    let index = 0;
    
    hero.style.backgroundImage = `url('${HERO_IMAGES[index]}')`;
    hero.dataset.heroIndex = index;

    
    const changeImage = (newIndex) => {
      const prev = hero.style.backgroundImage;
      if (newIndex === index) return;
      index = newIndex;
      
      const temp = document.createElement("div");
      temp.className = "hero-temp-fade";
      
      Object.assign(temp.style, {
        position: "absolute",
        inset: "0",
        backgroundImage: prev,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: `opacity ${FADE_DURATION}ms ease`,
        opacity: "1",
        zIndex: "0",
        pointerEvents: "none",
        borderRadius: "inherit",
      });
      
      if (getComputedStyle(hero).position === "static") {
        hero.style.position = "relative";
      }
      hero.appendChild(temp);

      
      hero.style.backgroundImage = `url('${HERO_IMAGES[newIndex]}')`;

      
      requestAnimationFrame(() => {
        temp.style.opacity = "0";
      });

      
      setTimeout(() => {
        if (temp.parentNode) temp.parentNode.removeChild(temp);
      }, FADE_DURATION + 50);
    };

    
    let interval = setInterval(() => {
      const next = (index + 1) % HERO_IMAGES.length;
      changeImage(next);
    }, HERO_ROTATE_MS);

    
    hero.addEventListener("mouseenter", () => clearInterval(interval));
    hero.addEventListener("mouseleave", () => {
      interval = setInterval(() => {
        const next = (index + 1) % HERO_IMAGES.length;
        changeImage(next);
      }, HERO_ROTATE_MS);
    });
  }

  
  function setupSubmenuMobile() {
    const galeriaItem = document.querySelector("li.galeria");
    if (!galeriaItem) return;

    
    const link = galeriaItem.querySelector("a");
    
    galeriaItem.addEventListener("click", (e) => {
      
      if (e.target.closest(".submenu") || e.target.tagName.toLowerCase() === "img") {
        return;
      }
      
      if (link && (link.getAttribute("href") === "#" || link.getAttribute("href") === "")) {
        e.preventDefault();
      }
      
      galeriaItem.classList.toggle("submenu-open");
      const submenu = galeriaItem.querySelector(".submenu");
      if (submenu) {
        if (galeriaItem.classList.contains("submenu-open")) {
          submenu.style.opacity = "1";
          submenu.style.pointerEvents = "auto";
          submenu.style.transform = "translateX(-50%) translateY(6px)";
        } else {
          submenu.style.opacity = "0";
          submenu.style.pointerEvents = "none";
          submenu.style.transform = "translateX(-50%) translateY(0px)";
        }
      }
    });

    
    document.addEventListener("click", (e) => {
      if (!galeriaItem.contains(e.target)) {
        galeriaItem.classList.remove("submenu-open");
        const submenu = galeriaItem.querySelector(".submenu");
        if (submenu) {
          submenu.style.opacity = "";
          submenu.style.pointerEvents = "";
          submenu.style.transform = "";
        }
      }
    });
  }

  
  function highlightActiveLink() {
    const links = document.querySelectorAll("nav ul li a");
    if (!links.length) return;

    
    let current = location.pathname.split("/").pop() || "index.html";
    current = current.toLowerCase();

    links.forEach(a => {
      
      const href = a.getAttribute("href");
      if (!href) return;
      const hrefFile = href.split("/").pop().toLowerCase();
      if (hrefFile === current || (current === "" && hrefFile === "index.html")) {
        a.classList.add("active-page");
        
        a.style.color = "#a2d2ff";
      } else {
        a.classList.remove("active-page");
        a.style.color = ""; 
      }

      
      if (href.includes("#") && href !== "#") {
        a.addEventListener("click", (ev) => {
          ev.preventDefault();
          const id = href.split("#")[1];
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({behavior: "smooth"});
        });
      }
    });
  }

  
  function addHeaderDate() {
    const header = document.querySelector("header");
    if (!header) return;

    const dateEl = document.createElement("div");
    dateEl.className = "site-date";
    dateEl.style.fontSize = "0.9rem";
    dateEl.style.opacity = "0.85";
    dateEl.style.marginTop = "6px";

    const now = new Date();
    
    const months = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
    const dateStr = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    dateEl.textContent = `Hoy: ${dateStr}`;

    header.appendChild(dateEl);
  }

  
  function showWelcomeOnce() {
    try {
      const key = "mkl_bienvenido_v1";
      if (!localStorage.getItem(key)) {
        
        const toast = document.createElement("div");
        toast.className = "mkl-toast";
        toast.textContent = "Bienvenido a MKLudwig - Bloodborne";
        Object.assign(toast.style, {
          position: "fixed",
          right: "18px",
          bottom: "18px",
          background: "rgba(47,59,76,0.95)",
          color: "#fff",
          padding: "10px 14px",
          borderRadius: "8px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.35)",
          zIndex: 9999,
          fontSize: "14px",
          opacity: "0",
          transition: "opacity 350ms ease, transform 350ms ease"
        });
        document.body.appendChild(toast);
        
        requestAnimationFrame(() => {
          toast.style.opacity = "1";
          toast.style.transform = "translateY(0)";
        });
        
        setTimeout(() => {
          toast.style.opacity = "0";
          setTimeout(() => {
            if (toast.parentNode) toast.parentNode.removeChild(toast);
          }, 400);
        }, 4000);

        localStorage.setItem(key, "1");
      }
    } catch (e) {
      
      console.warn("No se pudo guardar welcome flag:", e);
    }
  }

})();
