 // ==============================
// PRELOADER ANIMATION
// ==============================

window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    const loaderBar = document.getElementById("loaderBar");
    const loadingText = document.getElementById("loadingText");

    let width = 0;

    const interval = setInterval(() => {
        width += Math.random() * 20;

        if (width >= 100) {
            width = 100;
            clearInterval(interval);

            loaderBar.style.width = width + "%";
            loadingText.textContent = "READY!";

            setTimeout(() => {
                preloader.style.opacity = "0";

                setTimeout(() => {
                    preloader.style.display = "none";
                }, 800);
            }, 500);

        } else {
            loaderBar.style.width = width + "%";
        }
    }, 100);
});
const firebaseConfig = {
    apiKey: "AIzaSyAiGM9LOFMb9b-mb_gRCXK5qLFxfXrr-7o",
    authDomain: "portfolio-contact-18b5b.firebaseapp.com",
    databaseURL: "https://portfolio-contact-18b5b-default-rtdb.firebaseio.com",
    projectId: "portfolio-contact-18b5b",
    storageBucket: "portfolio-contact-18b5b.firebasestorage.app",
    messagingSenderId: "235021974946",
    appId: "1:235021974946:web:2e6941389d825dd46606fb",
    measurementId: "G-2LBNPRJD8P"
  };


// ==============================
// FIREBASE CONFIGURATION
// ==============================




// ==============================
// INITIALIZE FIREBASE
// ==============================

firebase.initializeApp(firebaseConfig);

// Reference to database
const contactFormDB = firebase.database().ref("contact-form");


// ==============================
// FORM SUBMISSION
// ==============================

document.getElementById("contact-form")
    .addEventListener("submit", submitForm);


function submitForm(e) {
    e.preventDefault();

    // Get values
    const name = getInputVal("name");
    const email = getInputVal("email");
    const subject = getInputVal("subject");
    const message = getInputVal("message");

    // Save to Firebase
    saveMessages(name, email, subject, message);

    // Success Message
    alert("✅ Message Sent Successfully!");

    // Reset form
    document.getElementById("contact-form").reset();
}


// ==============================
// SAVE DATA TO FIREBASE
// ==============================

function saveMessages(name, email, subject, message) {

    const newContact = contactFormDB.push();

    newContact.set({
        name: name,
        email: email,
        subject: subject,
        message: message,
        timestamp: new Date().toISOString()
    })
    .then(() => {
        console.log("Data saved successfully");
    })
    .catch((error) => {
        console.error("Error saving data:", error);
    });
}


// ==============================
// GET INPUT VALUE
// ==============================

function getInputVal(id) {
    return document.getElementById(id).value.trim();
}
 // Mobile Menu Toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.getElementById('navLinks');
        
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });

        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Form submission
        const contactForm = document.getElementById('contactForm');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            
            // In a real application, you would send this data to a server
            // For this demo, we'll just show an alert
            alert(`Thank you, ${name}! Your message has been sent. I'll get back to you soon at ${email}.`);
            
            // Reset form
            contactForm.reset();
        });

        // Three.js 3D Background
        let scene, camera, renderer, particles;
        
        function initThreeJS() {
            // Create scene
            scene = new THREE.Scene();
            
            // Create camera
            camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.z = 5;
            
            // Create renderer
            renderer = new THREE.WebGLRenderer({ 
                canvas: document.getElementById('threeCanvas'),
                alpha: true,
                antialias: true 
            });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            
            // Create particles
            const particlesGeometry = new THREE.BufferGeometry();
            const count = 1000;
            
            const positions = new Float32Array(count * 3);
            const colors = new Float32Array(count * 3);
            
            for(let i = 0; i < count * 3; i++) {
                positions[i] = (Math.random() - 0.5) * 20;
                colors[i] = Math.random();
            }
            
            particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
            
            const particlesMaterial = new THREE.PointsMaterial({
                size: 0.05,
                vertexColors: true,
                transparent: true,
                opacity: 0.6
            });
            
            particles = new THREE.Points(particlesGeometry, particlesMaterial);
            scene.add(particles);
            
            // Handle window resize
            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });
            
            // Start animation
            animate();
        }
        
        function animate() {
            requestAnimationFrame(animate);
            
            // Rotate particles
            particles.rotation.x += 0.0005;
            particles.rotation.y += 0.001;
            
            // Move particles slightly
            const positions = particles.geometry.attributes.position.array;
            for(let i = 0; i < positions.length; i += 3) {
                positions[i + 1] += 0.001;
                if(positions[i + 1] > 10) positions[i + 1] = -10;
            }
            particles.geometry.attributes.position.needsUpdate = true;
            
            renderer.render(scene, camera);
        }
        
        // Initialize Three.js
        initThreeJS();

        // Add hover effect to project cards
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-15px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Add floating animation to elements
        function floatElements() {
            const floatingElements = document.querySelectorAll('.floating-element');
            floatingElements.forEach((el, index) => {
                gsap.to(el, {
                    y: index % 2 === 0 ? 20 : -20,
                    duration: 3 + index,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut"
                });
            });
        }

        // Load GSAP for animations
        const gsapScript = document.createElement('script');
        gsapScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.4/gsap.min.js';
        gsapScript.onload = floatElements;
        document.head.appendChild(gsapScript);
