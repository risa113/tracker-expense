const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required']
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      validate: {
        validator: function (value) {
          return value > 0;
        },
        message: 'Amount must be greater than zero'
      }
    },
    type: {
      type: String,
      enum: ['income', 'expense'],
      required: [true, 'Transaction type is required']
    },
    category: {
      type: String,
      enum: [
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
      ],
      required: [true, 'Category is required']
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
      default: Date.now
    },
    description: {
      type: String,
      default: '',
      maxlength: 500
    }
  },
  { timestamps: true }
);

// Index for faster queries
transactionSchema.index({ user: 1, date: -1 });

module.exports = mongoose.model('Transaction', transactionSchema);
