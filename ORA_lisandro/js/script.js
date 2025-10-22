  // Theme Toggle
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = document.getElementById('themeIcon');
        const html = document.documentElement;

        // Cargar tema guardado
        const savedTheme = localStorage.getItem('theme') || 'light';
        html.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);

        themeToggle.addEventListener('click', () => {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });

        function updateThemeIcon(theme) {
            if (theme === 'dark') {
                themeIcon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
            } else {
                themeIcon.innerHTML = '<path d="M12 18c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6zm0-10c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zM13 1h-2v3h2V1zm0 19h-2v3h2v-3zM4.22 4.93l1.41-1.41 2.12 2.12-1.41 1.41L4.22 4.93zM18.36 16.95l-1.41 1.41 2.12 2.12 1.41-1.41-2.12-2.12zM1 13h3v-2H1v2zm19 0h3v-2h-3v2zM6.34 18.36l-2.12 2.12 1.41 1.41 2.12-2.12-1.41-1.41zM19.78 4.93l-2.12 2.12 1.41 1.41 2.12-2.12-1.41-1.41z"/>';
            }
        }

        // Toggle menu móvil
        const toggleNav = document.getElementById('toggleNav');
        const mainNav = document.getElementById('mainNav');

        toggleNav.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
            });
        });

        // Scroll suave
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Indicador de scroll
        window.addEventListener('scroll', () => {
            const scrollIndicator = document.getElementById('scrollIndicator');
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            scrollIndicator.style.width = scrolled + '%';
        });

        // Modal
        function mostrarModal() {
            document.getElementById('modalCompra').style.display = 'block';
        }

        function cerrarModal() {
            document.getElementById('modalCompra').style.display = 'none';
        }

        window.onclick = function(event) {
            const modal = document.getElementById('modalCompra');
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        }

        // Animación de scroll para las secciones
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });