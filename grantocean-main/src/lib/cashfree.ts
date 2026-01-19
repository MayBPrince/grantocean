import { supabase } from "@/integrations/supabase/client";

declare global {
    interface Window {
        Cashfree: any;
    }
}

export const loadCashfree = () => {
    if (window.Cashfree) return window.Cashfree;
    // Note: Script is loaded via index.html
    return null;
};

export const startPayment = async (amount: number = 499) => {
    try {
        const cashfree = window.Cashfree({
            mode: "production",
        });

        // 1. Create order via Supabase Edge Function
        const { data, error } = await supabase.functions.invoke('create-cashfree-order', {
            body: { amount },
        });

        if (error) throw error;
        if (!data.payment_session_id) throw new Error("Missing payment_session_id from response");

        // 2. Initialise checkout
        let checkoutOptions = {
            paymentSessionId: data.payment_session_id,
            redirectTarget: "_self", // Redirect in the same tab
        };

        cashfree.checkout(checkoutOptions);
    } catch (err) {
        console.error("Payment failed", err);
        throw err;
    }
};
