const { DataTypes, Model } = require('sequelize');

class Client extends Model {
  static initModel(sequelize) {
    Client.init({
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      fullName: {
        type: DataTypes.STRING,
        allowNull: false
      },
      cpf: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: false
      },
      email: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: { isEmail: true }
      },
      address_logradouro: { type: DataTypes.STRING, allowNull: false },
      address_numero: { type: DataTypes.STRING, allowNull: false },
      address_bairro: { type: DataTypes.STRING, allowNull: false },
      address_cidade: { type: DataTypes.STRING, allowNull: false },
      address_estado: { type: DataTypes.STRING, allowNull: false },
      address_cep: { type: DataTypes.STRING, allowNull: false }
    }, {
      sequelize,
      modelName: 'Client',
      tableName: 'clients',
      timestamps: true
    });
  }
}

module.exports = Client;