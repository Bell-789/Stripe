import * as paymenmDAO from "../dataAccess/paymentDAO.js";

import { AppError } from "../utils/appError.js";

const createPayment = async (req, res) => {
  const { amount, currency } = req.body;
  if (!amount || amount <= 0) {
    throw new AppError("EL MONTO DEBE SER MAYOR A 0", 400);
  }

  const payment = await paymenmDAO.createPayment(amount, currency);

  res.json({
    paymentLink: `http://localhost:3000/payment.html?paymentid=${payment._id}`,
  });
};

const processPayment = async (req, res) => {
  const payment = await paymenmDAO.updatePaymentStatus(
    req.params.id,
    "completed"
  );
  if (!payment) {
    throw new AppError("No se encontro el pago", 400);
  }
  res.json({ message: "pago procesado" });
};

const getPayment = async (req, res) => {
  const payment = await paymenmDAO.getPaymentById(req.params.id);
  if (!payment) {
    throw new AppError("No se encontro el pago", 400);
  }
  res.json(payment);
};

export { createPayment, getPayment, processPayment };
