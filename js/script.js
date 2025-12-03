// banner
document.addEventListener('DOMContentLoaded', function() {
    // get image and dot
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    
    function showSlide(index) {
        // hide slides
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        // hide dot
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // display dot and slides that is active
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        
        currentSlide = index;
    }
    
    // next slide
    function nextSlide() {
        let nextIndex = (currentSlide + 1) % slideCount;
        showSlide(nextIndex);
    }
    
    // prev slide
    function prevSlide() {
        let prevIndex = (currentSlide - 1 + slideCount) % slideCount; // in case of -1
        showSlide(prevIndex);
    }
    
    // auto display per 1.5s
    let slideInterval = setInterval(nextSlide, 1500);

    showSlide(0);
});