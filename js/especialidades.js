// Datos de las especialidades del index
const especialidades = [
    {
        id: 1,
        nombre: "Nigiri Premium",
        descripcion: "Piezas de arroz cubiertas con los cortes más finos de salmón, atún y anguila. Cada pieza es preparada al momento por nuestros chefs expertos, garantizando la frescura y calidad que nos caracteriza.",
        imagen: "assets/images/nigiri-special.jpg",
        precio: "$18.900"
    },
    {
        id: 2,
        nombre: "Rolls Creativos",
        descripcion: "Combinaciones únicas con ingredientes frescos y sabores innovadores. Nuestros rolls son una experiencia gastronómica que fusiona la tradición japonesa con toques contemporáneos.",
        imagen: "assets/images/rolls-special.jpg",
        precio: "$22.500"
    },
    {
        id: 3,
        nombre: "Sashimi Selection",
        descripcion: "Cortes perfectos de pescado fresco, servidos con salsa de soja y wasabi. Una selección premium de los mejores cortes de salmón, atún y lubina, fileteados al instante.",
        imagen: "assets/images/sashimi-special.jpg",
        precio: "$25.900"
    }
];

// Función para abrir el modal de especialidades
function abrirModalEspecialidad(especialidadId) {
    const especialidad = especialidades.find(e => e.id === especialidadId);
    if (!especialidad) return;
    
    // Cargar datos en el modal
    document.getElementById('modalImage').src = especialidad.imagen;
    document.getElementById('modalImage').alt = especialidad.nombre;
    document.getElementById('modalTitle').textContent = especialidad.nombre;
    document.getElementById('modalDescription').textContent = especialidad.descripcion;
    document.getElementById('modalPrice').textContent = especialidad.precio;
    
    // Mostrar modal
    document.getElementById('modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Función para cerrar el modal (la misma que en menu.js)
function cerrarModal() {
    document.getElementById('modal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Event listeners para las especialidades
document.addEventListener('DOMContentLoaded', function() {
    // Asegurar que el modal esté cerrado al inicio
    cerrarModal();
    
    // Event listeners para las especialidades
    document.addEventListener('click', function(e) {
        const especialidadItem = e.target.closest('.especialidad-item');
        if (especialidadItem) {
            const especialidadId = parseInt(especialidadItem.dataset.id);
            abrirModalEspecialidad(especialidadId);
        }
    });
    
    // Cerrar modal
    const closeModalBtn = document.getElementById('closeModal');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', cerrarModal);
    }
    
    // Cerrar modal al hacer clic fuera del contenido
    const modal = document.getElementById('modal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                cerrarModal();
            }
        });
    }
    
    // Cerrar modal con ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            cerrarModal();
        }
    });
});