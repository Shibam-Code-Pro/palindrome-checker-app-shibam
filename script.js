// Get DOM elements
const textInput = document.getElementById('text-input');
const checkBtn = document.getElementById('check-btn');
const result = document.getElementById('result');

// Function to clean text for palindrome checking
function cleanText(str) {
    // Remove all non-alphanumeric characters and convert to lowercase
    return str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
}

// Function to check if a string is a palindrome
function isPalindrome(str) {
    const cleaned = cleanText(str);
    const reversed = cleaned.split('').reverse().join('');
    return cleaned === reversed;
}

// Function to display result with animation
function displayResult(inputText, isValidPalindrome) {
    // Remove existing classes
    result.classList.remove('palindrome', 'not-palindrome', 'show');
    
    // Set result text
    if (isValidPalindrome) {
        result.textContent = `${inputText} is a palindrome`;
        result.classList.add('palindrome');
    } else {
        result.textContent = `${inputText} is not a palindrome`;
        result.classList.add('not-palindrome');
    }
    
    // Add animation class
    setTimeout(() => {
        result.classList.add('show');
    }, 10);
}

// Function to check palindrome
function checkPalindrome() {
    const inputValue = textInput.value;
    
    // Check if input is empty
    if (!inputValue.trim()) {
        alert('Please input a value');
        return;
    }
    
    // Check if it's a palindrome and display result
    const isValidPalindrome = isPalindrome(inputValue);
    displayResult(inputValue, isValidPalindrome);
}

// Event listeners
checkBtn.addEventListener('click', checkPalindrome);

// Allow Enter key to trigger check
textInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkPalindrome();
    }
});

// Clear result when input changes
textInput.addEventListener('input', function() {
    result.classList.remove('palindrome', 'not-palindrome', 'show');
    result.textContent = '';
});