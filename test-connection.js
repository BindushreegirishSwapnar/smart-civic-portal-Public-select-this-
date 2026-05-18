const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

console.log('🔍 Testing MongoDB Connection...\n');
console.log('URI:', process.env.MONGODB_URI.replace(/:[^:@]+@/, ':****@'));
console.log('\nConnecting...\n');

mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000
})
.then(() => {
    console.log('✅ SUCCESS! MongoDB Connected!');
    console.log('📊 Database:', mongoose.connection.name);
    console.log('🌐 Host:', mongoose.connection.host);
    console.log('\n✅ Your application is ready to work!\n');
    process.exit(0);
})
.catch((error) => {
    console.log('❌ CONNECTION FAILED!');
    console.log('Error:', error.message);
    console.log('\n🔧 TROUBLESHOOTING:');
    console.log('1. Check internet connection');
    console.log('2. Verify MongoDB Atlas IP whitelist (0.0.0.0/0)');
    console.log('3. Check username/password in .env file');
    console.log('4. Make sure cluster is running in MongoDB Atlas\n');
    process.exit(1);
});