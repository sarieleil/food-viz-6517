// Main Application Logic

console.log('Food Visualization App Loaded');

// Display current date/time
function updateDateTime() {
    const now = new Date();
    console.log('App loaded at:', now.toLocaleString());
}

updateDateTime();

// Helper function to show messages
function showMessage(message, type = 'info') {
    console.log(`[${type.toUpperCase()}] ${message}`);
}

// Validate number inputs
function validateNumberInput(input, min, max) {
    const value = parseFloat(input.value);
    if (isNaN(value) || value < min || value > max) {
        input.style.borderColor = 'red';
        return false;
    }
    input.style.borderColor = '#dee2e6';
    return true;
}

// Add input validation on blur
document.addEventListener('DOMContentLoaded', () => {
    // Validate amount range inputs
    const rangeInputs = document.querySelectorAll('input[type="number"]');
    rangeInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const min = parseInt(this.getAttribute('min')) || 0;
            const max = parseInt(this.getAttribute('max')) || 1000;
            validateNumberInput(this, min, max);
        });
    });
    
    showMessage('Application initialized successfully');
});
