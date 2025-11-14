// Validación del formulario de contacto
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('success-message');
    
    // Ocultar mensaje de éxito al inicio
    successMessage.classList.add('hidden');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Resetear errores
        resetErrors();
        
        // Validar campos
        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();
        
        let isValid = true;
        
        // Validar nombre
        if (nombre === '') {
            showError('error-nombre', 'Por favor ingresa tu nombre');
            isValid = false;
        }
        
        // Validar email
        if (email === '') {
            showError('error-email', 'Por favor ingresa tu correo electrónico');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('error-email', 'Por favor ingresa un email válido');
            isValid = false;
        }
        
        // Validar teléfono
        if (telefono === '') {
            showError('error-telefono', 'Por favor ingresa tu número de teléfono');
            isValid = false;
        } else if (!isValidPhone(telefono)) {
            showError('error-telefono', 'Por favor ingresa un número de teléfono válido');
            isValid = false;
        }
        
        // Validar mensaje
        if (mensaje === '') {
            showError('error-mensaje', 'Por favor ingresa tu mensaje');
            isValid = false;
        } else if (mensaje.length < 10) {
            showError('error-mensaje', 'El mensaje debe tener al menos 10 caracteres');
            isValid = false;
        }
        
        // Si todo es válido, enviar formulario
        if (isValid) {
            // Aquí normalmente enviarías los datos a un servidor
            // Por ahora solo mostramos el mensaje de éxito
            contactForm.reset();
            successMessage.classList.remove('hidden');
            
            // Ocultar mensaje después de 5 segundos
            setTimeout(() => {
                successMessage.classList.add('hidden');
            }, 5000);
            
            console.log('Formulario enviado:', {
                nombre,
                email,
                telefono,
                mensaje
            });
        }
    });
    
    // Función para validar email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Función para validar teléfono (formato básico)
    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        return phoneRegex.test(phone);
    }
    
    // Función para mostrar errores
    function showError(errorId, message) {
        const errorElement = document.getElementById(errorId);
        errorElement.textContent = message;
        errorElement.classList.remove('hidden');
        
        // Resaltar campo con error
        const fieldId = errorId.replace('error-', '');
        const field = document.getElementById(fieldId);
        field.classList.add('border-red-500');
    }
    
    // Función para resetear errores
    function resetErrors() {
        const errorElements = document.querySelectorAll('[id^="error-"]');
        errorElements.forEach(element => {
            element.classList.add('hidden');
        });
        
        // Quitar bordes rojos
        const fields = document.querySelectorAll('input, textarea');
        fields.forEach(field => {
            field.classList.remove('border-red-500');
        });
    }
    
    // Validación en tiempo real
    const fields = document.querySelectorAll('#contactForm input, #contactForm textarea');
    fields.forEach(field => {
        field.addEventListener('input', function() {
            const errorId = 'error-' + this.id;
            const errorElement = document.getElementById(errorId);
            
            if (this.value.trim() !== '') {
                errorElement.classList.add('hidden');
                this.classList.remove('border-red-500');
            }
        });
    });
});