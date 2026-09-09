import mongoose from 'mongoose'
import dns from 'dns'

// Fallback to Google DNS to fix querySrv ECONNREFUSED issues with local ISP DNS resolvers
try {
    dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (err) {
    // ignore if environment restricts custom DNS servers
}

const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URI,{
            dbName:'E-Commerce',
        })
        console.log('DB connected Successfully...!')
    } catch (error) {
        console.log('DB connection Failed', error)
        process.exit(1)
    }
}

export default connectDB;