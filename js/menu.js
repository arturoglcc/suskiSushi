// Forzar cierre del modal al cargar (temporal)
window.addEventListener('load', function() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.classList.add('hidden');
    }
});

// Datos de las entradas
const entradas = [
    {
        id: 1,
        nombre: "TOSTADA DE ATÚN",
        descripcion: "Atún fresco mezclado con jitomate, cebolla y chile verde, servido sobre tostadas de maíz con lechuga, aguacate y cilantro fresco",
        imagen: "assets/images/entradas/tostada-atun.jpg",
        precio: "$159.00"
    },
    {
        id: 2,
        nombre: "CAMARONES TARO",
        descripcion: "Camarones salteados al ajillo montados sobre esferas de puré de papa taro, acompañados con tiras de pimiento asado y aceituna negra, bañados con salsa de mantequilla y especias finas.",
        imagen: "assets/images/entradas/camarones-taro.jpg",
        precio: "$139.00"
    },
    {
        id: 3,
        nombre: "TOSTADA DE SALMON",
        descripcion: "Salmón fresco 30g, salsa tampico, aguacate, cebollín, kakiage de zanahoria y salsa chipotle; Servido: Sobre una crujiente fritura de harumaki..",
        imagen: "assets/images/entradas/tostada-salmon.jpg",
        precio: "$178.00"
    },
    {
        id: 4,
        nombre: "GYOZA MANCHEGO",
        descripcion: "Gyoza frita crujiente, rellena de una mezcla de queso manchego, epazote, cebolla y chile.",
        imagen: "assets/images/entradas/Gyozas.jpg",
        precio: "$159.00"
    },
    {
        id: 5,
        nombre: "SASHIMI SALMÓN BULMA",
        descripcion: "Láminas de salmón fresco marinadas en nuestra salsa especial ponzu-akira acompañado de cebolla, serrano, cilantro y arroz frito.",
        imagen: "assets/images/entradas/sashimi.jpg",
        precio: "$219.00"
    },
    {
        id: 6,
        nombre: "Kushiages",
        descripcion: "Brochetas empanizadas y fritas con rellenos variados de pollo, queso o camarón, servidas con salsa tonkatsu y un toque de ajonjolí tostado.",
        imagen: "assets/images/entradas/kushiages.jpg",
        precio: "$119.00"
    },
    {
        id: 7,
        nombre: "CAMARONES ROKKA",
        descripcion: "Camarones al tempura, aderezados con salsa roca servidos sobre una hoja de lechuga y un toque de cebollín.",
        imagen: "assets/images/entradas/camarones-rokka.jpg",
        precio: "$175.00"
    },
    {
        id: 8,
        nombre: "ENSALADA KANI TAI",
        descripcion: "Tiras de cangrejo 68g, zanahoria, pepino, pimiento y cebolla con salsa Tampico; con queso crema y aguacate, cama de lechuga.",
        imagen: "assets/images/entradas/ensalada-kanitai.jpg",
        precio: "$179.00"
    },
    {
        id: 9,
        nombre: "EDAMAME",
        descripcion: "Frijol de soya; asado o al vapor",
        imagen: "assets/images/entradas/edamame.jpg",
        precio: "$101.00"
    }
];

// Datos de los rollos fríos
const rollosFrios = [
    {
        id: 1,
        nombre: "California Roll",
        descripcion: "Surimi, pepino, aguacate y queso crema por dentro, arroz gohan y ajonjolí negro por fuera",
        imagen: "assets/images/rollos/california-roll.jpg",
        precio: "$110.00"
    },
    {
        id: 2,
        nombre: "Spicy Roll",
        descripcion: "Aguacate, queso crema, pepino y surimi por dentro, arroz gohan, ajonjolí negro, cebollin y tu proteína favorita en salsa spicy: camarón, atún o salmón",
        imagen: "assets/images/rollos/spicy-roll.jpg",
        precio: "$129.00"
    },
    {
        id: 3,
        nombre: "Blitzer Roll",
        descripcion: "Camarón empanizado, tampico, queso crema por dentro arroz gohan, aguacate, cangrejo, masago y crunch",
        imagen: "assets/images/rollos/blitzer-roll.jpg",
        precio: "$149.00"
    },
    {
        id: 4,
        nombre: "Mango Roll",
        descripcion: "Camarón tempura, cangrejo, spicy, queso crema, aguacate, pepino por dentro, arroz y mango por fuera con un toque de salsa de anguila y serrano",
        imagen: "assets/images/rollos/mango-roll.jpg",
        precio: "$149.00"
    },
    {
        id: 5,
        nombre: "Crunch Roll",
        descripcion: "Salmón, serrano, anguila, aderezo roca por fuera, camarón, aguacate, queso crema, pepino y kanicama spicy por dentro",
        imagen: "assets/images/rollos/crunch-roll.jpg",
        precio: "$149.00"
    },
    {
        id: 6,
        nombre: "Tigre Roll",
        descripcion: "Massago, ajonjolí negro, serrano por fuera, camarón, cangrejo spicy, queso crema y aguacate por dentro",
        imagen: "assets/images/rollos/tigre-roll.jpg",
        precio: "$169.00"
    },
    {
        id: 7,
        nombre: "Samurai Roll",
        descripcion: "Arroz gohan, camarón empanizado, tampico, queso crema por dentro, aguacate, camarón por fuera, cebollin y crunch por fuera",
        imagen: "assets/images/rollos/samurai-roll.jpg",
        precio: "$159.00"
    }
];

// Datos de los rollos calientes
const rollosCalientes = [
    {
        id: 8,
        nombre: "Tokio Roll",
        descripcion: "Camarón empanizado, aguacate, queso crema por dentro y arroz frito por fuera",
        imagen: "assets/images/rollos/tokio-roll.jpg", // Asumo un nombre de archivo
        precio: "$129.00"
    },
    {
        id: 9,
        nombre: "Yoshi Roll",
        descripcion: "Pollo, aguacate, queso crema por dentro, arroz frito y empanizado por fuera",
        imagen: "assets/images/rollos/yoshi-roll.jpg", // Asumo un nombre de archivo
        precio: "$129.00"
    },
    {
        id: 10,
        nombre: "Cosimo Roll",
        descripcion: "Estilo tempura, relleno de camarón, queso crema y aguacate con topping de tampico, salsa anguila y furikake. Exquisito",
        imagen: "assets/images/rollos/cosimo-roll.jpg", // Asumo un nombre de archivo
        precio: "$129.00"
    },
    {
        id: 11,
        nombre: "Smash Roll",
        descripcion: "Camarón empanizado, aguacate, queso crema y chispas tempura por dentro, arroz frito y surimi por fuera",
        imagen: "assets/images/rollos/smash-roll.jpg", // Asumo un nombre de archivo
        precio: "$149.00"
    },
    {
        id: 12,
        nombre: "Cornelio Roll",
        descripcion: "Uramaki empanizado, aguacate, surimi, queso crema, pepino por dentro, camarón empanizado, chipotle y elote tempura por fuera",
        imagen: "assets/images/rollos/cornelio-roll.jpg", // Asumo un nombre de archivo
        precio: "$139.00"
    },
    {
        id: 13,
        nombre: "Pirata Roll",
        descripcion: "Filete de res, aguacate, queso crema, surimi, arroz frito empanizado por fuera",
        imagen: "assets/images/rollos/pirata-roll.jpg", // Asumo un nombre de archivo
        precio: "$149.00"
    },
    {
        id: 14,
        nombre: "Lava Roll",
        descripcion: "Kani kama, pepino, aguacate por dentro, salsa spicy, flameado, queso gratinado y topping de camarón tempura",
        imagen: "assets/images/rollos/lava-roll.jpg", // Asumo un nombre de archivo
        precio: "$169.00"
    },
    {
        id: 15,
        nombre: "Trufa Roll",
        descripcion: "Salmón, mayonesa trufada por fuera, camarón, salmón, aguacate, queso crema por fuera empanizado",
        imagen: "assets/images/rollos/trufa-roll.jpg", // Asumo un nombre de archivo
        precio: "$179.00"
    },
    {
        id: 16,
        nombre: "Otaku Roll",
        descripcion: "Kani kama spicy, cebollín por fuera, relleno de camarón, queso crema, aguacate y arroz frito por dentro",
        imagen: "assets/images/rollos/otaku-roll.jpg", // Asumo un nombre de archivo
        precio: "$159.00"
    }
];


// Función para crear las tarjetas de entradas
function crearTarjetasEntradas() {
    const container = document.getElementById('entradas-container');
    
    if (!container) {
        console.error('No se encontró el contenedor de entradas');
        return;
    }
    
    entradas.forEach(entrada => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'card-hover bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 cursor-pointer';
        tarjeta.innerHTML = `
            <div class="entrada-item" data-id="${entrada.id}">
                <img src="${entrada.imagen}" alt="${entrada.nombre}" class="w-full h-48 object-cover">
                <div class="p-6">
                    <h3 class="text-xl font-bold text-grafito mb-2">${entrada.nombre}</h3>
                    <p class="text-gray-600 text-sm mb-4 line-clamp-2">${entrada.descripcion}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-dorado font-bold text-lg">${entrada.precio}</span>
                        <button class="text-grafito hover:text-dorado transition duration-300">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(tarjeta);
    });
}

// Función para abrir el modal
function abrirModal(entradaId) {
    const entrada = entradas.find(e => e.id === entradaId);
    if (!entrada) return;
    
    const modal = document.getElementById('modal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalPrice = document.getElementById('modalPrice');
    
    if (!modal || !modalImage || !modalTitle || !modalDescription || !modalPrice) {
        console.error('No se encontraron todos los elementos del modal');
        return;
    }
    
    // Cargar datos en el modal
    modalImage.src = entrada.imagen;
    modalImage.alt = entrada.nombre;
    modalTitle.textContent = entrada.nombre;
    modalDescription.textContent = entrada.descripcion;
    modalPrice.textContent = entrada.precio;
    
    // Mostrar modal
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Función para cerrar el modal
function cerrarModal() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

// Event listeners cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('Inicializando menú...');
    
    // Asegurar que el modal esté cerrado al inicio
    cerrarModal();
    
    // Crear tarjetas de entradas
    crearTarjetasEntradas();

    crearTarjetasRollosFrios();

    crearTarjetasRollosCalientes();
    
    // Event listeners para las tarjetas
    document.addEventListener('click', function(e) {
        const entradaItem = e.target.closest('.entrada-item');
        if (entradaItem) {
            const entradaId = parseInt(entradaItem.dataset.id);
            console.log('Abriendo modal para entrada:', entradaId);
            abrirModal(entradaId);
        }

        const rolloItem = e.target.closest('.rollo-item');
        if (rolloItem) {
            const rolloId = parseInt(rolloItem.dataset.id);
            console.log('Abriendo modal para rollo:', rolloId);
            abrirModalRollo(rolloId);
        }

        const rolloCalienteItem = e.target.closest('.rollo-caliente-item'); // ← NUEVO
        if (rolloCalienteItem) {
            const rolloId = parseInt(rolloCalienteItem.dataset.id);
            abrirModalRolloCaliente(rolloId);
        }
    });

    // Función para crear las tarjetas de rollos fríos
function crearTarjetasRollosFrios() {
    const container = document.getElementById('rollos-frios-container');
    
    if (!container) {
        console.error('No se encontró el contenedor de rollos fríos');
        return;
    }
    
    rollosFrios.forEach(rollo => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'card-hover bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 cursor-pointer';
        tarjeta.innerHTML = `
            <div class="rollo-item" data-id="${rollo.id}" data-type="rollo">
                <img src="${rollo.imagen}" alt="${rollo.nombre}" class="w-full h-48 object-cover">
                <div class="p-6">
                    <h3 class="text-xl font-bold text-grafito mb-2">${rollo.nombre}</h3>
                    <p class="text-gray-600 text-sm mb-4 line-clamp-2">${rollo.descripcion}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-dorado font-bold text-lg">${rollo.precio}</span>
                        <button class="text-grafito hover:text-dorado transition duration-300">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(tarjeta);
    });
}

// Función para crear las tarjetas de rollos calientes
function crearTarjetasRollosCalientes() {
    const container = document.getElementById('rollos-calientes-container');
    
    if (!container) {
        console.error('No se encontró el contenedor de rollos calientes');
        return;
    }
    
    rollosCalientes.forEach(rollo => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'card-hover bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 cursor-pointer';
        tarjeta.innerHTML = `
            <div class="rollo-caliente-item" data-id="${rollo.id}" data-type="rollo-caliente">
                <img src="${rollo.imagen}" alt="${rollo.nombre}" class="w-full h-48 object-cover">
                <div class="p-6">
                    <h3 class="text-xl font-bold text-grafito mb-2">${rollo.nombre}</h3>
                    <p class="text-gray-600 text-sm mb-4 line-clamp-3">${rollo.descripcion}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-dorado font-bold text-lg">${rollo.precio}</span>
                        <button class="text-grafito hover:text-dorado transition duration-300">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(tarjeta);
    });
}

// Función para abrir el modal de rollos
function abrirModalRollo(rolloId) {
    const rollo = rollosFrios.find(r => r.id === rolloId);
    if (!rollo) return;
    
    // Cargar datos en el modal
    document.getElementById('modalImage').src = rollo.imagen;
    document.getElementById('modalImage').alt = rollo.nombre;
    document.getElementById('modalTitle').textContent = rollo.nombre;
    document.getElementById('modalDescription').innerHTML = `
        <p class="text-gray-600">${rollo.descripcion}</p>
    `;
    document.getElementById('modalPrice').textContent = rollo.precio;
    
    // Mostrar modal
    document.getElementById('modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Función para abrir el modal de rollos calientes
function abrirModalRolloCaliente(rolloId) {
    const rollo = rollosCalientes.find(r => r.id === rolloId);
    if (!rollo) return;
    
    // Cargar datos en el modal
    document.getElementById('modalImage').src = rollo.imagen;
    document.getElementById('modalImage').alt = rollo.nombre;
    document.getElementById('modalTitle').textContent = rollo.nombre;
    document.getElementById('modalDescription').innerHTML = `
        <p class="text-gray-600 mb-4">${rollo.descripcion}</p>
        <p class="text-sm text-gray-500"><strong>Preparación:</strong> Rollo caliente tempurizado/gratinado</p>
    `;
    document.getElementById('modalPrice').textContent = rollo.precio;
    
    // Mostrar modal
    document.getElementById('modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}
    
    // Cerrar modal - con verificación
    const closeModalBtn = document.getElementById('closeModal');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', cerrarModal);
    } else {
        console.error('No se encontró el botón de cerrar modal');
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