// Serverless Backend - Tap Payment Charge Handler
// Deploy to: Vercel, Netlify, or Railway

import fetch from 'node-fetch';

export default async function handler(req, res) {
    // CORS headers for frontend
    res.setHeader('Access-Control-Allow-Origin', process.env.FRONTEND_URL || process.env.RENDER_EXTERNAL_URL || '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { token, amount, currency, email, productName } = req.body;

        // Validation
        if (!token || !amount || !currency || !email) {
            return res.status(400).json({
                error: 'Missing required fields',
                required: ['token', 'amount', 'currency', 'email']
            });
        }

        // PRICE ENFORCEMENT (Security)
        const PRICING_TABLE = {
            'Video Analysis Report': 9.99,
            '3D Volumetric Analysis': 29.99,
            'Complete Facial Analysis': 9.99,
            'IrisAthena Analysis': 9.99 // Default fallback
        };

        const expectedPrice = PRICING_TABLE[productName];

        // Strict validation: Price must match logic (allow 0.01 tolerance for floating point)
        if (expectedPrice && Math.abs(parseFloat(amount) - expectedPrice) > 0.01) {
            console.error(`[Fraud Attempt] Price mismatch for ${productName}. Expected: ${expectedPrice}, Got: ${amount}`);
            return res.status(400).json({ error: 'Invalid price for product' });
        }

        // Use SECRET key from environment (NEVER expose this)
        const SECRET_KEY = process.env.TAP_SECRET_KEY;
        console.log(`[V27-HANDLER] Processing charge for ${email}. Secret Key Found: ${!!SECRET_KEY}`);

        // Create charge using Tap Charges API
        const chargeResponse = await fetch('https://api.tap.company/v2/charges', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${SECRET_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                amount: amount,
                currency: currency,
                source: {
                    id: token // Token from Card SDK
                },
                customer: {
                    email: email
                },
                description: productName || 'IrisAthena Analysis',
                metadata: {
                    productName: productName,
                    timestamp: new Date().toISOString()
                },
                receipt: {
                    email: true, // Send receipt to customer
                    sms: false
                },
                redirect: {
                    url: `${process.env.FRONTEND_URL || process.env.RENDER_EXTERNAL_URL}/payment-success`
                }
            })
        });

        const chargeData = await chargeResponse.json();

        if (!chargeResponse.ok) {
            console.error('[Tap Charge Error]', chargeData);
            return res.status(400).json({
                error: 'Payment failed',
                details: chargeData.errors || chargeData
            });
        }

        // Check if charge was successful
        if (chargeData.status === 'CAPTURED') {
            // Payment successful!
            return res.status(200).json({
                success: true,
                chargeId: chargeData.id,
                transactionId: chargeData.reference?.transaction || chargeData.id,
                amount: chargeData.amount,
                currency: chargeData.currency,
                receipt: chargeData.receipt,
                status: 'CAPTURED'
            });
        } else {
            // Payment initiated but not captured yet (e.g., 3D Secure)
            return res.status(200).json({
                success: false,
                status: chargeData.status,
                redirect: chargeData.transaction?.url, // 3D Secure URL if needed
                chargeId: chargeData.id
            });
        }

    } catch (error) {
        console.error('[Payment API Error]', error);
        return res.status(500).json({
            error: 'Server error',
            message: error.message
        });
    }
}
