const express = require('express');
const app = express();
const bookRoute=require('./Routes/bookRoute');
const bookModels=require('./models/bookModel');
const db=require('./utils/db.connection');
const cors=require('cors');
app.use(cors());
app.use(express.json());
app.use('/books',bookRoute);

db.sync({alter:true}).then(()=>{
    const port = 4000;
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})

}).catch((error)=>{
console.log(error);
})
