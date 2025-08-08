
 var swiper = new Swiper(".mySwiper", {
    loop: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
    },
    effect: "fade",
  });
       
   
  document.addEventListener("DOMContentLoaded", function () {
    const toggler = document.querySelector('.navbar-toggler');
    const icon = toggler.querySelector('.navbar-toggler-icon');
    const target = document.querySelector(toggler.getAttribute('data-bs-target'));

    const menuIcon = "url(\"data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='30' fill='black' class='bi bi-list' viewBox='0 0 16 16'%3E%3Cpath fill-rule='evenodd' d='M2.5 12.5a.5.5 0 0 1 0-1h11a.5.5 0 0 1 0 1h-11zm0-4a.5.5 0 0 1 0-1h11a.5.5 0 0 1 0 1h-11zm0-4a.5.5 0 0 1 0-1h11a.5.5 0 0 1 0 1h-11z'/%3E%3C/svg%3E\")";
    const closeIcon = "url(\"data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='30' fill='black' class='bi bi-x-lg' viewBox='0 0 16 16'%3E%3Cpath d='M2.146 2.146a.5.5 0 0 1 .708 0L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854a.5.5 0 0 1 0-.708z'/%3E%3C/svg%3E\")";

    // Set correct icon on page load
    icon.style.backgroundImage = target.classList.contains('show') ? closeIcon : menuIcon;

    // When menu fully shown (after animation)
    target.addEventListener('shown.bs.collapse', () => {
      icon.style.backgroundImage = closeIcon;
    });

    // When menu fully hidden (after animation)
    target.addEventListener('hidden.bs.collapse', () => {
      icon.style.backgroundImage = menuIcon;
    });
  });
 document.querySelector('#propertyDropdown').addEventListener('click', function (e) {
    if (window.innerWidth >= 992) {
      // Desktop: allow Property.html to open
      return true;
    } else {
      // Mobile: prevent and toggle dropdown only
      e.preventDefault();
    }
  });
document.addEventListener('DOMContentLoaded', function () {
    const submenuLinks = document.querySelectorAll('.dropdown-submenu > a');

    submenuLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        // Mobile only
        if (window.innerWidth < 992) {
          e.preventDefault();
          const parent = this.parentElement;

          // Close all others
          document.querySelectorAll('.dropdown-submenu').forEach(function (el) {
            if (el !== parent) {
              el.classList.remove('show');
            }
          });

          // Toggle this one
          parent.classList.toggle('show');
        }
      });
    });
  });






  document.addEventListener("DOMContentLoaded", function () {
  function isMobile() {
    return window.innerWidth < 992;
  }

  document.querySelectorAll(".dropdown-submenu > a").forEach(function (el) {
    el.addEventListener("click", function (e) {
      if (isMobile()) {
        e.preventDefault();
        e.stopPropagation();

        const submenu = this.nextElementSibling;

        // Close other submenus
        document.querySelectorAll(".dropdown-submenu .dropdown-menu").forEach(function (menu) {
          if (menu !== submenu) {
            menu.style.display = "none";
          }
        });

        // Toggle this submenu
        if (submenu) {
          submenu.style.display = submenu.style.display === "block" ? "none" : "block";
        }
      }
    });
  });

  // Optional: Reset submenu when screen resized to desktop
  window.addEventListener("resize", function () {
    if (!isMobile()) {
      document.querySelectorAll(".dropdown-submenu .dropdown-menu").forEach(function (menu) {
        menu.style.display = "";
      });
    }
  });
});
  






  