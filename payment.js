class PaymentProcessor {
    constructor() {
        this.razorpay = new Razorpay({
            key: CONFIG.RAZORPAY_KEY,
            // Other Razorpay configuration
        });
        
        this.initEventListeners();
    }
    
    initEventListeners() {
        // Handle payment button clicks
        document.querySelectorAll('[data-payment-trigger]').forEach(button => {
            button.addEventListener('click', (e) => {
                this.handlePayment(e.target.dataset);
            });
        });
    }
    
    async handlePayment(paymentData) {
        try {
            // Create order on backend
            const order = await this.createOrder(paymentData);
            
            // Initialize Razorpay checkout
            const options = {
                key: CONFIG.RAZORPAY_KEY,
                amount: order.amount,
                currency: "INR",
                name: "AI DevMart",
                description: paymentData.description,
                order_id: order.id,
                handler: (response) => {
                    this.handlePaymentSuccess(response, paymentData);
                },
                prefill: {
                    name: "Customer Name",
                    email: "customer@example.com",
                    contact: "9999999999"
                },
                notes: {
                    // Additional notes
                },
                theme: {
                    color: "#3399cc"
                }
            };
            
            const rzp = new Razorpay(options);
            rzp.open();
        } catch (error) {
            console.error('Payment error:', error);
            this.showPaymentError();
        }
    }
    
    async createOrder(paymentData) {
        // This should call your backend API to create a Razorpay order
        const response = await fetch(`${CONFIG.API_BASE_URL}/create-order`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(paymentData)
        });
        
        return await response.json();
    }
    
    handlePaymentSuccess(response, paymentData) {
        // Verify payment on backend and unlock content
        this.verifyPayment(response, paymentData)
            .then(result => {
                if (result.success) {
                    this.showSuccessMessage(paymentData);
                    this.unlockContent(paymentData);
                } else {
                    this.showPaymentError();
                }
            });
    }
    
    // Additional payment methods...
}

// Initialize payment processor when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.paymentProcessor = new PaymentProcessor();
});
