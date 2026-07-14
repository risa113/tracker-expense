const Transaction = require('../models/Transaction');
const mongoose = require('mongoose');

// Get all transactions for the user
const getAllTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({ user: req.userId }).sort({
      date: -1
    });

    res.status(200).json({
      transactions,
      total: transactions.length
    });
  } catch (error) {
    next(error);
  }
};

// Create a new transaction
const createTransaction = async (req, res, next) => {
  try {
    const { title, amount, type, category, date, description } = req.body;

    // Validation
    if (!title || !amount || !type || !category || !date) {
      return res.status(400).json({ message: 'All required fields must be filled' });
    }

    if (amount <= 0) {
      return res.status(400).json({ message: 'Amount must be greater than zero' });
    }

    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({ message: 'Invalid transaction type' });
    }

    const validCategories = [
      'Salary',
      'Freelance',
      'Food',
      'Travel',
      'Shopping',
      'Bills',
      'Education',
      'Health',
      'Entertainment',
      'Other'
    ];

    if (!validCategories.includes(category)) {
      return res.status(400).json({ message: 'Invalid category' });
    }

    // Create transaction
    const transaction = await Transaction.create({
      user: req.userId,
      title,
      amount,
      type,
      category,
      date,
      description: description || ''
    });

    res.status(201).json({
      message: 'Transaction created successfully',
      transaction
    });
  } catch (error) {
    next(error);
  }
};

// Update a transaction
const updateTransaction = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, amount, type, category, date, description } = req.body;

    // Validate ID format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid transaction ID' });
    }

    // Validation
    if (!title || !amount || !type || !category || !date) {
      return res.status(400).json({ message: 'All required fields must be filled' });
    }

    if (amount <= 0) {
      return res.status(400).json({ message: 'Amount must be greater than zero' });
    }

    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({ message: 'Invalid transaction type' });
    }

    const validCategories = [
      'Salary',
      'Freelance',
      'Food',
      'Travel',
      'Shopping',
      'Bills',
      'Education',
      'Health',
      'Entertainment',
      'Other'
    ];

    if (!validCategories.includes(category)) {
      return res.status(400).json({ message: 'Invalid category' });
    }

    // Find transaction
    const transaction = await Transaction.findById(id);
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    // Check ownership
    if (transaction.user.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this transaction' });
    }

    // Update transaction
    const updatedTransaction = await Transaction.findByIdAndUpdate(
      id,
      { title, amount, type, category, date, description: description || '' },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: 'Transaction updated successfully',
      transaction: updatedTransaction
    });
  } catch (error) {
    next(error);
  }
};

// Delete a transaction
const deleteTransaction = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate ID format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid transaction ID' });
    }

    // Find transaction
    const transaction = await Transaction.findById(id);
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    // Check ownership
    if (transaction.user.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this transaction' });
    }

    // Delete transaction
    await Transaction.findByIdAndDelete(id);

    res.status(200).json({
      message: 'Transaction deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction
};
