window.onload = function () {

    let mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    let navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.onclick = function () {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = '#ffffff';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            }
        };
    }
    let mainProductImage = document.getElementById('main-product-image');
    let thumbnails = document.querySelectorAll('.thumbnails .thumb');
    let sliderDots = document.querySelectorAll('.slider-dots .dot');
    let sliderPrev = document.querySelector('.slider-prev');
    let sliderNext = document.querySelector('.slider-next');

    let currentImageIndex = 0;

    function updateMainImage(index) {
        if (index < 0 || index >= thumbnails.length) {
            return;
        }

        currentImageIndex = index;

        let imgElement = thumbnails[index].querySelector('img');
        if (imgElement && mainProductImage) {
            let highResUrl = imgElement.src.replace('w=150', 'w=600');
            mainProductImage.src = highResUrl;
        }

        for (let i = 0; i < thumbnails.length; i++) {
            thumbnails[i].classList.remove('active');
        }
        thumbnails[index].classList.add('active');

        for (let i = 0; i < sliderDots.length; i++) {
            sliderDots[i].classList.remove('active');
        }
        if (sliderDots.length > 0) {
            let dotIndex = index % sliderDots.length;
            sliderDots[dotIndex].classList.add('active');
        }
    }

    for (let i = 0; i < thumbnails.length; i++) {
        thumbnails[i].onclick = function () {
            updateMainImage(i);
        };
    }


    if (sliderPrev && sliderNext) {
        sliderPrev.onclick = function () {
            let targetIndex = currentImageIndex - 1;
            if (targetIndex < 0) {
                targetIndex = thumbnails.length - 1;
            }
            updateMainImage(targetIndex);
        };

        sliderNext.onclick = function () {
            let targetIndex = currentImageIndex + 1;
            if (targetIndex >= thumbnails.length) {
                targetIndex = 0;
            }
            updateMainImage(targetIndex);
        };
    }


    for (let i = 0; i < sliderDots.length; i++) {
        sliderDots[i].onclick = function () {
            updateMainImage(i);
        };
    }

    let subscriptionRadios = document.querySelectorAll('input[name="subscription"]');
    let pricingCards = document.querySelectorAll('.pricing-card');

    for (let i = 0; i < subscriptionRadios.length; i++) {
        subscriptionRadios[i].onchange = function (e) {
            for (let j = 0; j < pricingCards.length; j++) {
                pricingCards[j].classList.remove('popular');
            }

            let parentCard = e.target.parentElement.parentElement.parentElement;
            if (parentCard && parentCard.classList.contains('pricing-card')) {
                parentCard.classList.add('popular');
            }
        };
    }


    let includedCards = document.querySelectorAll('.included-card');
    for (let i = 0; i < includedCards.length; i++) {
        includedCards[i].onclick = function () {
            for (let j = 0; j < includedCards.length; j++) {
                includedCards[j].classList.remove('active');
            }
            this.classList.add('active');
        };
    }

    let accHeaders = document.querySelectorAll('.acc-header');
    for (let i = 0; i < accHeaders.length; i++) {
        accHeaders[i].onclick = function () {
            let parentItem = this.parentElement;

            if (parentItem.classList.contains('active')) {
                parentItem.classList.remove('active');
            } else {
                parentItem.classList.add('active');
            }
        };
    }

};
