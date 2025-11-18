const { Client } = require('../models');

async function createClient(req, res) {
  try {
    const data = req.body;
    const client = await Client.create({
      fullName: data.fullName,
      cpf: data.cpf,
      phone: data.phone,
      email: data.email,
      address_logradouro: data.address.logradouro,
      address_numero: data.address.numero,
      address_bairro: data.address.bairro,
      address_cidade: data.address.cidade,
      address_estado: data.address.estado,
      address_cep: data.address.cep
    });
    res.status(201).json(client);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
}

async function listClients(req, res) {
  const clients = await Client.findAll();
  res.json(clients);
}

async function getClient(req, res) {
  const id = req.params.id;
  const client = await Client.findByPk(id);
  if (!client) return res.status(404).json({ error: 'Cliente não encontrado' });
  res.json(client);
}

module.exports = { createClient, listClients, getClient };