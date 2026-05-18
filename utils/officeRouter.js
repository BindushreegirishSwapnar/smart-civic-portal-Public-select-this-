// Office routing based on location and category

// Define office jurisdictions (you can customize these)
const officeJurisdictions = {
    // PDO (Panchayat Development Officer) - Rural areas
    pdo: [
        {
            name: 'PDO Office - North Zone',
            area: 'North Rural Area',
            address: 'Panchayat Office, North Zone',
            phone: '+91-1234567890',
            email: 'pdo.north@civic.gov',
            coordinates: { lat: 28.7041, lng: 77.1025 },
            radius: 10 // km
        },
        {
            name: 'PDO Office - South Zone',
            area: 'South Rural Area',
            address: 'Panchayat Office, South Zone',
            phone: '+91-1234567891',
            email: 'pdo.south@civic.gov',
            coordinates: { lat: 28.5355, lng: 77.3910 },
            radius: 10
        }
    ],
    
    // Municipal Corporation - Urban areas
    municipal: [
        {
            name: 'Municipal Corporation - Central',
            area: 'Central City Area',
            address: 'Municipal Building, Central Zone',
            phone: '+91-1234567892',
            email: 'municipal.central@civic.gov',
            coordinates: { lat: 28.6139, lng: 77.2090 },
            radius: 5
        },
        {
            name: 'Municipal Corporation - East',
            area: 'East City Area',
            address: 'Municipal Building, East Zone',
            phone: '+91-1234567893',
            email: 'municipal.east@civic.gov',
            coordinates: { lat: 28.6692, lng: 77.4538 },
            radius: 5
        },
        {
            name: 'Municipal Corporation - West',
            area: 'West City Area',
            address: 'Municipal Building, West Zone',
            phone: '+91-1234567894',
            email: 'municipal.west@civic.gov',
            coordinates: { lat: 28.6692, lng: 77.0538 },
            radius: 5
        }
    ],
    
    // Ward Offices - Smaller urban areas
    ward_office: [
        {
            name: 'Ward Office - 1',
            area: 'Ward 1',
            address: 'Ward Office Building, Ward 1',
            phone: '+91-1234567895',
            email: 'ward1@civic.gov',
            coordinates: { lat: 28.5500, lng: 77.2500 },
            radius: 3
        },
        {
            name: 'Ward Office - 2',
            area: 'Ward 2',
            address: 'Ward Office Building, Ward 2',
            phone: '+91-1234567896',
            email: 'ward2@civic.gov',
            coordinates: { lat: 28.6500, lng: 77.3000 },
            radius: 3
        }
    ]
};

// Calculate distance between two coordinates (Haversine formula)
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function toRad(degrees) {
    return degrees * (Math.PI / 180);
}

// Determine office type based on location
function determineOfficeType(lat, lng) {
    // Check Municipal offices first (urban areas)
    for (const office of officeJurisdictions.municipal) {
        const distance = calculateDistance(
            lat, lng,
            office.coordinates.lat,
            office.coordinates.lng
        );
        if (distance <= office.radius) {
            return { type: 'municipal', office };
        }
    }
    
    // Check Ward offices
    for (const office of officeJurisdictions.ward_office) {
        const distance = calculateDistance(
            lat, lng,
            office.coordinates.lat,
            office.coordinates.lng
        );
        if (distance <= office.radius) {
            return { type: 'ward_office', office };
        }
    }
    
    // Default to PDO for rural/outer areas
    let closestPDO = null;
    let minDistance = Infinity;
    
    for (const office of officeJurisdictions.pdo) {
        const distance = calculateDistance(
            lat, lng,
            office.coordinates.lat,
            office.coordinates.lng
        );
        if (distance < minDistance) {
            minDistance = distance;
            closestPDO = office;
        }
    }
    
    return { type: 'pdo', office: closestPDO };
}

// Route complaint to appropriate office
function routeComplaintToOffice(lat, lng, category) {
    const { type, office } = determineOfficeType(lat, lng);
    
    // Category-specific routing rules
    const categoryOfficeMapping = {
        'water_leakage': 'municipal', // Water issues go to municipal
        'drainage': 'municipal',
        'garbage': type === 'pdo' ? 'pdo' : 'municipal',
        'pothole': type === 'pdo' ? 'pdo' : 'ward_office',
        'streetlight': type === 'pdo' ? 'pdo' : 'ward_office'
    };
    
    // Override office type based on category if needed
    let finalOfficeType = categoryOfficeMapping[category] || type;
    
    // Get the appropriate office
    let finalOffice = office;
    if (finalOfficeType !== type) {
        const offices = officeJurisdictions[finalOfficeType];
        if (offices && offices.length > 0) {
            // Find closest office of the required type
            let closestOffice = offices[0];
            let minDistance = Infinity;
            
            for (const off of offices) {
                const distance = calculateDistance(
                    lat, lng,
                    off.coordinates.lat,
                    off.coordinates.lng
                );
                if (distance < minDistance) {
                    minDistance = distance;
                    closestOffice = off;
                }
            }
            finalOffice = closestOffice;
        }
    }
    
    return {
        assignedOffice: finalOfficeType,
        officeDetails: {
            name: finalOffice.name,
            address: finalOffice.address,
            phone: finalOffice.phone,
            email: finalOffice.email,
            area: finalOffice.area
        }
    };
}

// Get all offices for a specific type
function getOfficesByType(type) {
    return officeJurisdictions[type] || [];
}

// Get all offices
function getAllOffices() {
    return officeJurisdictions;
}

module.exports = {
    routeComplaintToOffice,
    determineOfficeType,
    getOfficesByType,
    getAllOffices,
    calculateDistance
};
