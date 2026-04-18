/**
 * Configuration file for API keys and sensitive data
 * This file should NOT be committed to version control
 * Use .env.local for local development
 */

const CONFIG = {
    // EmailJS Configuration - Loaded from .env.local
    // Update .env.local with your actual credentials from EmailJS dashboard
    EMAILJS_PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "aTeXx5Cz85COuM1xb",
    EMAILJS_SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_7ephxx9",
    EMAILJS_TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_txz81wx",
    
    // Email Configuration
    RECIPIENT_EMAIL: import.meta.env.VITE_RECIPIENT_EMAIL || "ranganjem23@gmail.com"
};

// Export for use in scripts
if (typeof module !== "undefined" && module.exports) {
    module.exports = CONFIG;
}
