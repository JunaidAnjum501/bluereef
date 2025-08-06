/**
 * Abdullah City Real Estate Website
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS Animation Library
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
    
    // Mobile Menu Toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });
    
    // Testimonial Slider (if exists)
    const testimonialSlider = document.querySelector('.testimonial-slider');
    if (testimonialSlider) {
        let currentSlide = 0;
        const slides = testimonialSlider.querySelectorAll('.testimonial-slide');
        const totalSlides = slides.length;
        const nextButton = document.querySelector('.testimonial-next');
        const prevButton = document.querySelector('.testimonial-prev');
        
        // Initialize slider
        updateSlider();
        
        // Next button
        if (nextButton) {
            nextButton.addEventListener('click', function() {
                currentSlide = (currentSlide + 1) % totalSlides;
                updateSlider();
            });
        }
        
        // Previous button
        if (prevButton) {
            prevButton.addEventListener('click', function() {
                currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
                updateSlider();
            });
        }
        
        // Update slider function
        function updateSlider() {
            slides.forEach((slide, index) => {
                if (index === currentSlide) {
                    slide.classList.remove('hidden');
                    slide.classList.add('block');
                } else {
                    slide.classList.remove('block');
                    slide.classList.add('hidden');
                }
            });
        }
    }
    
    // Property Gallery (if exists)
    const propertyGallery = document.querySelector('.property-gallery');
    if (propertyGallery) {
        const galleryItems = propertyGallery.querySelectorAll('.gallery-item');
        const galleryModal = document.querySelector('.gallery-modal');
        const modalImage = document.querySelector('.modal-image');
        const closeModal = document.querySelector('.close-modal');
        
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const imgSrc = this.querySelector('img').getAttribute('src');
                modalImage.setAttribute('src', imgSrc);
                galleryModal.classList.remove('hidden');
                document.body.classList.add('overflow-hidden');
            });
        });
        
        if (closeModal) {
            closeModal.addEventListener('click', function() {
                galleryModal.classList.add('hidden');
                document.body.classList.remove('overflow-hidden');
            });
        }
        
        // Close modal on outside click
        galleryModal.addEventListener('click', function(e) {
            if (e.target === galleryModal) {
                galleryModal.classList.add('hidden');
                document.body.classList.remove('overflow-hidden');
            }
        });
    }
    
    // FAQ Toggles (if exists)
    const faqToggles = document.querySelectorAll('.faq-toggle');
    if (faqToggles.length > 0) {
        faqToggles.forEach(toggle => {
            toggle.addEventListener('click', function() {
                const content = this.nextElementSibling;
                const icon = this.querySelector('i');
                
                content.classList.toggle('hidden');
                icon.classList.toggle('fa-plus');
                icon.classList.toggle('fa-minus');
                icon.classList.toggle('rotate-45');
            });
        });
    }
    
    // Contact Form Validation (if exists)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone')?.value;
            const subject = document.getElementById('subject')?.value;
            const message = document.getElementById('message').value;
            
            let isValid = true;
            let errorMessage = '';
            
            // Required fields validation
            if (!name) {
                isValid = false;
                errorMessage += 'Name is required.\n';
            }
            
            if (!email) {
                isValid = false;
                errorMessage += 'Email is required.\n';
            }
            
            if (document.getElementById('phone') && !phone) {
                isValid = false;
                errorMessage += 'Phone number is required.\n';
            }
            
            if (document.getElementById('subject') && !subject) {
                isValid = false;
                errorMessage += 'Subject is required.\n';
            }
            
            if (!message) {
                isValid = false;
                errorMessage += 'Message is required.\n';
            }
            
            // Email validation
            if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                isValid = false;
                errorMessage += 'Please enter a valid email address.\n';
            }
            
            // Phone validation (if phone field exists)
            if (phone && !/^[0-9\+\-\s]+$/.test(phone)) {
                isValid = false;
                errorMessage += 'Please enter a valid phone number.\n';
            }
            
            if (!isValid) {
                alert(errorMessage);
                return;
            }
            
            // If all validations pass, you would normally submit the form
            // For this demo, we'll just show a success message
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
    
    // Back to Top Button
    const backToTopButton = document.getElementById('back-to-top');
    if (backToTopButton) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.remove('hidden');
            } else {
                backToTopButton.classList.add('hidden');
            }
        });
        
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Sticky Header Effect
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 50) {
                header.classList.add('shadow-md');
                header.classList.add('bg-white/95');
                header.classList.remove('bg-white');
            } else {
                header.classList.remove('shadow-md');
                header.classList.remove('bg-white/95');
                header.classList.add('bg-white');
            }
        });
    }
});