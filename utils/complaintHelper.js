const Complaint = require('../models/Complaint');

/**
 * Calculate distance between two coordinates (Haversine formula)
 */
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c; // Distance in km
};

/**
 * Detect duplicate complaints within 500m radius
 */
const detectDuplicateComplaints = async (category, lat, lng) => {
    const complaints = await Complaint.find({
        category,
        status: { $in: ['submitted', 'assigned', 'in_progress'] }
    });

    for (let complaint of complaints) {
        const distance = calculateDistance(
            lat, lng,
            complaint.location.coordinates.lat,
            complaint.location.coordinates.lng
        );

        if (distance < 0.5) { // Within 500 meters
            return complaint;
        }
    }

    return null;
};

/**
 * Find nearby complaints within radius
 */
const findNearbyComplaints = async (lat, lng, radiusKm = 2) => {
    const complaints = await Complaint.find({
        status: { $in: ['submitted', 'assigned', 'in_progress'] }
    }).populate('userId', 'name');

    const nearby = complaints.filter(complaint => {
        const distance = calculateDistance(
            lat, lng,
            complaint.location.coordinates.lat,
            complaint.location.coordinates.lng
        );
        return distance <= radiusKm;
    });

    return nearby;
};

/**
 * Calculate complaint priority based on category and upvotes
 */
const calculatePriority = (category, upvotes) => {
    const criticalCategories = ['water_leakage', 'drainage'];
    const highCategories = ['pothole', 'streetlight'];

    if (criticalCategories.includes(category) || upvotes > 50) {
        return 'critical';
    } else if (highCategories.includes(category) || upvotes > 20) {
        return 'high';
    } else if (upvotes > 5) {
        return 'medium';
    }
    return 'low';
};

module.exports = {
    calculateDistance,
    detectDuplicateComplaints,
    findNearbyComplaints,
    calculatePriority
};
