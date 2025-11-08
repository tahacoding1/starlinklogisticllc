  document.getElementById('year').textContent = new Date().getFullYear();

        function toggleMobile() {
            const nav = document.querySelector('nav.desktop');
            if (nav.style.display === 'flex') {
                nav.style.display = 'none';
            } else {
                nav.style.display = 'flex';
                nav.style.flexDirection = 'column';
                nav.style.position = 'absolute';
                nav.style.right = '20px';
                nav.style.top = '70px';
                nav.style.background = 'rgba(255,255,255,0.95)';
                nav.style.padding = '12px';
                nav.style.borderRadius = '10px';
                nav.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)';
            }
        }

        window.addEventListener('resize', () => {
            const nav = document.querySelector('nav.desktop');
            if (window.innerWidth > 880) {
                nav.style.display = 'flex';
                nav.style.flexDirection = 'row';
                nav.style.position = 'static';
                nav.style.background = 'transparent';
                nav.style.boxShadow = 'none';
            } else {
                nav.style.display = 'none';
            }
        });
           

          function handleContact(event) {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        // Name validation: only alphabets
        const nameRegex = /^[A-Za-z\s]+$/;
        if (!nameRegex.test(name)) {
            alert("Name can contain only letters and spaces.");
            return false;
        }

        // Email validation: must end with @gmail.com
        const emailRegex = /^[^\s@]+@gmail\.com$/;
        if (!emailRegex.test(email)) {
            alert("Email must be a valid Gmail address ending with @gmail.com.");
            return false;
        }

        // Phone validation: US number format (10 digits)
        const phoneRegex = /^(\(\d{3}\)\s?\d{3}-\d{4}|\d{10}|\d{3}-\d{3}-\d{4})$/;
        if (!phoneRegex.test(phone)) {
            alert("Phone number must be a valid US number (10 digits, e.g., 1234567890 or (123) 456-7890).");
            return false;
        }

        // Optional: Message validation
        if (message.length < 5) {
            alert("Message must be at least 5 characters long.");
            return false;
        }

        // If all validations pass
        alert(`Thank you ${name}! Your message has been sent.`);
        document.getElementById('contactForm').reset();
        return true;
    }