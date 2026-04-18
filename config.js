/**
 * Configuration file for API keys and sensitive data
 * This file should NOT be committed to version control
 * Use .env.local for local development
 */

const CONFIG = {
    // EmailJS Configuration
    EMAILJS_PUBLIC_KEY: "kvgJtGjmdf7uMpfG-",      // Your EmailJS Public Key
    EMAILJS_SERVICE_ID: "service_portfolio",       // EmailJS Service ID
    EMAILJS_TEMPLATE_ID: "template_contact",       // EmailJS Email Template ID
    
    // Email Configuration
    RECIPIENT_EMAIL: "ranganiem23@gmail.com"  // Your email address
};

// Export for use in scripts
if (typeof module !== "undefined" && module.exports) {
    module.exports = CONFIG;
}
