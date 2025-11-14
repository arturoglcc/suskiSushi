class ImageCarousel {
    constructor() {
        this.slides = document.querySelectorAll('.carousel-slide');
        this.indicators = document.querySelectorAll('.carousel-indicator');
        this.prevButton = document.querySelector('.carousel-prev');
        this.nextButton = document.querySelector('.carousel-next');
        this.currentSlide = 0;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000; // 5 segundos
        this.isAutoPlaying = false;
        
        this.init();
    }
    
    init() {
        // Verificar que todos los elementos existan
        if (this.slides.length === 0) {
            console.error('No se encontraron slides en el carrusel');
            return;
        }
        
        console.log('Inicializando carrusel con', this.slides.length, 'slides');
        
        // Iniciar primer slide
        this.showSlide(0);
        
        // Configurar event listeners
        this.setupEventListeners();
        
        // Iniciar auto-play después de un pequeño delay
        setTimeout(() => {
            this.startAutoPlay();
        }, 1000);
    }
    
    setupEventListeners() {
        // Botones anterior/siguiente
        if (this.prevButton) {
            this.prevButton.addEventListener('click', () => {
                this.prevSlide();
                this.resetAutoPlay();
            });
        }
        
        if (this.nextButton) {
            this.nextButton.addEventListener('click', () => {
                this.nextSlide();
                this.resetAutoPlay();
            });
        }
        
        // Indicadores
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                this.showSlide(index);
                this.resetAutoPlay();
            });
        });
        
        
    }
    
    showSlide(index) {
        console.log('Mostrando slide:', index);
        
        // Validar índice
        if (index < 0 || index >= this.slides.length) {
            console.error('Índice de slide inválido:', index);
            return;
        }
        
        // Ocultar todos los slides
        this.slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Remover active de todos los indicadores
        this.indicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        
        // Mostrar slide actual
        this.slides[index].classList.add('active');
        
        // Activar indicador correspondiente
        if (this.indicators[index]) {
            this.indicators[index].classList.add('active');
        }
        
        this.currentSlide = index;
    }
    
    nextSlide() {
        let nextIndex = this.currentSlide + 1;
        if (nextIndex >= this.slides.length) {
            nextIndex = 0;
        }
        this.showSlide(nextIndex);
    }
    
    prevSlide() {
        let prevIndex = this.currentSlide - 1;
        if (prevIndex < 0) {
            prevIndex = this.slides.length - 1;
        }
        this.showSlide(prevIndex);
    }
    
    startAutoPlay() {
        // Si ya está en auto-play, no hacer nada
        if (this.isAutoPlaying) return;
        
        console.log('Iniciando auto-play');
        this.isAutoPlaying = true;
        
        this.autoPlayInterval = setInterval(() => {
            console.log('Auto-play: cambiando al siguiente slide');
            this.nextSlide();
        }, this.autoPlayDelay = 7000);
    }
    
    stopAutoPlay() {
        console.log('Deteniendo auto-play');
        this.isAutoPlaying = false;
        
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
    
    resetAutoPlay() {
        console.log('Reiniciando auto-play');
        this.stopAutoPlay();
        this.startAutoPlay();
    }
}

// Inicializar carrusel cuando el DOM esté completamente listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM cargado, inicializando carrusel...');
    new ImageCarousel();
});

// También inicializar cuando la ventana se carga completamente
window.addEventListener('load', function() {
    console.log('Ventana cargada completamente');
});