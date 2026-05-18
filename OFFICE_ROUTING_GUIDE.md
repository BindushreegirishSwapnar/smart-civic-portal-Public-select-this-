# 🏛️ Automatic Office Routing System

## ✨ NEW FEATURE: Smart Office Assignment

Your Smart Civic Portal now automatically routes complaints to the appropriate PDO (Panchayat Development Officer) or Municipal Office based on location and complaint type!

---

## 🎯 How It Works

### 1. Location-Based Routing

When a citizen submits a complaint, the system:
1. Detects the complaint location (latitude/longitude)
2. Calculates distance to all registered offices
3. Determines if the area is rural (PDO) or urban (Municipal)
4. Routes to the nearest appropriate office

### 2. Category-Based Routing

Different complaint types go to different offices:

**Municipal Corporation (Urban Areas):**
- 💧 Water Leakage → Municipal Corporation
- 🚰 Drainage Issues → Municipal Corporation
- 🗑️ Garbage (in cities) → Municipal Corporation

**PDO/Ward Offices (Rural/Suburban):**
- 🕳️ Potholes → PDO or Ward Office
- 💡 Streetlights → PDO or Ward Office
- 🗑️ Garbage (rural) → PDO

---

## 🏢 Office Types

### 1. PDO (Panchayat Development Office)
- **Coverage:** Rural areas and villages
- **Radius:** 10 km
- **Handles:** All civic issues in rural zones

### 2. Municipal Corporation
- **Coverage:** Urban city areas
- **Radius:** 5 km
- **Handles:** City infrastructure issues

### 3. Ward Offices
- **Coverage:** Smaller urban zones
- **Radius:** 3 km
- **Handles:** Local ward-level issues

---

## 📍 Configured Offices

### PDO Offices

**PDO Office - North Zone**
- Area: North Rural Area
- Address: Panchayat Office, North Zone
- Phone: +91-1234567890
- Email: pdo.north@civic.gov
- Coverage: 10 km radius

**PDO Office - South Zone**
- Area: South Rural Area
- Address: Panchayat Office, South Zone
- Phone: +91-1234567891
- Email: pdo.south@civic.gov
- Coverage: 10 km radius

### Municipal Corporations

**Municipal Corporation - Central**
- Area: Central City Area
- Address: Municipal Building, Central Zone
- Phone: +91-1234567892
- Email: municipal.central@civic.gov
- Coverage: 5 km radius

**Municipal Corporation - East**
- Area: East City Area
- Address: Municipal Building, East Zone
- Phone: +91-1234567893
- Email: municipal.east@civic.gov
- Coverage: 5 km radius

**Municipal Corporation - West**
- Area: West City Area
- Address: Municipal Building, West Zone
- Phone: +91-1234567894
- Email: municipal.west@civic.gov
- Coverage: 5 km radius

### Ward Offices

**Ward Office - 1**
- Area: Ward 1
- Address: Ward Office Building, Ward 1
- Phone: +91-1234567895
- Email: ward1@civic.gov
- Coverage: 3 km radius

**Ward Office - 2**
- Area: Ward 2
- Address: Ward Office Building, Ward 2
- Phone: +91-1234567896
- Email: ward2@civic.gov
- Coverage: 3 km radius

---

## 🔄 Routing Algorithm

```
1. User submits complaint with location
2. System calculates distance to all offices
3. Checks if location is in Municipal area (< 5km from Municipal office)
4. If yes → Routes to Municipal Corporation
5. If no → Checks Ward offices (< 3km)
6. If yes → Routes to Ward Office
7. If no → Routes to nearest PDO office
8. Category-specific override applied
9. Office details saved with complaint
10. User notified of routing
```

---

## 💡 User Experience

### When Submitting Complaint:

1. **Select Location:** Click on map or use current location
2. **Fill Details:** Category, title, description
3. **Submit:** Click submit button
4. **Automatic Routing:** System routes to appropriate office
5. **Confirmation Modal:** Shows office details
   - Office name
   - Office type (PDO/Municipal/Ward)
   - Area covered
   - Contact information
6. **Track:** View office details in complaint tracking

### What Users See:

**Success Modal:**
```
✅ Complaint Submitted Successfully!

Your complaint has been automatically routed to:

Municipal Corporation - Central
Office Type: Municipal Corporation
Area: Central City Area
Address: Municipal Building, Central Zone
Phone: +91-1234567892
Email: municipal.central@civic.gov

Complaint ID: CMP1234567890
The office will review and process your complaint shortly.
```

---

## 🔧 Customization

### Adding New Offices

Edit `utils/officeRouter.js`:

```javascript
const officeJurisdictions = {
    pdo: [
        {
            name: 'Your PDO Office Name',
            area: 'Coverage Area',
            address: 'Full Address',
            phone: '+91-XXXXXXXXXX',
            email: 'email@civic.gov',
            coordinates: { lat: XX.XXXX, lng: XX.XXXX },
            radius: 10 // km
        }
    ],
    // Add more offices...
};
```

### Changing Routing Rules

Modify category mapping in `utils/officeRouter.js`:

```javascript
const categoryOfficeMapping = {
    'water_leakage': 'municipal',
    'drainage': 'municipal',
    'garbage': type === 'pdo' ? 'pdo' : 'municipal',
    'pothole': type === 'pdo' ? 'pdo' : 'ward_office',
    'streetlight': type === 'pdo' ? 'pdo' : 'ward_office'
};
```

---

## 📊 Benefits

### For Citizens:
- ✅ No need to know which office to contact
- ✅ Automatic routing to correct authority
- ✅ Faster complaint resolution
- ✅ Transparent office information
- ✅ Direct contact details provided

### For Offices:
- ✅ Receive only relevant complaints
- ✅ Complaints from their jurisdiction
- ✅ Reduced manual sorting
- ✅ Better workload distribution
- ✅ Improved efficiency

### For Administrators:
- ✅ Automated workflow
- ✅ Better tracking and analytics
- ✅ Reduced manual intervention
- ✅ Scalable system
- ✅ Easy to add new offices

---

## 🎨 UI Features

### Complaint Submission:
- Office routing happens automatically
- Success modal shows office details
- Contact information displayed
- Complaint ID provided

### Complaint Tracking:
- Office details shown in complaint view
- Office name, area, contact info
- Easy to contact responsible office
- Transparent routing information

---

## 🔍 Technical Details

### Files Modified:

1. **models/Complaint.js**
   - Added `assignedOffice` field
   - Added `officeDetails` object

2. **utils/officeRouter.js** (NEW)
   - Office jurisdiction definitions
   - Distance calculation
   - Routing algorithm
   - Office type determination

3. **controllers/complaintController.js**
   - Integrated office routing
   - Returns routing info in response

4. **public/js/submit-complaint.js**
   - Shows routing modal
   - Displays office details

5. **public/js/track-complaint.js**
   - Shows office info in complaint view

### Database Schema:

```javascript
{
    assignedOffice: 'pdo' | 'municipal' | 'ward_office',
    officeDetails: {
        name: String,
        address: String,
        phone: String,
        email: String,
        area: String
    }
}
```

---

## 🚀 Testing

### Test Scenarios:

1. **Urban Area Complaint:**
   - Submit complaint in city center
   - Should route to Municipal Corporation
   - Verify office details shown

2. **Rural Area Complaint:**
   - Submit complaint in village
   - Should route to PDO office
   - Verify correct PDO assigned

3. **Water Leakage:**
   - Any location
   - Should always route to Municipal
   - Category override working

4. **Pothole in City:**
   - Urban location
   - Should route to Ward Office
   - Location-based routing working

---

## 📞 Support

If you need to:
- Add new offices
- Change routing rules
- Modify coverage areas
- Update contact information

Edit the `utils/officeRouter.js` file and restart the server.

---

## ✨ Summary

Your Smart Civic Portal now features:
- ✅ Automatic office routing
- ✅ Location-based assignment
- ✅ Category-specific routing
- ✅ Transparent office information
- ✅ Direct contact details
- ✅ User-friendly experience

**Complaints are now automatically routed to the right PDO or Municipal office!**
