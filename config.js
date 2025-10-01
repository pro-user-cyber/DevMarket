// API Keys and configuration (should be handled securely on backend in production)
const CONFIG = {
    RAZORPAY_KEY: 'your_razorpay_key_id',
    API_BASE_URL: 'https://your-api-domain.com/api',
    
    // App integration configurations
    APPS: {
        PERPLEXITY: {
            authUrl: 'https://api.perplexity.ai/oauth/authorize',
            scopes: ['read', 'write']
        },
        COPILOT: {
            authUrl: 'https://github.com/login/oauth/authorize',
            scopes: ['user:email', 'read:user']
        },
        // Other app configurations
    },
    
    // Pricing configuration
    PRICING: {
        HOSTING_FEE: 10,
        FREE_GAMES_TOPUP: 20,
        PREMIUM_GAME: 30
    }
};
