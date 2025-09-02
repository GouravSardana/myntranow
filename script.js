// Simple page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Simple fade-in animation for the message box
    const messageBox = document.querySelector('.message-box');
    if (messageBox) {
        messageBox.style.opacity = '0';
        messageBox.style.transform = 'translateY(20px)';
        messageBox.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            messageBox.style.opacity = '1';
            messageBox.style.transform = 'translateY(0)';
        }, 200);
    }
});
