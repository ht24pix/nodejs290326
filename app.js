const compression = require('compression');
const express = require('express');
const app = express();
const {default: helmet} = require('helmet');
const morgan = require('morgan');

//init middleware
app.use(morgan('dev'))
app.use(helmet())
app.use(compression)

//init models
require('./dbs/init.mongodb')
const { checkOverload } = require('./helpers/check.connect')
checkOverload()

//init routes
app.get('/', (req, res,next) => {
  return res.status(200).json({
    message: 'Welcome to NodeJS App 290326'
})
})

module.exports = app;