const { DataTypes, Model } = require('sequelize');

class Order extends Model {
  static initModel(sequelize) {
    Order.init({
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      clientId: { type: DataTypes.INTEGER, allowNull: false },
      orderDate: { type: DataTypes.DATEONLY, allowNull: false },
      deliveryType: { type: DataTypes.ENUM('normal','urgente'), allowNull: false },
      distanceKm: { type: DataTypes.FLOAT, allowNull: false },
      weightKg: { type: DataTypes.FLOAT, allowNull: false },
      valuePerKm: { type: DataTypes.FLOAT, allowNull: false },
      valuePerKg: { type: DataTypes.FLOAT, allowNull: false }
    }, {
      sequelize,
      modelName: 'Order',
      tableName: 'orders',
      timestamps: true
    });
  }
}

module.exports = Order;