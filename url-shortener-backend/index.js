const express = require('express');
const app = express();
const urlRoutes = require('./routes/urlRoutes');
const cors = require("cors");
app.use(cors());

app.use(express.json());

app.use("/url",urlRoutes);


const Port = 5000;
app.listen(Port,()=>{
    console.log(`Server is running on port ${Port}`);
})