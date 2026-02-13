
const express = require('express');
import express  from "express" ;
import dotenv from "dotenv"

dotenv.config({});

const PORT = process.env.PORT

const app = express();

app.listen(PORT , ()=>{
   console.log("server is listenign to your port ${PORT}" );
   
})