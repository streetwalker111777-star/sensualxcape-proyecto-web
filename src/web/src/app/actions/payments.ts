'use server';

// Stripe MCP Context: This hooks into the Stripe API.

export async function createCheckoutSession(slotType: string, price: number) {
    // Simulando llamada a Stripe API
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (!slotType || price <= 0) {
        return { success: false, error: 'Datos de slot inválidos.' };
    }

    // Devuelve una URL mockeada del checkout de Stripe
    return {
        success: true,
        url: `/rent-space/checkout-mock?slot=${encodeURIComponent(slotType)}&price=${price}`
    };
}

export async function verifyPayment(sessionId: string) {
    await new Promise((resolve) => setTimeout(resolve, 500));

    return {
        success: true,
        paymentStatus: 'PAID',
        receipt: 'rcpt_mock_123456789'
    };
}
