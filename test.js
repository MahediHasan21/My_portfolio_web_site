
 let menuIcon = document.querySelector('#menu-icon');
    let navMenu = document.querySelector('.navbar');


    menuIcon.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    window.addEventListener('scroll', function() {
        navMenu.classList.remove('active');
    });

    