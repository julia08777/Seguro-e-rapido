const { DataTypes, Model } = require('sequelize');

class Delivery extends Model {
  static initModel(sequelize) {
    Delivery.init({
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      orderId: { type: DataTypes.INTEGER, allowNull: false, unique: true },
      valorDistancia: { type: DataTypes.FLOAT, allowNull: false },
      valorPeso: { type: DataTypes.FLOAT, allowNull: false },
      acrescimo: { type: DataTypes.FLOAT, allowNull: false },
      desconto: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
      taxaExtra: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
      valorFinal: { type: DataTypes.FLOAT, allowNull: false },
      status: {
        type: DataTypes.ENUM('calculado','em transito','entregue','cancelado'),
        allowNull: false,
        defaultValue: 'calculado'
      }
    }, {
      sequelize,
      modelName: 'Delivery',
      tableName: 'deliveries',
      timestamps: true
    });
  }
}

module.exports = Delivery;