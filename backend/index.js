require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Helper to fetch details from SMC Insurance RTO API (Unmasked Data)
async function fetchSMC(cleanPlate) {
    const url = process.env.SMC_API_URL || "https://www.smcinsurance.com/central/centralcall/CallReqWithHeader";
    const headers = {
        "content-type": "application/json;charset=UTF-8",
        "accept": "application/json, text/plain, */*",
        "origin": "https://www.smcinsurance.com",
        "referer": "https://www.smcinsurance.com/rto/vehicle-owner-details",
        "x-requested-with": "XMLHttpRequest",
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "cookie": process.env.SMC_COOKIE || ""
    };
    
    const payload = {
        "URL": "GetVaahanDetailsByVehicleNo",
        "Props": [cleanPlate],
        "Token": ""
    };
    
    try {
        console.log(`[SMC API] Fetching details for plate: ${cleanPlate}`);
        const res = await fetch(url, {
            method: "POST",
            headers,
            body: JSON.stringify(payload),
            signal: AbortSignal.timeout(10000)
        });
        if (!res.ok) return null;
        const data = await res.json();
        if (data.statusCode === 200 && data.response) {
            console.log("[SMC API] Details fetched successfully");
            return data.response;
        } else {
            console.error(`[SMC API] SMC returned statusCode: ${data.statusCode}`);
        }
    } catch (e) {
        console.error("[SMC API] Fetch failed:", e.message);
    }
    return null;
}

// Helper to fetch unmasked mobile information from Vercel tg info API
async function fetchMobile(cleanPlate) {
    const baseUrl = process.env.MOBILE_API_URL || "https://num-tg-info-api.vercel.app/info";
    const url = `${baseUrl}?vehicle=${cleanPlate}`;
    try {
        console.log(`[Mobile API] Fetching number for plate: ${cleanPlate}`);
        const res = await fetch(url, {
            signal: AbortSignal.timeout(18000)
        });
        if (res.ok) {
            const data = await res.json();
            console.log(`[Mobile API] Retreived mobile: ${data.mobile}`);
            return data.mobile || null;
        }
    } catch (e) {
        console.error("[Mobile API] Fetch failed:", e.message);
    }
    return null;
}

// Main POST API Endpoint
app.post('/api/get_details', async (req, res) => {
    const { license_plate } = req.body;
    
    if (!license_plate) {
        return res.status(400).json({ success: false, error: 'License plate number is required' });
    }
    
    const cleanPlate = license_plate.toUpperCase().replace(/[^A-Z0-9]/g, '');
    
    try {
        const details = await fetchSMC(cleanPlate);
        
        if (details) {
            // Fetch unmasked mobile number
            const mobile = await fetchMobile(cleanPlate);
            details.mobile = mobile || 'NOT AVAILABLE';
            
            return res.json({ success: true, data: details });
        } else {
            return res.status(404).json({ success: false, error: 'Vehicle details not found in RTO registry.' });
        }
    } catch (err) {
        console.error("[Server Error]:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', serverTime: new Date() });
});

app.listen(PORT, () => {
    console.log(`🚀 Node RTO backend server running on http://localhost:${PORT}`);
});
