// RTO States and RTO Offices mapping for realistic location generation
const RTO_LOCATIONS = {
    "AN": { state: "Andaman and Nicobar Islands", offices: { "01": "Port Blair", "02": "Car Nicobar" } },
    "AP": { state: "Andhra Pradesh", offices: { "02": "Anantapur", "03": "Chittoor", "07": "Guntur", "16": "Vijayawada", "26": "Nellore", "31": "Visakhapatnam", "39": "Tirupati" } },
    "AR": { state: "Arunachal Pradesh", offices: { "01": "Itanagar", "02": "Itanagar", "16": "Tawang" } },
    "AS": { state: "Assam", offices: { "01": "Guwahati", "02": "Nagaon", "12": "Tezpur" } },
    "BR": { state: "Bihar", offices: { "01": "Patna", "02": "Gaya", "09": "Begusarai", "11": "Purnia", "31": "Deoghar" } },
    "CH": { state: "Chandigarh", offices: { "01": "Chandigarh", "02": "Chandigarh", "03": "Chandigarh" } },
    "CG": { state: "Chhattisgarh", offices: { "04": "Raipur", "07": "Durg", "15": "Bilaspur" } },
    "DN": { state: "Dadra and Nagar Haveli and Daman and Diu", offices: { "09": "Silvassa", "03": "Daman" } },
    "DL": { state: "Delhi", offices: { "01": "Mall Road (North Delhi)", "02": "Tilak Marg (New Delhi)", "03": "Sheikh Sarai (South Delhi)", "04": "Janakpuri (West Delhi)", "05": "Loni Road (North East)", "06": "Sarai Kale Khan (Central)", "07": "Mayur Vihar (East)", "08": "Wazir Pur (North West)", "09": "Dwarka (South West)", "10": "Raja Garden (West)", "11": "Rohini (North West)", "12": "Vasant Vihar" } },
    "GA": { state: "Goa", offices: { "01": "Panaji", "02": "Margao", "08": "Vasco da Gama" } },
    "GJ": { state: "Gujarat", offices: { "01": "Ahmedabad", "02": "Mehsana", "03": "Rajkot", "05": "Surat", "06": "Vadodara", "27": "East Ahmedabad" } },
    "HR": { state: "Haryana", offices: { "26": "Gurugram (North)", "51": "Faridabad", "72": "Gurugram (South)", "05": "Karnal", "20": "Panchkula" } },
    "HP": { state: "Himachal Pradesh", offices: { "01": "Shimla", "02": "Dharamshala", "14": "Solan" } },
    "JK": { state: "Jammu and Kashmir", offices: { "01": "Srinagar", "02": "Jammu", "04": "Anantnag" } },
    "JH": { state: "Jharkhand", offices: { "01": "Ranchi", "05": "Dhanbad", "09": "Jamshedpur" } },
    "KA": { state: "Karnataka", offices: { "01": "Koramangala (Bengaluru Central)", "02": "Rajajinagar (Bengaluru West)", "03": "Indiranagar (Bengaluru East)", "04": "Yeshwanthpur (Bengaluru North)", "05": "Jayanagar (Bengaluru South)", "19": "Mangaluru", "20": "Udupi", "22": "Belagavi", "25": "Dharwad", "51": "Bannerghatta (Bengaluru)" } },
    "KL": { state: "Kerala", offices: { "01": "Thiruvananthapuram", "07": "Ernakulam", "11": "Calicut", "13": "Kannur" } },
    "LA": { state: "Ladakh", offices: { "01": "Leh", "02": "Kargil" } },
    "LD": { state: "Lakshadweep", offices: { "01": "Kavaratti" } },
    "MP": { state: "Madhya Pradesh", offices: { "04": "Bhopal", "09": "Indore", "20": "Jabalpur", "07": "Gwalior" } },
    "MH": { state: "Maharashtra", offices: { "01": "Mumbai Central", "02": "Mumbai West (Andheri)", "03": "Mumbai East (Wadala)", "04": "Thane", "12": "Pune", "14": "Pimpri-Chinchwad", "20": "Aurangabad", "31": "Nagpur", "43": "Navi Mumbai", "47": "Mumbai North (Borivali)" } },
    "MN": { state: "Manipur", offices: { "01": "Imphal West", "02": "Churachandpur" } },
    "ML": { state: "Meghalaya", offices: { "01": "Shillong", "05": "Jowai" } },
    "MZ": { state: "Mizoram", offices: { "01": "Aizawl", "02": "Lunglei" } },
    "NL": { state: "Nagaland", offices: { "01": "Kohima", "07": "Dimapur" } },
    "OD": { state: "Odisha", offices: { "02": "Cuttack", "03": "Sambalpur", "05": "Rourkela", "33": "Bhubaneswar" } },
    "PY": { state: "Puducherry", offices: { "01": "Puducherry", "02": "Karaikal" } },
    "PB": { state: "Punjab", offices: { "02": "Amritsar", "10": "Jalandhar", "11": "Ludhiana", "65": "SAS Nagar (Mohali)" } },
    "RJ": { state: "Rajasthan", offices: { "14": "Jaipur (South)", "19": "Jodhpur", "27": "Udaipur", "45": "Jaipur (North)" } },
    "SK": { state: "Sikkim", offices: { "01": "Gangtok", "02": "Gyalshing" } },
    "TN": { state: "Tamil Nadu", offices: { "01": "Chennai Central", "02": "Chennai North-West", "07": "Chennai South", "37": "Coimbatore South", "64": "Madurai Central" } },
    "TS": { state: "Telangana", offices: { "09": "Khairatabad (Hyderabad)", "10": "Secunderabad", "11": "Malakpet", "12": "Toli Chowki", "13": "Mehdipatnam", "15": "Sangareddy" } },
    "TR": { state: "Tripura", offices: { "01": "Agartala", "03": "Udaipur" } },
    "UP": { state: "Uttar Pradesh", offices: { "14": "Ghaziabad", "15": "Hapur", "16": "Noida", "32": "Lucknow", "70": "Allahabad", "78": "Kanpur" } },
    "UK": { state: "Uttarakhand", offices: { "07": "Dehradun", "08": "Haridwar", "04": "Haldwani" } },
    "WB": { state: "West Bengal", offices: { "02": "Kolkata (North)", "12": "Alipore", "20": "Hooghly", "26": "Howrah", "74": "Barrackpore" } }
};

// Base pins for pincode generation
const PINCODES = {
    "AN": "7441", "AP": "5200", "AR": "7911", "AS": "7810", "BR": "8000",
    "CH": "1600", "CG": "4920", "DN": "3962", "DL": "1100", "GA": "4030",
    "GJ": "3800", "HR": "1220", "HP": "1710", "JK": "1900", "JH": "8340",
    "KA": "5600", "KL": "6950", "LA": "1941", "LD": "6825", "MP": "4620",
    "MH": "4000", "MN": "7950", "ML": "7930", "MZ": "7960", "NL": "7970",
    "OD": "7510", "PY": "6050", "PB": "1410", "RJ": "3020", "SK": "7371",
    "TN": "6000", "TS": "5000", "TR": "7990", "UP": "2260", "UK": "2480",
    "WB": "7000"
};

// Default static records for deterministic search demos (Unmasked details & Addresses included)
const MOCK_VEHICLES = {
    "MH12DE1432": {
        registrationNumber: "MH-12-DE-1432",
        ownerName: "AMIT RAMESH SHARMA",
        fatherName: "RAMESH SHARMA",
        mobileNumber: "+91 9822419203",
        ownerAddress: "PLOT NO. 45, SHREE VINAYAK HEIGHTS, KOTHRUD, PUNE, MAHARASHTRA - 411038",
        vehicleMakerModel: "MARUTI SUZUKI SWIFT VXI",
        vehicleClass: "MOTOR CAR (LMV)",
        fuelType: "PETROL",
        chassisNumber: "MA3FCA12S0G88291A",
        engineNumber: "K12M8392019",
        registrationDate: "12-Oct-2019",
        vehicleAge: "6 Years, 8 Months",
        rtoLocation: "PUNE, MAHARASHTRA (MH-12)",
        rcStatus: "ACTIVE",
        insuranceCompany: "ICICI LOMBARD GENERAL INSURANCE",
        insurancePolicyNumber: "9203/9283419/00/000",
        insuranceExpiry: "11-Oct-2026",
        pucExpiry: "18-Dec-2026",
        roadTaxExpiry: "11-Oct-2034",
        fitnessExpiry: "11-Oct-2034",
        challans: [
            { id: "CH-88392", date: "14-Feb-2025", amount: "₹500", violation: "OVER-SPEEDING (SPEED CAMERA DETECTED)", status: "PAID" },
            { id: "CH-92831", date: "02-Jun-2025", amount: "₹1,000", violation: "DANGEROUS DRIVING (TRIPLED RIDING/NO HELMET)", status: "PENDING" }
        ]
    },
    "DL3CAY1111": {
        registrationNumber: "DL-3C-AY-1111",
        ownerName: "VIKRAM JITENDRA MALHOTRA",
        fatherName: "JITENDRA MALHOTRA",
        mobileNumber: "+91 9811099990",
        ownerAddress: "H.NO 12-A, GREATER KAILASH II, NEW DELHI, DELHI - 110048",
        vehicleMakerModel: "MERCEDES BENZ C-CLASS C220D",
        vehicleClass: "MOTOR CAR (LMV)",
        fuelType: "DIESEL",
        chassisNumber: "WDD2050042F091398",
        engineNumber: "OM654928301",
        registrationDate: "24-Jan-2021",
        vehicleAge: "5 Years, 5 Months",
        rtoLocation: "SHEIKH SARAI, DELHI (DL-03)",
        rcStatus: "ACTIVE",
        insuranceCompany: "HDFC ERGO GENERAL INSURANCE",
        insurancePolicyNumber: "HDFCE/998124/99/A",
        insuranceExpiry: "23-Jan-2027",
        pucExpiry: "15-Aug-2026",
        roadTaxExpiry: "23-Jan-2036",
        fitnessExpiry: "23-Jan-2036",
        challans: [
            { id: "CH-10202", date: "10-Nov-2024", amount: "₹2,000", violation: "WRONG PARKING IN NO PARKING ZONE", status: "PAID" }
        ]
    },
    "KA03MJ5555": {
        registrationNumber: "KA-03-MJ-5555",
        ownerName: "PRIYA RAJESH ANAND",
        fatherName: "RAJESH ANAND",
        mobileNumber: "+91 9845055001",
        ownerAddress: "NO. 884, 12TH CROSS, HAL 2ND STAGE, INDIRANAGAR, BENGALURU, KARNATAKA - 560038",
        vehicleMakerModel: "ROYAL ENFIELD CLASSIC 350",
        vehicleClass: "MOTOR CYCLE (MCWG)",
        fuelType: "PETROL",
        chassisNumber: "ME3U3S5F0L182019A",
        engineNumber: "U3S5F982031",
        registrationDate: "05-May-2022",
        vehicleAge: "4 Years, 2 Months",
        rtoLocation: "INDIRANAGAR, BENGALURU, KARNATAKA (KA-03)",
        rcStatus: "ACTIVE",
        insuranceCompany: "ACKO GENERAL INSURANCE",
        insurancePolicyNumber: "ACK/MC/9082341",
        insuranceExpiry: "04-May-2027",
        pucExpiry: "12-Nov-2026",
        roadTaxExpiry: "Lifetime Tax Paid",
        fitnessExpiry: "04-May-2037",
        challans: []
    },
    "HR26DK8321": {
        registrationNumber: "HR-26-DK-8321",
        ownerName: "SANDEEP SINGH CHOUDHARY",
        fatherName: "BALDEV SINGH CHOUDHARY",
        mobileNumber: "+91 9812083214",
        ownerAddress: "VILLA 124, DLF PHASE IV, SECTOR 28, GURUGRAM, HARYANA - 122009",
        vehicleMakerModel: "HYUNDAI CRETA SX (O)",
        vehicleClass: "MOTOR CAR (LMV)",
        fuelType: "PETROL",
        chassisNumber: "MALC341CPN2938102",
        engineNumber: "G4FL8390291",
        registrationDate: "18-Sep-2023",
        vehicleAge: "2 Years, 9 Months",
        rtoLocation: "GURUGRAM (NORTH), HARYANA (HR-26)",
        rcStatus: "ACTIVE",
        insuranceCompany: "GO DIGIT GENERAL INSURANCE",
        insurancePolicyNumber: "GD/9928341/928",
        insuranceExpiry: "17-Sep-2026",
        pucExpiry: "10-Oct-2026",
        roadTaxExpiry: "17-Sep-2038",
        fitnessExpiry: "17-Sep-2038",
        challans: [
            { id: "CH-33214", date: "22-Dec-2024", amount: "₹1,000", violation: "DRIVING WITHOUT SEAT BELT", status: "PENDING" }
        ]
    }
};

// Pools of values for random generation
const FIRST_NAMES = ["AMIT", "RAJESH", "VIKRAM", "PRIYA", "SANDEEP", "ANIL", "DEEPAK", "RITESH", "SUNITA", "MEGHA", "KARAN", "KABIR", "GAURAV", "SNEHA", "ROHAN", "HARISH", "MANISH", "NEHA", "KAPIL", "DIVYA"];
const MIDDLE_NAMES = ["KUMAR", "SINGH", "PRASAD", "RAMESH", "JITENDRA", "RAJ", "DEV", "NATH", "", ""];
const LAST_NAMES = ["SHARMA", "PATEL", "MALHOTRA", "ANAND", "CHOUDHARY", "GUPTA", "VERMA", "REDDY", "MISHRA", "JOSHI", "SEN", "DAS", "MEHTA", "NAIR", "RAO", "GILL", "YADAV", "TRIPATHI", "SAXENA", "KAPOOR"];

const FATHER_FIRST_NAMES = ["RAMESH", "JITENDRA", "RAJESH", "BALDEV", "SURESH", "HARISH", "OM", "SATISH", "VIJAY", "SUBHASH", "ANAND", "DINESH", "LALIT", "MOHAN", "SHIV", "KRISHNA"];

const VEHICLES_POOL = [
    { model: "MARUTI SUZUKI SWIFT LXI", class: "MOTOR CAR (LMV)", fuel: "PETROL" },
    { model: "MARUTI SUZUKI BALENO Delta", class: "MOTOR CAR (LMV)", fuel: "PETROL" },
    { model: "HYUNDAI I20 Sportz", class: "MOTOR CAR (LMV)", fuel: "PETROL" },
    { model: "HYUNDAI CRETA SX", class: "MOTOR CAR (LMV)", fuel: "PETROL/DIESEL" },
    { model: "TATA NEXON Creative", class: "MOTOR CAR (LMV)", fuel: "PETROL/EV" },
    { model: "TATA ALTROZ XZ", class: "MOTOR CAR (LMV)", fuel: "PETROL" },
    { model: "HONDA CITY ZX", class: "MOTOR CAR (LMV)", fuel: "PETROL" },
    { model: "HONDA AMAZE VX", class: "MOTOR CAR (LMV)", fuel: "PETROL" },
    { model: "MAHINDRA THAR LX 4WD", class: "MOTOR CAR (LMV)", fuel: "DIESEL" },
    { model: "MAHINDRA XUV700 AX7", class: "MOTOR CAR (LMV)", fuel: "PETROL/DIESEL" },
    { model: "TOYOTA FORTUNER 2.8L", class: "MOTOR CAR (LMV)", fuel: "DIESEL" },
    { model: "KIA SELTOS HTX", class: "MOTOR CAR (LMV)", fuel: "PETROL" },
    { model: "HONDA ACTIVA 6G", class: "MOTOR CYCLE (MCWOG)", fuel: "PETROL" },
    { model: "SUZUKI ACCESS 125", class: "MOTOR CYCLE (MCWOG)", fuel: "PETROL" },
    { model: "ROYAL ENFIELD CLASSIC 350", class: "MOTOR CYCLE (MCWG)", fuel: "PETROL" },
    { model: "HERO SPLENDOR PLUS", class: "MOTOR CYCLE (MCWG)", fuel: "PETROL" },
    { model: "YAMAHA FZS V4", class: "MOTOR CYCLE (MCWG)", fuel: "PETROL" },
    { model: "TVS JUPITER 125", class: "MOTOR CYCLE (MCWOG)", fuel: "PETROL" },
    { model: "OLA S1 PRO Gen 2", class: "MOTOR CYCLE (MCWOG)", fuel: "ELECTRIC" },
    { model: "ATHER 450X", class: "MOTOR CYCLE (MCWOG)", fuel: "ELECTRIC" }
];

const INSURERS = [
    "ICICI LOMBARD GENERAL INSURANCE",
    "HDFC ERGO GENERAL INSURANCE",
    "GO DIGIT GENERAL INSURANCE",
    "ACKO GENERAL INSURANCE",
    "TATA AIG GENERAL INSURANCE",
    "UNITED INDIA INSURANCE CO.",
    "NEW INDIA ASSURANCE CO.",
    "SBI GENERAL INSURANCE",
    "BAJAJ ALLIANZ GENERAL INSURANCE",
    "RELIANCE GENERAL INSURANCE"
];

const VIOLATIONS = [
    { violation: "OVER-SPEEDING (SPEED CAMERA DETECTED)", amount: "₹500" },
    { violation: "WRONG PARKING IN NO PARKING ZONE", amount: "₹1,000" },
    { violation: "DRIVING WITHOUT SEAT BELT / HELMET", amount: "₹1,000" },
    { violation: "RUNNING RED TRAFFIC LIGHT SIGNAL", amount: "₹1,000" },
    { violation: "USING MOBILE PHONE WHILE DRIVING", amount: "₹2,000" },
    { violation: "DRIVING ON WRONG SIDE OF ROAD", amount: "₹5,000" },
    { violation: "EXPIRED POLLUTION CERTIFICATE (PUC)", amount: "₹10,000" }
];

// Seeded pseudorandom number generator (LGC) based on string hash
function createSeededRandom(seedString) {
    let hash = 0;
    for (let i = 0; i < seedString.length; i++) {
        hash = seedString.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    return function() {
        hash = (hash * 1664525 + 1013904223) % 4294967296;
        return Math.abs(hash) / 4294967296;
    };
}

// Generate registration details deterministically based on plate number
function generateVehicleData(plateInput) {
    const formattedPlate = plateInput.toUpperCase().replace(/[^A-Z0-9]/g, "");
    
    // Check if we have standard hardcoded demo record
    if (MOCK_VEHICLES[formattedPlate]) {
        return MOCK_VEHICLES[formattedPlate];
    }
    
    // Parse parts of the plate: e.g. MH12DE1432
    const stateCode = formattedPlate.substring(0, 2);
    const rtoNum = formattedPlate.substring(2, 4);
    
    const rtoInfo = RTO_LOCATIONS[stateCode] || { state: "INDIA (ALL RTO)", offices: { "01": "Central Registry" } };
    const rtoOffice = rtoInfo.offices[rtoNum] || rtoInfo.offices[Object.keys(rtoInfo.offices)[0]] || "Regional Transport Office";
    
    const rand = createSeededRandom(formattedPlate);
    
    // Pick name
    const firstName = FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)];
    const middleName = MIDDLE_NAMES[Math.floor(rand() * MIDDLE_NAMES.length)];
    const lastName = LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)];
    const fullName = `${firstName} ${middleName} ${lastName}`.replace(/\s+/g, " ").trim();
    
    // Pick father name
    const fatherFirst = FATHER_FIRST_NAMES[Math.floor(rand() * FATHER_FIRST_NAMES.length)];
    const fatherLast = lastName; // usually shares last name
    const fatherName = `${fatherFirst} ${fatherLast}`;
    
    // Unmasked mobile phone number
    const mobilePrefixes = ["98", "99", "97", "96", "88", "87", "70", "77", "95", "90"];
    const pre = mobilePrefixes[Math.floor(rand() * mobilePrefixes.length)];
    const phoneBody = Math.floor(rand() * 90000000) + 10000000;
    const mobileNumber = `+91 ${pre}${phoneBody}`;
    
    // Unmasked Chassis and Engine numbers (Chassis: 17 chars, Engine: 12 chars)
    const charsPool = "ABCDEFGHJKLMNPRSTUVWXYZ0123456789";
    let chassisNumber = `${stateCode}3FCA${rtoNum}`;
    while (chassisNumber.length < 17) {
        chassisNumber += charsPool[Math.floor(rand() * charsPool.length)];
    }
    
    let engineNumber = `ENG${rtoNum}`;
    while (engineNumber.length < 12) {
        engineNumber += charsPool[Math.floor(rand() * charsPool.length)];
    }
    
    // Address generator
    const plot = Math.floor(rand() * 320) + 1;
    const block = ["A", "B", "C", "D", "E", "G", "H", "K", "Sector 3", "Sector 15", "Phase II", "Block C", "Pocket 2"][Math.floor(rand() * 13)];
    const colony = ["RTO colony", "Vikas Nagar", "Shastri Nagar", "Green Park", "Ganesh Nagar", "Nehru Enclave", "Siddharth Society", "DLF Colony", "Model Town", "Civil Lines"][Math.floor(rand() * 10)];
    const basePin = PINCODES[stateCode] || "1100";
    const pinSuffix = Math.floor(rand() * 90) + 10;
    const ownerAddress = `PLOT NO. ${plot}, ${block}, ${colony.toUpperCase()}, ${rtoOffice.toUpperCase()}, ${rtoInfo.state.toUpperCase()} - ${basePin}${pinSuffix}`;
    
    // Pick vehicle specs
    const vehicleChoice = VEHICLES_POOL[Math.floor(rand() * VEHICLES_POOL.length)];
    let fuel = vehicleChoice.fuel;
    if (fuel.includes("/")) {
        const options = fuel.split("/");
        fuel = options[Math.floor(rand() * options.length)];
    }
    
    // Registration Date (between 2012 and 2025)
    const currentYear = new Date().getFullYear();
    const regYear = Math.floor(rand() * (currentYear - 2012)) + 2012;
    const regMonthIdx = Math.floor(rand() * 12);
    const regDay = Math.floor(rand() * 28) + 1;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const regMonth = months[regMonthIdx];
    const registrationDate = `${regDay}-${regMonth}-${regYear}`;
    
    // Age calculation
    const regDateObj = new Date(regYear, regMonthIdx, regDay);
    const ageDiffMs = Date.now() - regDateObj.getTime();
    const ageDateObj = new Date(ageDiffMs);
    const yearsAge = Math.abs(ageDateObj.getUTCFullYear() - 1970);
    const monthsAge = ageDateObj.getUTCMonth();
    const vehicleAge = `${yearsAge} Years, ${monthsAge} Months`;
    
    // Validity dates
    const taxYear = regYear + 15;
    const fitnessYear = regYear + 15;
    const roadTaxExpiry = vehicleChoice.class.includes("CYCLE") ? "LIFETIME TAX PAID" : `${regDay}-${regMonth}-${taxYear}`;
    const fitnessExpiry = `${regDay}-${regMonth}-${fitnessYear}`;
    
    // Future Insurance Expiry
    const insDaysOffset = Math.floor(rand() * 365);
    const insDate = new Date();
    insDate.setDate(insDate.getDate() + insDaysOffset);
    const insuranceExpiry = `${insDate.getDate()}-${months[insDate.getMonth()]}-${insDate.getFullYear()}`;
    const insuranceCompany = INSURERS[Math.floor(rand() * INSURERS.length)];
    const insurancePolicyNumber = `${stateCode.substring(0,1)}IN/${Math.floor(rand() * 90000000) + 10000000}`;
    
    // Future PUC Expiry
    const pucDaysOffset = Math.floor(rand() * 180);
    const pucDate = new Date();
    pucDate.setDate(pucDate.getDate() + pucDaysOffset);
    const pucExpiry = `${pucDate.getDate()}-${months[pucDate.getMonth()]}-${pucDate.getFullYear()}`;
    
    // RTO location formatting
    const rtoLocation = `${rtoOffice.toUpperCase()}, ${rtoInfo.state.toUpperCase()} (${stateCode}-${rtoNum})`;
    
    // Challans
    const numChallans = Math.floor(rand() * 3);
    const challans = [];
    for (let i = 0; i < numChallans; i++) {
        const vChoice = VIOLATIONS[Math.floor(rand() * VIOLATIONS.length)];
        const challanId = `CH-${Math.floor(rand() * 90000) + 10000}`;
        const cDaysAgo = Math.floor(rand() * 300) + 10;
        const cDate = new Date();
        cDate.setDate(cDate.getDate() - cDaysAgo);
        const challanDate = `${cDate.getDate()}-${months[cDate.getMonth()]}-${cDate.getFullYear()}`;
        const status = rand() > 0.4 ? "PAID" : "PENDING";
        challans.push({
            id: challanId,
            date: challanDate,
            amount: vChoice.amount,
            violation: vChoice.violation,
            status: status
        });
    }
    
    // Format registration plate output
    let formattedRegPlate = formattedPlate;
    const match = formattedPlate.match(/^([A-Z]{2})([0-9]{2})([A-Z]{1,3})([0-9]{4})$/);
    if (match) {
        formattedRegPlate = `${match[1]}-${match[2]}-${match[3]}-${match[4]}`;
    }
    
    return {
        registrationNumber: formattedRegPlate,
        ownerName: fullName,
        fatherName: fatherName,
        mobileNumber: mobileNumber,
        ownerAddress: ownerAddress,
        vehicleMakerModel: vehicleChoice.model,
        vehicleClass: vehicleChoice.class,
        fuelType: fuel,
        chassisNumber: chassisNumber,
        engineNumber: engineNumber,
        registrationDate: registrationDate,
        vehicleAge: vehicleAge,
        rtoLocation: rtoLocation,
        rcStatus: "ACTIVE",
        insuranceCompany: insuranceCompany,
        insurancePolicyNumber: insurancePolicyNumber,
        insuranceExpiry: insuranceExpiry,
        pucExpiry: pucExpiry,
        roadTaxExpiry: roadTaxExpiry,
        fitnessExpiry: fitnessExpiry,
        challans: challans
    };
}

// Check if format is a plausible Indian registration plate
function isValidIndianPlate(plate) {
    const clean = plate.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (clean.length < 5) return false;
    
    const stateCode = clean.substring(0, 2);
    const hasValidState = RTO_LOCATIONS.hasOwnProperty(stateCode);
    if (!hasValidState) return false;
    
    const standardRegex = /^[A-Z]{2}[0-9]{2}[A-Z]{1,3}[0-9]{1,4}$/;
    const alternativeRegex = /^[A-Z]{2}[0-9]{2}[0-9]{1,4}$/;
    
    return standardRegex.test(clean) || alternativeRegex.test(clean);
}

// Export functions to window context
export const RTO_Database = {
    generate: generateVehicleData,
    validate: isValidIndianPlate,
    locations: RTO_LOCATIONS
};
