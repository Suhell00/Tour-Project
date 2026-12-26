const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './config.env' });

const app = require('./app');

const DB = process.env.DATABASE.replace('<PASSWORD>', process.env.DATABASE_PASSWORD);

mongoose
  .connect(DB, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('DB connection successful!'))

const port = process.env.PORT || 8000;
const server = app.listen(port, () => {
  console.log(`App running on port ${port}...`);
});

process.on('unhandledRejection' , err =>{
  console.log(err.name , err.message);
  console.log('UNHANDLED REJECTION! 🔥 SHUTING DOWN');
  server.close(()=>{
  process.exit();
  });
})
// server.close() dont let in any data into server
//process.exit used to shutting down for this data that coming with error DB