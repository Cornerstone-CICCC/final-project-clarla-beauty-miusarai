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