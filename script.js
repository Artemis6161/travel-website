// Wait for the entire HTML document to be loaded
document.addEventListener('DOMContentLoaded', () => {

    // Find the contact form on the page by its ID
    const contactForm = document.getElementById('contact-form');

    // IMPORTANT: Only run this code if the contact form exists on the current page
    // This prevents errors on the homepage
    if (contactForm) {
        
        // Add an event listener for the "submit" event
        contactForm.addEventListener('submit', (event) => {
            
            // 1. Prevent the form from actually submitting (which would refresh the page)
            event.preventDefault(); 
            
            // 2. Get the value from the 'name' input field
            const name = document.getElementById('name').value;
            
            // 3. Show a simple pop-up alert
            alert(`Thank you, ${name}! Your message has been sent.`);
            
            // 4. Reset the form fields
            contactForm.reset();
        });
    }

});