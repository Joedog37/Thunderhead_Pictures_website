/**
 * Thunderhead Pictures - Contact & Community Module
 * Handles client-side form validation, submission simulation, and feedback alerts.
 */

function initContact() {
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const subjectInput = document.getElementById('contact-subject');
      const messageInput = document.getElementById('contact-message');
      const submitBtn = document.getElementById('contact-submit-btn');

      // Clear previous validation errors
      clearFormErrors(contactForm);
      if (formFeedback) {
        formFeedback.innerHTML = '';
        formFeedback.className = 'form-feedback-banner';
      }

      let isValid = true;

      // Validate Name
      if (!nameInput.value.trim()) {
        showFieldError(nameInput, 'Please enter your name.');
        isValid = false;
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim()) {
        showFieldError(emailInput, 'Please enter your email address.');
        isValid = false;
      } else if (!emailRegex.test(emailInput.value.trim())) {
        showFieldError(emailInput, 'Please enter a valid email address.');
        isValid = false;
      }

      // Validate Subject
      if (!subjectInput.value.trim()) {
        showFieldError(subjectInput, 'Please select or enter a subject.');
        isValid = false;
      }

      // Validate Message
      if (!messageInput.value.trim()) {
        showFieldError(messageInput, 'Please enter your message.');
        isValid = false;
      } else if (messageInput.value.trim().length < 10) {
        showFieldError(messageInput, 'Message must be at least 10 characters long.');
        isValid = false;
      }

      if (!isValid) {
        // Focus first invalid input
        const firstInvalid = contactForm.querySelector('.is-invalid');
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      // Simulation of submission
      if (submitBtn) {
        submitBtn.disabled = true;
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = `
          <svg class="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
            <path d="M12 2a10 10 0 0 1 10 10"></path>
          </svg>
          <span>Sending Message...</span>
        `;

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          contactForm.reset();

          if (formFeedback) {
            formFeedback.className = 'form-feedback-banner alert-success';
            formFeedback.innerHTML = `
              <div class="alert-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <div class="alert-content">
                <strong>Message Sent Successfully!</strong>
                <p>Thank you for reaching out to Thunderhead Pictures. We will get back to you soon.</p>
              </div>
              <button type="button" class="alert-close-btn" aria-label="Close notification" onclick="this.parentElement.innerHTML='';">&times;</button>
            `;
            formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }, 800);
      }
    });

    // Real-time input clearing on typing
    contactForm.querySelectorAll('.form-input, .form-textarea, .form-select').forEach(input => {
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          input.classList.remove('is-invalid');
          const errorMsg = input.parentElement.querySelector('.field-error-msg');
          if (errorMsg) {
            errorMsg.remove();
          }
        }
      });
    });
  }

  // Quick Newsletter Subscription
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const newsEmail = document.getElementById('newsletter-email');
      const newsBtn = document.getElementById('newsletter-submit-btn');

      if (!newsEmail || !newsEmail.value.trim()) return;

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(newsEmail.value.trim())) {
        if (newsletterFeedback) {
          newsletterFeedback.className = 'newsletter-feedback alert-error';
          newsletterFeedback.textContent = 'Please enter a valid email address.';
        }
        return;
      }

      if (newsBtn) {
        newsBtn.disabled = true;
      }

      setTimeout(() => {
        if (newsBtn) {
          newsBtn.disabled = false;
        }
        newsletterForm.reset();
        if (newsletterFeedback) {
          newsletterFeedback.className = 'newsletter-feedback alert-success';
          newsletterFeedback.textContent = 'Subscribed! You will receive future project and release updates.';
          setTimeout(() => {
            newsletterFeedback.textContent = '';
            newsletterFeedback.className = 'newsletter-feedback';
          }, 4500);
        }
      }, 600);
    });
  }
}

function showFieldError(inputElement, message) {
  inputElement.classList.add('is-invalid');
  const parent = inputElement.parentElement;
  
  // Remove existing error message if present
  const existingError = parent.querySelector('.field-error-msg');
  if (existingError) {
    existingError.remove();
  }

  const errorEl = document.createElement('span');
  errorEl.className = 'field-error-msg';
  errorEl.textContent = message;
  parent.appendChild(errorEl);
}

function clearFormErrors(formElement) {
  formElement.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
  formElement.querySelectorAll('.field-error-msg').forEach(el => el.remove());
}

// Global exposure
window.ThunderheadContact = {
  init: initContact
};
