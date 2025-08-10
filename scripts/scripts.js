let contestentsContainer;
let transformationCardsContainer;
let isSmallScreen;
let cardsPagIndicator;
let cardsNextBtn;
let cardsPrevBtn;
let visibleCount;
let contestentsOffset;
let windowWidth;

window.onload = function() {
    transformationCardsContainer = document.getElementById('cards-container');
    contestentsContainer = document.getElementById('contestents-container');
    const contestentsNextBtn = document.getElementById('cont-next');
    const contestentsPrevBtn = document.getElementById('cont-prev');
    cardsNextBtn = document.getElementById('cards-next');
    cardsPrevBtn = document.getElementById('cards-prev');
    cardsPagIndicator = document.getElementById('cards-pag');

    function getVars () {
        windowWidth = window.innerWidth;
        isSmallScreen = windowWidth < 1366;
        visibleCount = isSmallScreen ? 1 : 3;
        contestentsOffset = isSmallScreen ? 355 : 414;
    }

    function handleScreenResize () {
        getVars()
        renderTransformationCards();
        renderContestents();
    }

    window.addEventListener('resize', handleScreenResize);

    getVars();

    renderContPagCounter()    

    if (transformationCardsContainer) {
        renderTransformationCards();
    }

    if (contestentsContainer) {
        renderContestents();
    }

    contestentsNextBtn.addEventListener('click', () => {
        rotateCarousel('next');
        resetTimer();
    });

    contestentsPrevBtn.addEventListener('click', () => {
        rotateCarousel('prev');
        resetTimer();
    });

    cardsNextBtn.addEventListener('click', () => {
        switchCard('next');
    });

    cardsPrevBtn.addEventListener('click', () => {
        switchCard('prev');
    });
}

