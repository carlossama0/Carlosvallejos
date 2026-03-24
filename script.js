document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile specific interactions
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu on link click
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('active');
                hamburger.querySelector('i').classList.remove('fa-times');
                hamburger.querySelector('i').classList.add('fa-bars');
            }
        });
    });

    // 2. Cookie Banner Logic
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptCookies = document.getElementById('accept-cookies');
    const rejectCookies = document.getElementById('reject-cookies');

    // Check if user already accepted/rejected
    if (!localStorage.getItem('cookiesAccepted')) {
        // Show banner
        cookieBanner.classList.remove('hidden');
    }

    acceptCookies.addEventListener('click', () => {
        localStorage.setItem('cookiesAccepted', 'true');
        cookieBanner.classList.add('hidden');
    });

    rejectCookies.addEventListener('click', () => {
        localStorage.setItem('cookiesAccepted', 'false');
        cookieBanner.classList.add('hidden');
    });

    // 3. Reservation System Logic
    const dateInput = document.getElementById('res-date');
    const timeSelect = document.getElementById('res-time');
    const bookingForm = document.getElementById('booking-form');
    const submitBtn = document.getElementById('submit-btn');
    const loadingDiv = document.getElementById('loading');
    const successModal = document.getElementById('success-modal');
    const closeModal = document.querySelector('.close-modal');
    const modalDetails = document.getElementById('modal-details');

    // Set minimum date to today
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const todayString = `${yyyy}-${mm}-${dd}`;
    
    if(dateInput) {
        dateInput.setAttribute('min', todayString);

        // Mock slots available
        const timeSlots = [
            "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM",
            "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM"
        ];

        dateInput.addEventListener('change', (e) => {
            const selectedDate = e.target.value;
            if (selectedDate) {
                timeSelect.disabled = false;
                timeSelect.innerHTML = '<option value="" disabled selected>Seleccione la hora</option>';
                
                // Simulating real-time availability check (random availability to make it "real")
                const availableSlots = timeSlots.filter(() => Math.random() > 0.3); // 70% chance a slot is available
                
                if (availableSlots.length === 0) {
                     timeSelect.innerHTML = '<option value="" disabled selected>No hay disponibilidad este día</option>';
                     return;
                }

                availableSlots.forEach(slot => {
                    const option = document.createElement('option');
                    option.value = slot;
                    option.textContent = slot;
                    timeSelect.appendChild(option);
                });
            }
        });
    }

    // Form Submission
    if(bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Hide button, show loading
            submitBtn.classList.add('hidden');
            loadingDiv.classList.remove('hidden');

            // Capture data
            const date = dateInput.value;
            const time = timeSelect.value;
            const guests = document.getElementById('res-guests').value;
            const name = document.getElementById('res-name').value;
            const email = document.getElementById('res-email').value;

            // Simulate API call and calendar integration
            setTimeout(() => {
                loadingDiv.classList.add('hidden');
                submitBtn.classList.remove('hidden');
                
                // Format date correctly
                const dateParts = date.split('-');
                const formattedDate = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

                // Populate Modal
                modalDetails.innerHTML = `
                    <p><strong>A nombre de:</strong> ${name} (${email})</p>
                    <p><strong>Fecha:</strong> ${formattedDate}</p>
                    <p><strong>Hora:</strong> ${time}</p>
                    <p><strong>Comensales:</strong> ${guests} personas</p>
                    <p><em>* Se ha enviado la invitación y detalles a tu correo electrónico.</em></p>
                `;

                // Show success modal
                successModal.classList.remove('hidden');
                
                // Reset form
                bookingForm.reset();
                timeSelect.disabled = true;
                timeSelect.innerHTML = '<option value="" disabled selected>Selecciona fecha primero</option>';
            }, 2000); // 2 seconds delay
        });
    }

    // Close Modal Events
    if(closeModal) {
        closeModal.addEventListener('click', () => {
            successModal.classList.add('hidden');
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target == successModal) {
            successModal.classList.add('hidden');
        }
    });

    // 4. Smooth Scrolling for navbar links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    if(navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            } else {
                navbar.style.boxShadow = 'none';
            }
        });
    }
});
