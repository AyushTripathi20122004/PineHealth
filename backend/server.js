const dns = require('dns');

dns.setServers(['1.1.1.1', '8.8.8.8', '8.8.4.4']);

require('dotenv').config();

const connectDb = require('../backend/src/db/db');
const createAdmin = require('../backend/src/seed/createAdmin');
const app = require('../backend/src/app');

const startServer = async () => {
    try {
        await connectDb();
        await createAdmin();

        app.listen(3000, () => {
            console.log('Server connected successfully');
        });
    } catch (error) {
        console.error('Server startup failed:', error);
        process.exit(1);
    }
};

startServer();