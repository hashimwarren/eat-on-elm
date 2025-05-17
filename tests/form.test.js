/**
 * @jest-environment jsdom
 */
import { jest } from "@jest/globals";

describe("Contact Form Validation", () => {
  // Set up DOM elements before tests
  beforeEach(() => {
    // Create mock DOM elements
    document.body.innerHTML = `
      <form id="contact-form">
        <div>
          <input type="text" id="name" name="name">
        </div>
        <div>
          <input type="email" id="email" name="email">
        </div>
        <div>
          <input type="text" id="subject" name="subject">
        </div>
        <div>
          <textarea id="message" name="message"></textarea>
        </div>
        <button type="submit">Submit</button>
      </form>
    `;

    // Define the form validation function
    global.setupFormValidation = function () {
      const contactForm = document.getElementById("contact-form");
      if (!contactForm) return;

      contactForm.addEventListener("submit", (event) => {
        let isValid = true;
        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const subjectInput = document.getElementById("subject");
        const messageInput = document.getElementById("message");

        // Reset error states
        [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
          input.classList.remove("border-red-500");
          const errorEl = input.parentNode.querySelector(".error-message");
          if (errorEl) errorEl.remove();
        });

        // Validate name
        if (!nameInput.value.trim()) {
          showError(nameInput, "Name is required");
          isValid = false;
        }

        // Validate email
        if (!emailInput.value.trim()) {
          showError(emailInput, "Email is required");
          isValid = false;
        } else if (!isValidEmail(emailInput.value)) {
          showError(emailInput, "Please enter a valid email address");
          isValid = false;
        }

        // Validate subject
        if (!subjectInput.value.trim()) {
          showError(subjectInput, "Subject is required");
          isValid = false;
        }

        // Validate message
        if (!messageInput.value.trim()) {
          showError(messageInput, "Message is required");
          isValid = false;
        }

        if (!isValid) {
          event.preventDefault();
        }
      });

      function showError(input, message) {
        input.classList.add("border-red-500");
        const errorDiv = document.createElement("div");
        errorDiv.className = "error-message text-red-500 text-sm mt-1";
        errorDiv.textContent = message;
        input.parentNode.appendChild(errorDiv);
      }

      function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
      }
    };

    // Initialize form validation
    setupFormValidation();
  });

  test("should prevent submission with empty fields", () => {
    const form = document.getElementById("contact-form");
    const submitEvent = new Event("submit");

    // Mock preventDefault
    submitEvent.preventDefault = jest.fn();

    // Trigger form submission
    form.dispatchEvent(submitEvent);

    // Check that preventDefault was called (submission was blocked)
    expect(submitEvent.preventDefault).toHaveBeenCalled();

    // Check error messages for all required fields
    expect(document.querySelectorAll(".error-message").length).toBe(4);
  });

  test("should validate email format", () => {
    const form = document.getElementById("contact-form");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    // Fill in fields with valid data except email
    nameInput.value = "Test User";
    emailInput.value = "invalid-email";
    subjectInput.value = "Test Subject";
    messageInput.value = "Test message content";

    const submitEvent = new Event("submit");
    submitEvent.preventDefault = jest.fn();

    // Trigger form submission
    form.dispatchEvent(submitEvent);

    // Check that preventDefault was called
    expect(submitEvent.preventDefault).toHaveBeenCalled();

    // Check for email format error message
    const emailError = emailInput.parentNode.querySelector(".error-message");
    expect(emailError).not.toBeNull();
    expect(emailError.textContent).toContain("valid email");
  });

  test("should accept valid form submission", () => {
    const form = document.getElementById("contact-form");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    // Fill in all fields with valid data
    nameInput.value = "Test User";
    emailInput.value = "test@example.com";
    subjectInput.value = "Test Subject";
    messageInput.value = "Test message content";

    const submitEvent = new Event("submit");
    submitEvent.preventDefault = jest.fn();

    // Trigger form submission
    form.dispatchEvent(submitEvent);

    // Check that preventDefault was NOT called
    expect(submitEvent.preventDefault).not.toHaveBeenCalled();

    // Check there are no error messages
    expect(document.querySelectorAll(".error-message").length).toBe(0);
  });
});
// No local imports to update in this file.
