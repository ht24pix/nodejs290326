'use strict'
const mongoose = require('mongoose')
const os = require('os')
const process = require('process')
const _SECONDS = 5000

//count connection
const countConnect = () => {
    const numberConnection = mongoose.connections.length
    console.log(`Number of connection: ${numberConnection}`)
}
//check overload
const checkOverload = () => {
    setInterval( ()=> {
        const numberConnection = mongoose.connections.length
        const numOfCores = os.cpus().length
        const memoryStatus = process.memoryUsage().rss
        //Example maximun number of connection based on number of core
        const maxConnection = numOfCores * 5

        console.log(`Active connection: ${numberConnection}`)
        console.log(`Memory Usage: ${memoryStatus / 1024 /1024} MB`)

        if(numberConnection > maxConnection) {
            console.log('Connection reach limit')
        }

    }, _SECONDS)
}

module.exports = {
    countConnect,
    checkOverload
}