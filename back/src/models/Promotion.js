const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');
const Product = require('./Product');

class Promotion extends Model {}

Promotion.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  produto_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'produtos', key: 'id' } },
  desconto_percentual: { type: DataTypes.DECIMAL(5,2), allowNull: false },
  ativo: { type: DataTypes.BOOLEAN, defaultValue: true },
  criado_em: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  atualizado_em: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, {
  sequelize,
  modelName: 'Promotion',
  tableName: 'promocoes',
  timestamps: false,
});

Promotion.belongsTo(Product, { foreignKey: 'produto_id', as: 'produto' });
Product.hasOne(Promotion, { foreignKey: 'produto_id', as: 'promocao' });

module.exports = Promotion;
