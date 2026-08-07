document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".home-contact__form");

  if (!form) {
    return;
  }

  const servicesTab = document.querySelector("#services-tab");
  const classesTab = document.querySelector("#classes-tab");

  const servicesOptions = document.querySelector("#services-options");
  const classesOptions = document.querySelector("#classes-options");

  const dateLabel = document.querySelector('label[for="booking-date"]');
  const dateInput = document.querySelector("#booking-date");
  const anyDateCheckbox = document.querySelector("#any-date");

  const contactInput = document.querySelector("#phone");

  const contactMethods = document.querySelectorAll(
    'input[name="contactMethod"]'
  );

  function activateTab(selectedTab) {
    const showServices = selectedTab === "services";

    servicesOptions.hidden = !showServices;
    classesOptions.hidden = showServices;

    servicesTab.classList.toggle(
      "home-contact__tab--active",
      showServices
    );

    classesTab.classList.toggle(
      "home-contact__tab--active",
      !showServices
    );

    if (showServices) {
      dateLabel.textContent = "Event Date";

      const firstService = servicesOptions.querySelector(
        'input[name="booking"]'
      );

      if (firstService) {
        firstService.checked = true;
      }
    } else {
      dateLabel.textContent = "Class Date";

      const firstClass = classesOptions.querySelector(
        'input[name="booking"]'
      );

      if (firstClass) {
        firstClass.checked = true;
      }
    }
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

  // 初期表示
  activateTab("services");
});