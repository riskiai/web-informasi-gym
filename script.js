document.addEventListener('alpine:init', () => {
    Alpine.data('bmiCalculator', () => ({
        height: '',
        weight: '',
        bmi: 0,
        status: '',
        
        calculateBMI() {
            if (this.height && this.weight) {
                const heightInMeters = this.height / 100;
                this.bmi = (this.weight / (heightInMeters * heightInMeters)).toFixed(1);
                
                if (this.bmi < 18.5) {
                    this.status = 'Underweight';
                } else if (this.bmi >= 18.5 && this.bmi < 24.9) {
                    this.status = 'Normal / Healthy';
                } else if (this.bmi >= 25 && this.bmi < 29.9) {
                    this.status = 'Overweight';
                } else {
                    this.status = 'Obese';
                }
            }
        }
    }))
});

// Scroll Spy Logic
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section, footer');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        
        // Cek jika sudah scroll mentok paling bawah (untuk Contact/Footer)
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
            current = 'contact';
        } else {
            // Normal section detection
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                // Trigger point minus offset navbar
                if (scrollY >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
});
