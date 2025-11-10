const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.navbar a');
let prevScrollPos = window.pageYOffset; 
let isNavigating = false;

navLinks.forEach(link => {
    link.addEventListener('click', function() {
        isNavigating = true;
        
        setTimeout(() => {
            isNavigating = false;
        }, 800);
    });
});

window.onscroll = function() {
    if (isNavigating) {
        return;
    }

    let currentScrollPos = window.pageYOffset;

    if (prevScrollPos > currentScrollPos) {
        navbar.classList.remove("navbar-hidden");
    } else {
        if (currentScrollPos > navbar.offsetHeight) {
             navbar.classList.add("navbar-hidden");
        }
    }

    prevScrollPos = currentScrollPos;
}

