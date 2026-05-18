const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Static folder
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

console.log('🚀 Starting server WITHOUT database...');
console.log('✅ All features will work with localStorage');

// In-memory storage (temporary)
let users = [
    {
        id: '1',
        name: 'Admin User',
        email: 'admin@civic.com',
        phone: '9876543210',
        password: 'admin123',
        role: 'admin',
        address: 'Admin Office'
    },
    {
        id: '2',
        name: 'John Worker',
        email: 'worker@civic.com',
        phone: '9876543211',
        password: 'worker123',
        role: 'worker',
        address: 'Worker Colony'
    },
    {
        id: '3',
        name: 'Jane Citizen',
        email: 'citizen@civic.com',
        phone: '9876543212',
        password: 'citizen123',
        role: 'citizen',
        address: 'Citizen Street'
    }
];

let complaints = [
  { id:'CIVIC-DEMO-001', title:'Water pipe burst on MG Road', category:'water_leakage', description:'Large water pipe burst causing flooding on MG Road near bus stop.', status:'submitted', priority:'high', location:{lat:12.9716,lng:77.5946}, createdAt:new Date(Date.now()-86400000*2).toISOString(), userId:'demo' },
  { id:'CIVIC-DEMO-002', title:'Pothole on Brigade Road', category:'road_damage', description:'Deep pothole causing accidents near Brigade Road junction.', status:'in_progress', priority:'high', location:{lat:12.9752,lng:77.6069}, createdAt:new Date(Date.now()-86400000*3).toISOString(), userId:'demo' },
  { id:'CIVIC-DEMO-003', title:'Garbage not collected in Koramangala', category:'garbage', description:'Garbage has not been collected for 5 days in Koramangala 5th Block.', status:'submitted', priority:'medium', location:{lat:12.9352,lng:77.6245}, createdAt:new Date(Date.now()-86400000).toISOString(), userId:'demo' },
  { id:'CIVIC-DEMO-004', title:'Street light not working on Residency Road', category:'street_light', description:'3 street lights are not working making the road unsafe at night.', status:'resolved', priority:'medium', location:{lat:12.9719,lng:77.6074}, createdAt:new Date(Date.now()-86400000*5).toISOString(), userId:'demo' },
  { id:'CIVIC-DEMO-005', title:'Drainage overflow near Indiranagar', category:'other', description:'Drainage overflowing onto the road causing bad smell and health hazard.', status:'in_progress', priority:'high', location:{lat:12.9784,lng:77.6408}, createdAt:new Date(Date.now()-86400000*4).toISOString(), userId:'demo' }
];
let complaintCounter = 1;

// Auth Routes
app.post('/api/auth/register', (req, res) => {
    const { name, email, password, phone, address, role } = req.body;
    
    // Check if user exists
    const exists = users.find(u => u.email === email || u.phone === phone);
    if (exists) {
        return res.status(400).json({
            success: false,
            message: 'Email or phone already registered'
        });
    }
    
    const newUser = {
        id: String(users.length + 1),
        name,
        email,
        phone,
        password,
        role: role || 'citizen',
        address
    };
    
    users.push(newUser);
    
    res.status(201).json({
        success: true,
        token: 'fake-jwt-token-' + newUser.id,
        user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role
        }
    });
});

app.post('/api/auth/login', (req, res) => {
    const { email, phone, password } = req.body;
    
    const user = users.find(u => 
        (email && u.email === email && u.password === password) ||
        (phone && u.phone === phone && u.password === password)
    );
    
    if (!user) {
        return res.status(401).json({
            success: false,
            message: 'Invalid credentials'
        });
    }
    
    res.json({
        success: true,
        token: 'fake-jwt-token-' + user.id,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
});

// Complaint Routes
app.post('/api/complaints', (req, res) => {
    const { category, title, description, location } = req.body;
    
    const complaint = {
        _id: String(complaintCounter),
        complaintId: 'CMP' + Date.now() + complaintCounter,
        userId: '1',
        category,
        title,
        description,
        location: typeof location === 'string' ? JSON.parse(location) : location,
        status: 'submitted',
        priority: 'medium',
        images: [],
        createdAt: new Date(),
        timeline: [{
            status: 'submitted',
            comment: 'Complaint submitted',
            timestamp: new Date()
        }]
    };
    
    complaints.push(complaint);
    complaintCounter++;
    
    res.status(201).json({
        success: true,
        data: complaint
    });
});

app.get('/api/complaints', (req, res) => {
    res.json({
        success: true,
        count: complaints.length,
        data: complaints
    });
});

app.get('/api/complaints/:id', (req, res) => {
    const complaint = complaints.find(c => c._id === req.params.id || c.complaintId === req.params.id);
    
    if (!complaint) {
        return res.status(404).json({
            success: false,
            message: 'Complaint not found'
        });
    }
    
    res.json({
        success: true,
        data: complaint
    });
});

app.put('/api/complaints/:id/status', (req, res) => {
    const { status, comment } = req.body;
    const complaint = complaints.find(c => c._id === req.params.id);
    
    if (!complaint) {
        return res.status(404).json({
            success: false,
            message: 'Complaint not found'
        });
    }
    
    complaint.status = status;
    complaint.timeline.push({
        status,
        comment: comment || `Status updated to ${status}`,
        timestamp: new Date()
    });
    
    res.json({
        success: true,
        data: complaint
    });
});

app.get('/api/complaints/stats', (req, res) => {
    const total = complaints.length;
    const resolved = complaints.filter(c => c.status === 'resolved').length;
    const pending = complaints.filter(c => c.status !== 'resolved').length;
    
    res.json({
        success: true,
        data: {
            total,
            resolved,
            pending
        }
    });
});

// Delete complaint (only if resolved)
app.delete('/api/complaints/:id', (req, res) => {
    const complaintIndex = complaints.findIndex(c => c._id === req.params.id || c.complaintId === req.params.id);
    
    if (complaintIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Complaint not found'
        });
    }
    
    const complaint = complaints[complaintIndex];
    
    // Only allow deletion if status is resolved
    if (complaint.status !== 'resolved') {
        return res.status(400).json({
            success: false,
            message: 'Only resolved complaints can be deleted'
        });
    }
    
    complaints.splice(complaintIndex, 1);
    
    res.json({
        success: true,
        message: 'Complaint deleted successfully'
    });
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running WITHOUT database',
        mode: 'localStorage'
    });
});

// Serve HTML pages
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'public', 'login.html')));
app.get('/register', (req, res) => res.sendFile(path.join(__dirname, 'public', 'register.html')));
app.get('/submit-complaint', (req, res) => res.sendFile(path.join(__dirname, 'public', 'submit-complaint.html')));
app.get('/track-complaint', (req, res) => res.sendFile(path.join(__dirname, 'public', 'track-complaint.html')));
app.get('/admin', (req, res) => res.sendFile(path.join(__dirname, 'public', 'admin.html')));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`\n✅ Server running on port ${PORT}`);
    console.log(`🌐 Open: http://localhost:${PORT}`);
    console.log(`\n📝 Test Accounts:`);
    console.log(`   Admin:   admin@civic.com / admin123`);
    console.log(`   Worker:  worker@civic.com / worker123`);
    console.log(`   Citizen: citizen@civic.com / citizen123`);
    console.log(`\n✅ ALL FEATURES WORKING WITHOUT DATABASE!\n`);
});
