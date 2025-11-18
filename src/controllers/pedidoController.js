const { Order, Delivery, Client } = require('../models');
const { body, validationResult } = require('express-validator');

const validate = [
  body('clientId').isInt().withMessage('clientId deve ser inteiro'),
  body('orderDate').isISO8601().withMessage('orderDate deve ser data'),
  body('deliveryType').isIn(['normal','urgente']),
  body('distanceKm').isFloat({ gt: 0 }),
  body('weightKg').isFloat({ gt: 0 }),
  body('valuePerKm').isFloat({ gt: 0 }),
  body('valuePerKg').isFloat({ gt: 0 })
];

async function createOrder(req, res) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const {
      clientId, orderDate, deliveryType,
      distanceKm, weightKg, valuePerKm, valuePerKg
    } = req.body;

    // garante que o cliente exista
    const client = await Client.findByPk(clientId);
    if (!client) return res.status(404).json({ error: 'Cliente não encontrado' });

    // cria o pedido
    const order = await Order.create({
      clientId, orderDate, deliveryType,
      distanceKm, weightKg, valuePerKm, valuePerKg
    });

    // calcula a entrega e cria o registro
    const valorDistancia = Number(distanceKm) * Number(valuePerKm);
    const valorPeso = Number(weightKg) * Number(valuePerKg);
    const valorBase = valorDistancia + valorPeso;
    const acrescimo = (deliveryType === 'urgente') ? (0.20 * valorBase) : 0;
    let valorFinal = valorBase + acrescimo;

    let desconto = 0;
    if (valorFinal > 500) {
      desconto = 0.10 * valorFinal;
      valorFinal = valorFinal - desconto;
    }

    let taxaExtra = 0;
    if (Number(weightKg) > 50) {
      taxaExtra = 15.00;
      valorFinal = valorFinal + taxaExtra;
    }

    const delivery = await Delivery.create({
      orderId: order.id,
      valorDistancia: Number(valorDistancia.toFixed(2)),
      valorPeso: Number(valorPeso.toFixed(2)),
      acrescimo: Number(acrescimo.toFixed(2)),
      desconto: Number(desconto.toFixed(2)),
      taxaExtra: Number(taxaExtra.toFixed(2)),
      valorFinal: Number(valorFinal.toFixed(2)),
      status: 'calculado'
    });

    const result = await Order.findByPk(order.id, { include: [{ model: Delivery, as: 'delivery' }] });

    res.status(201).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

async function listOrders(req, res) {
  const orders = await Order.findAll({ include: [{ model: Delivery, as: 'delivery' }, { model: Client, as: 'client' }] });
  res.json(orders);
}

async function getOrder(req, res) {
  const order = await Order.findByPk(req.params.id, { include: [{ model: Delivery, as: 'delivery' }, { model: Client, as: 'client' }] });
  if (!order) return res.status(404).json({ error: 'Pedido não encontrado' });
  res.json(order);
}

module.exports = { validate, createOrder, listOrders, getOrder };