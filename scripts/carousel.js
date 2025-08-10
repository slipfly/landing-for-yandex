let contStartIndex = 0;
let timer = setInterval(rotateCarousel, 4000);


function resetTimer() {
    clearInterval(timer);
    timer = setInterval(rotateCarousel, 4000);
}

function updateContContainerTransform() {
    const offset = contStartIndex * contestentsOffset;
    contestentsContainer.style.transform = `translateX(-${offset}px)`;
}

function renderContestents() {
    contestentsContainer.innerHTML = '';

    ContestentsInfo.forEach(({ name, title, img }) => getContestents(name, title, img, contestentsContainer));
}

function rotateCarousel(dir = 'next') {
    const maxStart = ContestentsInfo.length - visibleCount;

    if (dir === 'next') {
        contStartIndex = (contStartIndex + 1 > maxStart) ? 0 : contStartIndex + 1;
    } else {
        contStartIndex = (contStartIndex - 1 < 0) ? maxStart : contStartIndex - 1;
    }

    updateContContainerTransform();
    renderContPagCounter();
}

function renderContPagCounter() {
    let contNum = (contStartIndex + visibleCount) % ContestentsInfo.length;
    if (contNum === 0) contNum = ContestentsInfo.length;

    document.querySelector('.cont-number').textContent = contNum;
    document.querySelector('.of-total').textContent = `/ ${ContestentsInfo.length}`;
}