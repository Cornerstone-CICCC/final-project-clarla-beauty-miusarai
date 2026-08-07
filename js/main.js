document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#contact-form");

  if (!form) {
    return;
  }

  const servicesTab = document.querySelector("#services-tab");
  const classesTab = document.querySelector("#classes-tab");
  const servicesOptions = document.querySelector("#services-options");
  const classesOptions = document.querySelector("#classes-options");
  const dateLabel = document.querySelector('label[for="booking-date"]');
  const dateHelp = document.querySelector(".contact-form__help");
  const dateInput = document.querySelector("#booking-date");
  const anyDateCheckbox = document.querySelector("#any-date");
  const contactInput = document.querySelector("#phone");
  const contactMethods = document.querySelectorAll(
    'input[name="contactMethod"]'
  );
  const feedback = document.querySelector("#form-feedback");

  function activateTab(selectedTab) {
    const showServices = selectedTab === "services";

    servicesOptions.hidden = !showServices;
    classesOptions.hidden = showServices;

    servicesTab.classList.toggle(
      "contact-form__tab--active",
      showServices
    );

    classesTab.classList.toggle(
      "contact-form__tab--active",
      !showServices
    );

    if (showServices) {
      dateLabel.textContent = "Service Date";
      dateHelp.textContent = "When would you like to book your service?";

      const firstService = servicesOptions.querySelector(
        'input[name="booking"]'
      );

      if (firstService) {
        firstService.checked = true;
      }
    } else {
      dateLabel.textContent = "Class Date";
      dateHelp.textContent = "When would you like to take your class?";

      const firstClass = classesOptions.querySelector(
        'input[name="booking"]'
      );

      if (firstClass) {
        firstClass.checked = true;
      }
    }

    feedback.textContent = "";
  }

  servicesTab.addEventListener("click", () => {
    activateTab("services");
  });

  classesTab.addEventListener("click", () => {
    activateTab("classes");
  });

  anyDateCheckbox.addEventListener("change", () => {
    dateInput.disabled = anyDateCheckbox.checked;

    if (anyDateCheckbox.checked) {
      dateInput.value = "";
    }
  });

  contactMethods.forEach((method) => {
    method.addEventListener("change", () => {
      if (method.value === "Email") {
        contactInput.type = "email";
        contactInput.placeholder = "Your email address";
      } else {
        contactInput.type = "tel";
        contactInput.placeholder = "+1 Your mobile number";
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const formValues = Object.fromEntries(formData.entries());

    if (!formValues.booking) {
      feedback.textContent = "Please select a service or class.";
      return;
    }

    if (!anyDateCheckbox.checked && !formValues.date) {
      feedback.textContent =
        "Please select a date or choose Doesn’t matter.";
      return;
    }

    if (!formValues.phone) {
      feedback.textContent =
        "Please enter your preferred contact information.";
      return;
    }

    console.log("Contact form submitted:", formValues);

    feedback.textContent =
      "Thank you! Your request has been submitted successfully.";

    alert(
      `Thank you, ${formValues.name}! We received your request for ${formValues.booking}.`
    );

    form.reset();
    activateTab("classes");
    dateInput.disabled = false;
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(
    ".beauty-gallery__filter"
  );
  const viewMoreButton = document.querySelector(
    ".beauty-gallery__more"
  );
  const beautyCards = Array.from(
    document.querySelectorAll(".beauty-video-card")
  );

  if (
    filterButtons.length === 0 ||
    !viewMoreButton ||
    beautyCards.length === 0
  ) {
    return;
  }

  const cardCategories = [
    "hair",
    "hair",
    "eyes",
    "eyes",
    "base",
    "lips",
    "base",
    "eyes",
    "eyes",
    "base",
    "eyes",
    "base"
  ];

  const visibleLimit = 6;
  let activeFilter = "all";
  let showingAllCards = false;

  beautyCards.forEach((card, index) => {
    card.dataset.category = cardCategories[index];
  });

  function updateGallery() {
    const matchingCards = beautyCards.filter((card) => {
      return (
        activeFilter === "all" ||
        card.dataset.category === activeFilter
      );
    });

    let matchingIndex = 0;

    beautyCards.forEach((card) => {
      const matchesFilter =
        activeFilter === "all" ||
        card.dataset.category === activeFilter;

      if (!matchesFilter) {
        card.hidden = true;
        return;
      }

      card.hidden =
        !showingAllCards && matchingIndex >= visibleLimit;

      matchingIndex += 1;
    });

    const hasMoreCards = matchingCards.length > visibleLimit;

    viewMoreButton.hidden = !hasMoreCards;
    viewMoreButton.textContent = showingAllCards
      ? "View Less"
      : "View More";

    viewMoreButton.setAttribute(
      "aria-expanded",
      String(showingAllCards)
    );
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.textContent
        .trim()
        .replace("#", "")
        .toLowerCase();

      showingAllCards = false;

      filterButtons.forEach((filterButton) => {
        filterButton.classList.remove(
          "beauty-gallery__filter--active"
        );
      });

      button.classList.add("beauty-gallery__filter--active");

      updateGallery();
    });
  });

  viewMoreButton.addEventListener("click", () => {
    showingAllCards = !showingAllCards;
    updateGallery();
  });

  updateGallery();
});
