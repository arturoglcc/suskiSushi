// Validación del formulario de newsletter
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        const newsletterError = document.getElementById('newsletter-error');
        const newsletterSuccess = document.getElementById('newsletter-success');
        const emailInput = document.getElementById('newsletterEmail');
        
        // Ocultar mensajes al inicio
        if (newsletterError) newsletterError.classList.add('hidden');
        if (newsletterSuccess) newsletterSuccess.classList.add('hidden');
        
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            
            // Resetear mensajes
            if (newsletterError) newsletterError.classList.add('hidden');
            if (newsletterSuccess) newsletterSuccess.classList.add('hidden');
            
            // Validar email
            if (email === '' || !isValidEmail(email)) {
                if (newsletterError) {
                    newsletterError.textContent = 'Por favor ingresa un email válido';
                    newsletterError.classList.remove('hidden');
                }
                return;
            }
            
            // Simular envío (aquí normalmente conectarías con un servicio como Mailchimp)
            console.log('Email suscrito:', email);
            
            // Mostrar mensaje de éxito
            if (newsletterSuccess) {
                newsletterSuccess.classList.remove('hidden');
            }
            
            // Limpiar formulario
            newsletterForm.reset();
            
            // Ocultar mensaje después de 5 segundos
            setTimeout(() => {
                if (newsletterSuccess) {
                    newsletterSuccess.classList.add('hidden');
                }
            }, 5000);
        });
        
        // Validación en tiempo real
        emailInput.addEventListener('input', function() {
            if (newsletterError) {
                newsletterError.classList.add('hidden');
            }
        });
        
        // Función para validar email
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }
    }
});