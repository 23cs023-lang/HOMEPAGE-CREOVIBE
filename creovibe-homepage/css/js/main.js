
// Main JavaScript for CreoVibe Platform

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('CreoVibe platform loaded');
    
    // Initialize all components
    initTestimonialsSlider();
    initModals();
    initMobileMenu();
    
    // Add smooth scrolling for anchor links
    initSmoothScrolling();
});

// ========== TESTIMONIALS SLIDER ==========
function initTestimonialsSlider() {
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    console.log('Testimonials found:', testimonials.length);
    console.log('Dots found:', dots.length);
    console.log('Prev button:', prevBtn);
    console.log('Next button:', nextBtn);
    
    // If no testimonials, exit
    if (testimonials.length === 0) {
        console.log('No testimonials found');
        return;
    }
    
    let currentSlide = 0;
    let slideInterval;
    
    // Function to show a specific slide
    function showSlide(index) {
        console.log('Showing slide:', index);
        
        // Hide all testimonials
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show the selected testimonial
        if (testimonials[index]) {
            testimonials[index].classList.add('active');
        }
        
        // Activate the corresponding dot
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        
        currentSlide = index;
    }
    
    // Next slide function
    function nextSlide() {
        console.log('Next slide clicked');
        currentSlide = (currentSlide + 1) % testimonials.length;
        showSlide(currentSlide);
        resetAutoSlide();
    }
    
    // Previous slide function
    function prevSlide() {
        console.log('Prev slide clicked');
        currentSlide = (currentSlide - 1 + testimonials.length) % testimonials.length;
        showSlide(currentSlide);
        resetAutoSlide();
    }
    
    // Reset auto slide timer
    function resetAutoSlide() {
        clearInterval(slideInterval);
        startAutoSlide();
    }
    
    // Start auto sliding
    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000); // Change every 5 seconds
    }
    
    // Add event listeners to buttons
    if (nextBtn) {
        console.log('Adding click listener to next button');
        nextBtn.addEventListener('click', nextSlide);
    } else {
        console.log('Next button not found!');
    }
    
    if (prevBtn) {
        console.log('Adding click listener to prev button');
        prevBtn.addEventListener('click', prevSlide);
    } else {
        console.log('Prev button not found!');
    }
    
    // Add event listeners to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            console.log('Dot clicked:', index);
            showSlide(index);
            resetAutoSlide();
        });
    });
    
    // Initialize - show first slide
    showSlide(0);
    
    // Start auto sliding on load
    startAutoSlide();
}

// ========== MODAL FUNCTIONS ==========
function initModals() {
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                closeModal(modal.id);
            }
        });
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                closeModal(activeModal.id);
            }
        }
    });
}

function showLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
}

function showRegisterModal(userType = '') {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Pre-select user type if provided
        if (userType) {
            const radio = modal.querySelector(`input[value="${userType}"]`);
            if (radio) {
                radio.checked = true;
            }
        }
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }
}

// Show other modal functions (for demo purposes)
function showArtistSearch() {
    // Redirect to browse artists page
    window.location.href = "browse-artists.html";
}

function showAboutModal() {
    alert('About Us modal would open here.');
}

function showFAQModal() {
    alert('FAQ modal would open here.');
}

function showContactModal() {
    alert('Contact modal would open here.');
}

function showTermsModal() {
    alert('Terms & Conditions modal would open here.');
}

function showPrivacyModal() {
    alert('Privacy Policy modal would open here.');
}

// ========== MOBILE MENU ==========
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.querySelector('i').classList.toggle('fa-bars');
            this.querySelector('i').classList.toggle('fa-times');
        });
        
        // Close mobile menu when clicking on a link
        const navItems = navLinks.querySelectorAll('a');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            });
        });
    }
}

// ========== SMOOTH SCROLLING ==========
function initSmoothScrolling() {
    // Select all links with hashes
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's a javascript link or modal trigger
            if (href === '#' || href.startsWith('javascript:')) {
                return;
            }
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                const navLinks = document.querySelector('.nav-links');
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    const menuBtn = document.querySelector('.mobile-menu-btn i');
                    if (menuBtn) {
                        menuBtn.classList.remove('fa-times');
                        menuBtn.classList.add('fa-bars');
                    }
                }
                
                // Scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for header
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========== FORM HANDLING ==========
// ========== FORM HANDLING ==========
// Login Form Submission
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail')?.value.trim();
        const password = document.getElementById('loginPassword')?.value;
        const role = document.querySelector('input[name="role"]:checked')?.value || 'client';
        
        let isValid = true;
        
        // Validation functions (add these if not present)
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }
        
        function showError(elementId, message) {
            const errorElement = document.getElementById(elementId + 'Error');
            if (errorElement) {
                errorElement.textContent = message;
                errorElement.style.display = 'block';
            }
        }
        
        // Clear previous errors
        document.querySelectorAll('.error-message').forEach(el => {
            el.style.display = 'none';
        });
        
        // Validate email
        if (!email || !validateEmail(email)) {
            showError('loginEmail', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate password
        if (!password || password.length < 6) {
            showError('loginPassword', 'Password must be at least 6 characters');
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            const successMessage = document.getElementById('loginSuccess');
            if (successMessage) {
                successMessage.style.display = 'block';
            }
            
            // Simulate login process
            setTimeout(() => {
                closeModal('loginModal');
                alert(`Welcome back! Logged in as ${role}.`);
                
                // Reset form
                loginForm.reset();
                
                // Hide success message
                if (successMessage) {
                    successMessage.style.display = 'none';
                }
            }, 1500);
        }
    });
}

// Register Form Submission
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        const userType = document.querySelector('input[name="registerUserType"]:checked').value;
        
        // Demo validation
        if (!name || !email || !password || !confirmPassword) {
            alert('Please fill in all fields.');
            return;
        }
        
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        
        if (password.length < 6) {
            alert('Password must be at least 6 characters long.');
            return;
        }
        
        alert(`Registration successful!\nName: ${name}\nEmail: ${email}\nUser Type: ${userType}`);
        closeModal('registerModal');
        registerForm.reset();
    });
}

// ========== UTILITY FUNCTIONS ==========
// Add active class to nav links on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
// ========== ENHANCED MODAL FUNCTIONS ==========
let selectedUserType = 'client'; // Default

function showSignupTypeModal() {
    closeAllModals();
    document.getElementById('signupTypeModal').classList.add('active');
}

function selectSignupType(userType) {
    selectedUserType = userType;
    closeAllModals();
    showRegisterForm(userType);
}

function showRegisterForm(userType) {
    const modal = document.getElementById('registerModal');
    const title = document.getElementById('registerTitle');
    const indicator = document.getElementById('userTypeIndicator');
    const clientFields = document.getElementById('clientFields');
    const artistFields = document.getElementById('artistFields');
    
    // Update UI based on user type
    if (userType === 'client') {
        title.textContent = 'Create Client Account';
        indicator.innerHTML = `
            <span class="user-type-badge client-badge">
                <i class="fas fa-user-tie"></i> Client
            </span>
            <button class="btn-change-type" onclick="showSignupTypeModal()">
                <i class="fas fa-exchange-alt"></i> Change
            </button>
        `;
        clientFields.style.display = 'block';
        artistFields.style.display = 'none';
    } else if (userType === 'artist') {
        title.textContent = 'Create Artist Account';
        indicator.innerHTML = `
            <span class="user-type-badge artist-badge">
                <i class="fas fa-paint-brush"></i> Artist
            </span>
            <button class="btn-change-type" onclick="showSignupTypeModal()">
                <i class="fas fa-exchange-alt"></i> Change
            </button>
        `;
        clientFields.style.display = 'none';
        artistFields.style.display = 'block';
    }
    
    modal.classList.add('active');
}

function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const icon = field.nextElementSibling.querySelector('i');
    
    if (field.type === 'password') {
        field.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        field.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

function showForgotPasswordModal() {
    closeAllModals();
    document.getElementById('forgotPasswordModal').classList.add('active');
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
}

// Update your existing showRegisterModal function
function showRegisterModal(userType = 'client') {
    closeAllModals();
    showRegisterForm(userType);
}