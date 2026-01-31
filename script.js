// script.js

// Function to handle button click events
function selectOption(option) {
    // Check which option was clicked
    if (option === 'yes') {
        // Flash rainbow colors with the name text
        flashRainbowColors(function() {
            document.getElementById('question').style.display = 'none'; // Hide the question
            displayCatHeart(); // Display the cat-heart.gif
        });
    } else if (option === 'no') {
        // Change text on the "No" button to "You sure?"
        document.getElementById('no-button').innerText = 'You sure?'; 
        // Increase font size of "Yes" button
        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 2; // Increase font size by *2
        yesButton.style.fontSize = newSize + 'px';
    } else {
        // If neither "Yes" nor "No" was clicked, show an alert message
        alert('Invalid option!');
    }
}

// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;

    // Create the background text element
    var nameText = document.createElement('div');
    nameText.id = 'backgroundText';
    nameText.innerText = 'LIKHONA LOVES YOU !';
    nameText.style.position = 'fixed';
    nameText.style.top = '50%';
    nameText.style.left = '50%';
    nameText.style.transform = 'translate(-50%, -50%)';
    nameText.style.fontSize = '5rem';
    nameText.style.fontWeight = 'bold';
    nameText.style.pointerEvents = 'none';
    nameText.style.zIndex = '0';
    nameText.style.textAlign = 'center';
    document.body.appendChild(nameText);

    // Flash both background and text
    var interval = setInterval(function() {
        document.body.style.backgroundColor = colors[i];
        nameText.style.color = colors[i]; // Make the text flash too
        i = (i + 1) % colors.length;
    }, 200); // Change color every 200 milliseconds

    setTimeout(function() {
        clearInterval(interval);
        document.body.style.backgroundColor = ''; // Reset background color
        nameText.remove(); // Remove the flashing text
        if (callback) {
            callback();
        }
    }, 2000); // Flash for 2 seconds
}

// Function to display the cat.gif initially
function displayCat() {
    var imageContainer = document.getElementById('image-container');
    var catImage = new Image();
    catImage.src = 'cat.gif'; // Assuming the cat image is named "Sorry Valentines Day GIF by Pudgy Penguins (1)"
    catImage.alt = 'Cat';
    catImage.onload = function() {
        imageContainer.appendChild(catImage);
    };
}

// Function to display the cat-heart.gif
function displayCatHeart() {
    document.getElementById('image-container').innerHTML = ''; // Clear existing content
    var imageContainer = document.getElementById('image-container');
    var catHeartImage = new Image();
    catHeartImage.src = 'cat-heart.gif'; // Assuming the cat-heart image is named "cat-heart.gif"
    catHeartImage.alt = 'Cat Heart';
    catHeartImage.onload = function() {
        imageContainer.appendChild(catHeartImage);
        document.getElementById('options').style.display = 'none'; // Hide the buttons
    };
}

// Display the Sorry Valentines Day GIF by Pudgy Penguins (1)initially
displayCat();