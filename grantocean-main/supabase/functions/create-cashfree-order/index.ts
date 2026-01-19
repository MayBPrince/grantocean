import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
    if (req.method === "OPTIONS") {
        return new Response(null, { headers: corsHeaders });
    }

    try {
        const { amount, customer_id, customer_phone, customer_email } = await req.json();

        const CASHFREE_APP_ID = Deno.env.get("CASHFREE_APP_ID") || "49695429a179b41e479d2c7270459694";
        const CASHFREE_SECRET_KEY = Deno.env.get("CASHFREE_SECRET_KEY") || "cfsk_ma_prod_f4812b4f1605eebf24e8495b3b8f2662_237b0759";

        // Check if we are in production based on the secret key prefix
        const isProd = CASHFREE_SECRET_KEY.includes("prod");
        const baseUrl = isProd
            ? "https://api.cashfree.com/pg/orders"
            : "https://sandbox.cashfree.com/pg/orders";

        const response = await fetch(baseUrl, {
            method: "POST",
            headers: {
                "x-client-id": CASHFREE_APP_ID,
                "x-client-secret": CASHFREE_SECRET_KEY,
                "x-api-version": "2023-08-01",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                order_amount: amount || 499.00,
                order_currency: "INR",
                customer_details: {
                    customer_id: customer_id || `cust_${Date.now()}`,
                    customer_phone: customer_phone || "9999999999",
                    customer_email: customer_email || "founder@example.com",
                },
                order_meta: {
                    return_url: "https://grantocean.com/dashboard?order_id={order_id}",
                },
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to create Cashfree order");
        }

        return new Response(JSON.stringify(data), {
            headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
    }
});
