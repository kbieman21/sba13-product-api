const express = require('express');
require('dotenv').config();
const {connectDb} = require('./db/connection')
const productRoutes = require('./routes/productRoutes')
const morgan = require('morgan');

connectDb();

const PORT = 4000 || process.env.PORT;


const app = express();


//MIDDLEWARE
app.use(express.json());
app.use(morgan("dev"));


app.get('/', (req, res)=>{
    res.send('Welcome to our inventory app! Make yourself at home')
})

app.use('/api/products', productRoutes);



app.listen(PORT, ()=>{
    console.log(`Server successfully running at port: ${PORT}`);
    
})




