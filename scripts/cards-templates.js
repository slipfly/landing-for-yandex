const getTransformationCards = (cardsInfo) => {
    return cardsInfo.map((cardText, index) =>
        `<div class="card card--${index + 1}">
        <div class="card__number">${index + 1}</div>
        <p class="card__text">${cardText}</p>
    </div>`
    ).join('');
}

const getTransformationCardGroup = (cardsInfo, scheme) => {
    return scheme.map(group =>
        `<div class="cards__group">
            ${group.map(num =>
            `<div class="card card--${num}">
                    <div class="card__number">${num}</div>
                    <p class="card__text">${cardsInfo[num - 1]}</p>
                </div>`
        ).join('')}
        </div>`
    ).join('');
}

const getContestents = (name, title, image, container) => {
    const newContestent = document.createElement('div');
    newContestent.classList = 'contestent';

    const newContestentImage = document.createElement('img');
    newContestentImage.src = `./images/contestents/${image}`;
    newContestentImage.alt = `${name} фото`;

    const newContestentName = document.createElement('p');
    newContestentName.innerText = name;

    const newContestentTitle = document.createElement('span');
    newContestentTitle.innerText = title;

    const newButton = document.createElement('button');
    newButton.type = 'button';
    newButton.innerText = 'Подробнее';

    newContestent.appendChild(newContestentImage);
    newContestent.appendChild(newContestentName);
    newContestent.appendChild(newContestentTitle);
    newContestent.appendChild(newButton);

    container.appendChild(newContestent);
}