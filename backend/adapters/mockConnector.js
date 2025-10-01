// backend/adapters/mockConnector.js
module.exports = {
    async quote(normalizedPayload) {
        // simulate latency
        await new Promise(r => setTimeout(r, 300 + Math.random() * 400));
        // return a deterministic-ish mock quote for the MVP
        const base = 350 + (normalizedPayload.property.sqft ? normalizedPayload.property.sqft / 10 : 0);
        const price = Math.round(base * (0.85 + Math.random() * 0.3));
        return {
            provider: 'MockRater',
            providerId: 'mock-1',
            premium: price,
            currency: 'USD',
            meta: { raw: normalizedPayload },
        };
    }
};
