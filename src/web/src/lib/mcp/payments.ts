import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2026-02-25.clover',
});

export class PaymentMCP {
    /**
     * Creates a payment intent for a specific slot rental.
     */
    static async createRentalPaymentIntent(amount: number, slotId: string, metadata: any) {
        if (!process.env.STRIPE_SECRET_KEY) {
            console.warn("Stripe key missing. Simulating payment response.");
            return { clientSecret: "simulated_secret_pi_1234", id: "simulated_id" };
        }

        try {
            const paymentIntent = await stripe.paymentIntents.create({
                amount: Math.round(amount * 100), // En centavos
                currency: 'usd',
                metadata: {
                    slotId,
                    ...metadata
                },
                automatic_payment_methods: {
                    enabled: true,
                },
            });

            return {
                clientSecret: paymentIntent.client_secret,
                id: paymentIntent.id
            };
        } catch (error) {
            console.error("Stripe Error:", error);
            throw new Error("Failed to initialize payment");
        }
    }
}
