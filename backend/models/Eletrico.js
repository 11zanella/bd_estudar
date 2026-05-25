const { DataTypes } = require('sequelize')
const db = require('../db/conn')
const Eletrico = db.define('eletrico', {
    codeletrico: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nome: {
        type: DataTypes.STRING(100),
        allowNull: false
    },

    marca: {
        type: DataTypes.STRING(100),
        allowNull: false
    },

    tipo: {
        type: DataTypes.STRING(100),
        allowNull: false
    },

    ano: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    precoCusto: {
        type: DataTypes.FLOAT,
        allowNull: false
    },

    precoFinal: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

   },{
    timestamps: true
})

module.exports = Eletrico