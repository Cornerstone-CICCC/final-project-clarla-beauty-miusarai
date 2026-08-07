document.addEventListener("DOMContentLoaded", () => {

  // portfolio
  const tabs = document.querySelectorAll(".work__tab");
  const galleries = document.querySelectorAll(".work__gallery");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {

      // tab color
      tabs.forEach((t) => t.classList.remove("work__tab--active"));
      tab.classList.add("work__tab--active");

      // change image
      galleries.forEach((gallery) =>
        gallery.classList.remove("work__gallery--active")
      );

      const target = document.getElementById(tab.dataset.tab);
      target.classList.add("work__gallery--active");

    });
  });
});