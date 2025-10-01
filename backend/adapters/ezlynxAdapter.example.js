// backend/adapters/ezlynxAdapter.example.js
// Example adapter template for a real aggregator
const axios = require('axios');

module.exports = {
    async quote(normalized) {
        // Load API key from env
        const KEY = process.env.EZLYNX_API_KEY;
        if (!KEY) throw new Error('EZLYNX_API_KEY not configured');

        // Build request shape that EZLynx expects (you must map fields)
        const req = {
            // this is illustrative — consult EZLynx / aggregator docs for exact fields
            applicant: normalized.applicant,
            property: normalized.property,
            vehicles: normalized.vehicles,
            coverages: normalized.coverages,
        };

        // Make call (example endpoint)
        const resp = await axios.post(process.env.EZLYNX_URL + '/quote', req, {
            headers: { Authorization: `Bearer ${KEY}` }
        });

        return { provider: 'EZLynx', premium: resp.data.premium, raw: resp.data };
    }
};
