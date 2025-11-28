const sequelize = require('../config/database');
const User = require('./User');
const Product = require('./Product');
const Promotion = require('./Promotion');

module.exports = { sequelize, User, Product, Promotion };
