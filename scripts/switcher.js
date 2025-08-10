let cardIndex = 0;

const getCardsPagIndicator = (cards) => {

    let dots = '';
    for (let i = 0; i < cards.length; i++) {
        dots += `<div class="paginator__dot ${i == cardIndex ? 'paginator__dot--active' : ''}"></div>`
    }
    return dots;
};

function renderPag() {
    cardsPagIndicator.innerHTML = '';
    const pagDots = getCardsPagIndicator(TransformationsCardsGroup);
    cardsPagIndicator.insertAdjacentHTML('afterbegin', pagDots);

    if (cardIndex === 0) {
        cardsPrevBtn.classList.add('paginator__btn--inactive');
    } else if (cardIndex > 0 && cardIndex < TransformationsCardsGroup.length - 1) {
        cardsPrevBtn.classList.remove('paginator__btn--inactive');
        cardsNextBtn.classList.remove('paginator__btn--inactive');
    } else if  (cardIndex === TransformationsCardsGroup.length - 1) {
        cardsNextBtn.classList.add('paginator__btn--inactive');
    }
}

function renderTransformationCards() {
    transformationCardsContainer.innerHTML = '';

    if (!isSmallScreen) {
        const cards = getTransformationCards(TransformationsCardsInfo);
        transformationCardsContainer.insertAdjacentHTML('afterbegin', cards);
    } else {
        const groups = getTransformationCardGroup(TransformationsCardsInfo, TransformationsCardsGroup);
        transformationCardsContainer.insertAdjacentHTML('afterbegin', groups);
        renderPag();
    }
}

function updateCardsContainerTransform() {
    const offset = cardIndex * 355;
    transformationCardsContainer.style.transform = `translateX(-${offset}px)`;
}

function switchCard(dir) {
    if (dir === 'next' && cardIndex !== TransformationsCardsGroup.length - 1) {
        cardIndex++;
    }

    if (dir === 'prev' && cardIndex !== 0) {
        cardIndex--;
    }

    updateCardsContainerTransform();
    renderPag();
}