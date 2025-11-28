document.addEventListener('DOMContentLoaded', function () {
    const heroImage = document.getElementById('hero-image-sequence');
    const heroSection = document.querySelector('.hero');
    const aboutModel = document.getElementById('about-3d-cake');
    const aboutSection = document.querySelector('.about-section');

    function clampProgress(value) {
        if (value < 0) {
            return 0;
        }
        if (value > 1) {
            return 1;
        }
        return value;
    }

    function setupSmoothLinks() {
        const anchors = document.querySelectorAll('a[href^="#"]');
        anchors.forEach(function (anchor) {
            anchor.addEventListener('click', function (event) {
                event.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    function updateHeroImage() {
        if (!heroImage || !heroSection) {
            return;
        }

        const heroStart = heroSection.offsetTop;
        const heroEnd = heroStart + heroSection.offsetHeight * 0.6;
        let progress = (window.scrollY - heroStart) / (heroEnd - heroStart);
        progress = clampProgress(progress);

        let imageIndex = Math.floor(progress * 5) + 1;
        if (imageIndex > 6) {
            imageIndex = 6;
        }

        heroImage.src = `img/${imageIndex}.png`;
    }

    function updateAboutRotation() {
        if (!aboutModel || !aboutSection) {
            return;
        }

        const aboutStart = aboutSection.offsetTop;
        const aboutEnd = aboutStart + aboutSection.offsetHeight;
        let progress = (window.scrollY - aboutStart) / (aboutEnd - aboutStart);
        progress = clampProgress(progress);

        const rotation = progress * 360;
        aboutModel.setAttribute('camera-orbit', `${rotation}deg 60deg 100%`);
    }

    function handleScroll() {
        updateHeroImage();
        updateAboutRotation();
    }

    function handleResize() {
        updateHeroImage();
        updateAboutRotation();
    }

    setupSmoothLinks();
    if (heroImage) {
        heroImage.src = 'img/1.png';
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
});

