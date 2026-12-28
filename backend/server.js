const dns = require('dns');
// Set resolvers before loading the app, which may initiate MongoDB connection.
dns.setServers(['1.1.1.1', '8.8.8.8', '8.8.4.4']);

const app = require('../backend/src/app')

app.listen(3000,()=>{
    console.log('server connected successfully');
})
