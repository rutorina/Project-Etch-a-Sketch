const container = document.querySelector('.container');

const sizeButton = document.querySelector('#size-change');

function createBlock(parent, size) {
    const block = document.createElement('div');
    block.classList.add('block');
    block.style.width = `${size}px`;
    block.style.height = `${size}px`;
    parent.appendChild(block);
}

function createRow(size) {
    const row = document.createElement('div');
    row.classList.add('row');
    container.appendChild(row);
    for (let i = 0; i < size; i++) {
        createBlock(row, 960 / size);
    }
}

function createGrid(size) {
    for (let i = 0; i < size; i++) {
        createRow(size);
    }
}

createGrid(16);

function activateBlock(e) {
    // if (e.buttons !== 1) return;
    if (e.target.classList.contains('block')) {
        // e.target.classList.add('activated');

        switch (e.buttons) {
            case 1:
                e.target.classList.add('activated');
                break;
            case 2:
                e.target.classList.remove('activated');
                break;
            default:
                break;
        }
    }
    e.parentDefault();
}

container.addEventListener('mouseover', activateBlock);
container.addEventListener('mousedown', activateBlock);


function resizeGrid() {
    const newSize = parseInt(prompt('Enter new grid size (1-100):'), 10);
    if (isNaN(newSize) || newSize < 1 || newSize > 100) {
        alert('Please enter a valid number between 1 and 100.');
        resizeGrid();
        return;
    }
    container.innerHTML = '';
    createGrid(newSize);
}

sizeButton.addEventListener('click', resizeGrid);

document.addEventListener('contextmenu', function(event) {
    event.preventDefault();
});