document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('freeLessonForm');
    
    if (!form) return;
    
    // Form validation patterns
    const patterns = {
        name: /^[а-яА-ЯёЁa-zA-Z\s-]{2,50}$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^\d{10,15}$/
    };
    
    // Add styles for phone input container if not already added
    if (!document.getElementById('phone-input-styles')) {
        const style = document.createElement('style');
        style.id = 'phone-input-styles';
        style.textContent = `
            .phone-input-container {
                position: relative;
                display: flex;
                align-items: center;
                background-color: rgba(255, 255, 255, 0.03);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 8px;
                overflow: hidden;
            }
            
            .phone-prefix {
                padding: 0.75rem 0.5rem 0.75rem 1rem;
                background-color: rgba(59, 130, 246, 0.1);
                color: var(--primary);
                font-weight: 500;
                border-right: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .phone-input-container input {
                flex: 1;
                border: none !important;
                background: transparent !important;
                padding-left: 0.75rem;
                height: 100%;
            }
            
            .phone-input-container input:focus {
                box-shadow: none !important;
                outline: none !important;
            }
            
            .form-group.error .phone-input-container {
                border-color: #ef4444;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Form validation function
    function validateField(field, pattern) {
        const value = field.value.trim();
        const errorElement = field.nextElementSibling;
        
        if (!value) {
            showError(field, 'Это поле обязательно для заполнения');
            return false;
        }
        
        if (!pattern.test(value)) {
            if (field.type === 'email') {
                showError(field, 'Пожалуйста, введите корректный email');
            } else if (field.name === 'phone') {
                showError(field, 'Формат: (000) 000 00 00');
            } else {
                showError(field, 'Пожалуйста, введите корректные данные');
            }
            return false;
        }
        
        clearError(field);
        return true;
    }
    
    // Show error message
    function showError(field, message) {
        if (!field) return;
        
        if (field === form) {
            // Handle form-level errors
            const existingError = form.querySelector('.form-error-message');
            if (existingError) {
                existingError.textContent = message;
                return;
            }
            
            const errorElement = document.createElement('div');
            errorElement.className = 'form-error-message';
            errorElement.textContent = message;
            errorElement.style.color = '#ef4444';
            errorElement.style.marginTop = '10px';
            errorElement.style.textAlign = 'center';
            
            form.insertBefore(errorElement, form.firstChild);
            return;
        }
        
        // Handle field-level errors
        field.classList.add('error');
        let errorElement = field.nextElementSibling;
        
        // Create error message element if it doesn't exist
        if (!errorElement || !errorElement.classList.contains('error-message')) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            field.parentNode.insertBefore(errorElement, field.nextSibling);
        }
        
        field.classList.add('error');
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    
    // Clear error message
    function clearError(field) {
        if (!field) return;
        
        if (field === form) {
            // Clear form-level errors
            const formError = form.querySelector('.form-error-message');
            if (formError) {
                formError.remove();
            }
            return;
        }
        
        // Clear field-level errors
        field.classList.remove('error');
        const errorElement = field.nextElementSibling;
        if (errorElement && errorElement.classList.contains('error-message')) {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }
    }
    
    // Show success message
    function showSuccessMessage(formElement, message) {
        // Remove any existing messages
        const existingMessage = formElement.querySelector('.success-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.textContent = message;
        successMessage.style.color = '#10b981';
        successMessage.style.marginTop = '20px';
        successMessage.style.padding = '10px';
        successMessage.style.borderRadius = '4px';
        successMessage.style.backgroundColor = '#ecfdf5';
        successMessage.style.textAlign = 'center';
        
        formElement.insertBefore(successMessage, formElement.firstChild);
    }
    
    // Phone number formatting
    function formatPhoneNumber(phone) {
        const cleaned = ('' + phone).replace(/\D/g, '');
        // Match 10 digits (without country code) for Russian numbers
        const match = cleaned.match(/^(\d{1,3})(\d{0,3})(\d{0,2})(\d{0,2})$/);
        
        if (!match) return phone;
        
        const formatted = [];
        if (match[1]) formatted.push(`(${match[1]}`);
        if (match[2]) formatted.push(`) ${match[2]}`);
        if (match[3]) formatted.push(` ${match[3]}`);
        if (match[4]) formatted.push(` ${match[4]}`);
        
        return formatted.join('');
    }
    
    // Event listeners for form fields
    const nameInput = form.querySelector('input[name="name"]');
    const emailInput = form.querySelector('input[type="email"]');
    const phoneInput = form.querySelector('input[type="tel"]');
    
    // Real-time validation
    nameInput?.addEventListener('input', () => {
        validateField(nameInput, patterns.name);
    });
    
    emailInput?.addEventListener('input', () => {
        validateField(emailInput, patterns.email);
    });
    
    // Phone input validation - only digits allowed
    phoneInput?.addEventListener('input', (e) => {
        const input = e.target;
        // Remove all non-digit characters
        const cleaned = input.value.replace(/\D/g, '');
        input.value = cleaned;
        
        // Validate the field with the new pattern
        let numbers = inputValue.replace(/\D/g, '');
        
        // Limit to 10 digits
        numbers = numbers.substring(0, 10);
        
        // Format the number
        let formattedValue = '';
        if (numbers.length > 0) {
            // Always add opening parenthesis
            formattedValue = '(' + numbers.substring(0, 3);
            
            if (numbers.length > 3) {
                formattedValue += ') ' + numbers.substring(3, 6);
                
                if (numbers.length > 6) {
                    formattedValue += ' ' + numbers.substring(6, 8);
                    
                    if (numbers.length > 8) {
                        formattedValue += ' ' + numbers.substring(8, 10);
                    }
                }
            } else if (numbers.length === 3) {
                formattedValue += ')'; // Close parenthesis if exactly 3 digits
            }
        }
        
        // Update the input value
        input.value = formattedValue;
        
        // Update data attribute for form submission
        phoneInput.setAttribute('data-phone-value', '+7' + numbers);
        
        // Set cursor position
        let newCursorPosition = cursorPosition;
        if (cursorPosition === 1 && inputValue.length === 0) {
            newCursorPosition = 2; // Skip the opening parenthesis
        } else if (cursorPosition === 5 && inputValue.length < 5) {
            newCursorPosition = 6; // Skip the closing parenthesis and space
        } else if (cursorPosition === 9 && inputValue.length < 9) {
            newCursorPosition = 10; // Skip the space
        } else if (cursorPosition === 12 && inputValue.length < 12) {
            newCursorPosition = 13; // Skip the space
        }
        
        // Ensure cursor stays within bounds
        newCursorPosition = Math.min(newCursorPosition, formattedValue.length);
        input.setSelectionRange(newCursorPosition, newCursorPosition);
        
        // Validate the field
        validateField(phoneInput, patterns.phone);
    });
    
    // Handle backspace key
    phoneInput?.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace') {
            const input = e.target;
            const cursorPosition = input.selectionStart;
            
            // If backspace is pressed at the start of a group, jump over the formatting
            if (cursorPosition === 5 || cursorPosition === 9 || cursorPosition === 12) {
                e.preventDefault();
                input.setSelectionRange(cursorPosition - 1, cursorPosition - 1);
            }
        }
    });
    
    // Form submission
    form?.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get the full phone number with +7
        const phoneWithPrefix = phoneInput ? '+7' + (phoneInput.value || '') : '';
        
        // Validate all fields
        const isNameValid = validateField(nameInput, patterns.name);
        const isEmailValid = validateField(emailInput, patterns.email);
        const isPhoneValid = validateField(phoneInput, patterns.phone);
        
        // If any field is invalid, stop form submission
        if (!isNameValid || !isEmailValid || !isPhoneValid) {
            // Scroll to the first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }
        
        const submitButton = form.querySelector('button[type="submit"]');
        const originalButtonText = submitButton ? submitButton.innerHTML : '';
        
        try {
            // Show loading state
            if (submitButton) {
                submitButton.disabled = true;
                submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
            }
            
            // Prepare form data
            const formData = new FormData(form);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = key === 'phone' ? phoneWithPrefix : value;
            });
            
            // Here you would typically send the data to your server
            // For example:
            // const response = await fetch('/api/submit-form', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(formObject),
            // });
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Show success message
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <div>
                    <h4>Спасибо за заявку!</h4>
                    <p>Мы отправили ссылку на бесплатный урок на вашу почту.</p>
                </div>
            `;
            
            form.innerHTML = '';
            form.appendChild(successMessage);
            form.style.padding = '2rem';
            
            // Reset form after showing success message
            form.reset();
            
        } catch (error) {
            console.error('Error submitting form:', error);
            
            // Show error message
            const errorMessage = document.createElement('div');
            errorMessage.className = 'error-message';
            errorMessage.innerHTML = `
                <i class="fas fa-exclamation-circle"></i>
                <div>
                    <h4>Произошла ошибка</h4>
                    <p>Пожалуйста, попробуйте отправить форму позже.</p>
                </div>
            `;
            
            form.insertBefore(errorMessage, form.firstChild);
            
        } finally {
            // Reset button state
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = 'Получить урок';
            }
        }
    });
    
    // Add Font Awesome if not already loaded
    if (!document.querySelector('link[href*="font-awesome"]') && !document.querySelector('link[href*="fontawesome"]')) {
        const fontAwesome = document.createElement('link');
        fontAwesome.rel = 'stylesheet';
        fontAwesome.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css';
        document.head.appendChild(fontAwesome);
    }
    
    // Add styles for success/error messages
    const style = document.createElement('style');
    style.textContent = `
        .success-message,
        .error-message {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
            padding: 1.5rem;
            border-radius: 8px;
            margin-bottom: 1.5rem;
            width: 100%;
            box-sizing: border-box;
        }
        
        .success-message {
            background-color: rgba(16, 185, 129, 0.1);
            border: 1px solid rgba(16, 185, 129, 0.2);
            color: #10b981;
        }
        
        .error-message {
            background-color: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.2);
            color: #ef4444;
        }
        
        .success-message i,
        .error-message i {
            font-size: 1.5rem;
            margin-top: 0.25rem;
            flex-shrink: 0;
        }
        
        .success-message h4,
        .error-message h4 {
            margin: 0 0 0.5rem 0;
            color: inherit;
            font-size: 1.1rem;
        }
        
        .success-message p,
        .error-message p {
            margin: 0;
            font-size: 0.9rem;
            font-size: 0.95rem;
            opacity: 0.9;
        }
    `;
    
    document.head.appendChild(style);
});
