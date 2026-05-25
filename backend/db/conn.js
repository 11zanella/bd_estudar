const { Sequelize } = require('sequelize')
const db = new Sequelize('banco_teste67', 'root', 'senai', {
    host: 'localhost',
    dialect: 'mysql',
    port: 3306
})

module.exports = db