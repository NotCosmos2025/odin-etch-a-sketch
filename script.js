// css size is 901 to combat any rounding
const boardSize = 900;

let mouseCurrentlyDown = false;
let currentRGB = "black";
let currentBrush = "brush";

//DOM
const body = document.querySelector("body");
const container = document.querySelector(".container")
const boardSizeRange = document.querySelector("#board-size-range");
const boardSizeLabel = document.querySelector(".board-size-label");
const colorPicker = document.querySelector(".color-picker");
const eraserCheckBox = document.querySelector("#eraser-checkbox");
const toggleGridLinesCheckBox = document.querySelector(".toggle-grid-lines-checkbox");
const clearAllButton = document.querySelector(".clear-all-btn");

//initialize
let boardContainer = document.querySelector(".board-container");

function initialize()
{
    colorPicker.value = "RGB(0,0,0)";
    container.setAttribute("draggable", "false");
    createNewBoard(16);
    addBodyMouseUpEvent();
    handleBoardSize();
    addBrushEvents();
    handleGridLines();
}

initialize();


//helper functions
function createNewBoard(size)
{
    boardContainer.remove();
    boardContainer = document.createElement("div");
    boardContainer.setAttribute("class", "board-container");
    boardContainer.setAttribute("draggable", "false");
    container.appendChild(boardContainer);

    const squareSize = (boardSize / size);

    for (let i = 0; i < size; i++)
    {
        for (let j = 0; j < size; j++)
        {
            const square = document.createElement("div");
            square.setAttribute("class", "square");
            square.style.minWidth = `${squareSize}px`;
            square.style.minHeight = `${squareSize}px`;

            if (toggleGridLinesCheckBox.checked === true)
            {
                square.style.border = "1px solid gray";
            }
            else square.style.border = "none";

            addMouseEvents(square);
            boardContainer.appendChild(square);
        }
    }

}

function addMouseEvents(square)
{
    square.addEventListener("mousedown", () =>
    {
        mouseCurrentlyDown = true;
    })

    square.addEventListener("mouseover", () => 
    {
        handleBrushing(square);
        
    })
}

function addBrushEvents()
{
    colorPicker.addEventListener("input", () =>
    {
        currentRGB = colorPicker.value;
    })

    clearAllButton.addEventListener("click", () =>
    {
        createNewBoard(boardSizeRange.value);
    })

    
}

function handleBrushing(square)
{
    if (mouseCurrentlyDown)
    {
        if (eraserCheckBox.checked === true)
        {
            square.style.backgroundColor = "white";
        }

        else square.style.backgroundColor = currentRGB;
    }
}

function handleBoardSize()
{
    //on slider change
    boardSizeRange.addEventListener("input", () =>
    {
        createNewBoard(boardSizeRange.value);
        boardSizeLabel.textContent = `${boardSizeRange.value} x ${boardSizeRange.value}`;

    })
}


function addBodyMouseUpEvent()
{
    body.addEventListener("mouseup", () => 
    {
        mouseCurrentlyDown = false;
    });
}

function handleGridLines()
{

    toggleGridLinesCheckBox.addEventListener("input", () =>
    {
        if (toggleGridLinesCheckBox.checked === true)
        {
            Array.from(boardContainer.children).forEach(square =>
            {
                square.style.border = "1px solid gray"; 
            });
        } 

        else 
        {
            Array.from(boardContainer.children).forEach(square =>
            {
                square.style.border = "none";
            }
            )
        }

    })

}