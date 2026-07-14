import React, { useState, useEffect } from 'react';
import { getTransactions, createTransaction, updateTransaction, deleteTransaction } from '../services/api';
import { useAuth } from '../context/AuthContext';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import TransactionStats from '../components/TransactionStats';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingData, setEditingData] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch transactions on mount
  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const response = await getTransactions();
      setTransactions(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch transactions');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTransaction = async (data) => {
    try {
      const response = await createTransaction(data);
      setTransactions([response.data, ...transactions]);
      setShowForm(false);
      setError('');
    } catch (err) {
      setError('Failed to add transaction');
      console.error(err);
    }
  };

  const handleUpdateTransaction = async (id, data) => {
    try {
      const response = await updateTransaction(id, data);
      setTransactions(
        transactions.map((t) => (t.id === id ? response.data : t))
      );
      setEditingId(null);
      setEditingData(null);
      setError('');
    } catch (err) {
      setError('Failed to update transaction');
      console.error(err);
    }
  };

  const handleDeleteTransaction = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await deleteTransaction(id);
        setTransactions(transactions.filter((t) => t.id !== id));
        setError('');
      } catch (err) {
        setError('Failed to delete transaction');
        console.error(err);
      }
    }
  };

  const startEdit = (transaction) => {
    setEditingId(transaction.id);
    setEditingData(transaction);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingData(null);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        Loading your transactions...
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Hi {user?.name}, manage your expenses here</p>
        </div>
        <button
          className="btn btn-success"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Expense'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {transactions.length > 0 && <TransactionStats transactions={transactions} />}

      {showForm && (
        <TransactionForm
          onSubmit={handleAddTransaction}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editingId && editingData && (
        <TransactionForm
          data={editingData}
          onSubmit={(data) => handleUpdateTransaction(editingId, data)}
          onCancel={cancelEdit}
          isEditing
        />
      )}

      {transactions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📊</div>
          <h3>No transactions yet</h3>
          <p>Start tracking your expenses by adding your first transaction</p>
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            Add First Expense
          </button>
        </div>
      ) : (
        <TransactionList
          transactions={transactions}
          onEdit={startEdit}
          onDelete={handleDeleteTransaction}
        />
      )}
    </div>
  );
};

export default Dashboard;
