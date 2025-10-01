// backend/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const mock = require('./adapters/mockConnector');
const ezlynx = require('./adapters/ezlynxAdapter.example'); // example placeholder

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// basic health
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// main quote endpoint
app.post('/api/quote', async (req, res) => {
    try {
        // Basic normalization (expand as needed)
        const normalized = normalizePayload(req.body);

        // Fan out to connectors (mock for now)
        const adapters = [
            mock,            // mocked response
            // ezlynx,       // real adapter to implement later
        ];

        const results = await Promise.all(adapters.map(a => a.quote(normalized)));

        return res.json({ success: true, quotes: results });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, error: err.message });
    }
});

function normalizePayload(raw) {
    // Example: pick fields we care about and give defaults; expand per carrier requirements
    return {
        applicant: {
            firstName: raw.firstName || raw.applicant?.firstName || '',
            lastName: raw.lastName || raw.applicant?.lastName || '',
            dob: raw.dob || raw.applicant?.dob || '',
        },
        property: {
            address: raw.address || '',
            city: raw.city || '',
            state: raw.state || '',
            zip: raw.zip || '',
            sqft: raw.sqft || null,
            yearBuilt: raw.yearBuilt || null,
            distanceToHydrant: raw.distanceToHydrant || null,
        },
        vehicles: raw.vehicles || [],
        drivers: raw.drivers || [],
        coverages: raw.coverages || {},
        meta: { createdAt: new Date().toISOString() },
    };
}

app.listen(PORT, () => console.log(`Backend listening on http://localhost:${PORT}`));
