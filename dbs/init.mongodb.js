'use strict'
const mongoose = require('mongoose')
const { countConnect } = require('../helpers/check.connect')
const connectString = `mongodb://localhost:27017/shopDev`

class DataBase {
    constructor() {
        this.connect()
    }
    connect(tyep = 'mongodb') {
        if (1 === 1) {
            mongoose.set('debug', true)
            mongoose.set('debug', {color: true})
        }
        mongoose.connect (connectString).then(_=> {
            console.log('Connected to MongoDB', countConnect())
        })
            .catch(err=>console.log('Error connecting to MongoDB', err))
    }
    static getInstance() { 
        if (!DataBase.instance) {
            DataBase.instance = new DataBase()
        }
        return DataBase.instance
    }
}
const mongoDB = DataBase.getInstance()
module.exports = mongoose