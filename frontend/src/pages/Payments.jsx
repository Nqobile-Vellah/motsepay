import { useState } from 'react';
import { FiFilter, FiDownload, FiSearch, FiCreditCard, FiFileText, FiEye, FiPlus, FiRepeat, FiCheckCircle, FiDollarSign, FiClock, FiArrowRight } from 'react-icons/fi';
import { FaWallet } from 'react-icons/fa';

export default function Payments() {
  const [activeTab, setActiveTab] = useState('make-payment'); // 'make-payment', 'history', 'plans'
  const [paymentAmount, setPaymentAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [filter, setFilter] = useState('all');

  // Mock data based on your rates payslip format - PRESERVED FOR PRESENTATION
  const mockPayments = [
    { 
      id: 1, 
      date: '04-08-2026', 
      document: 'PYMT00000945040', 
      type: 'PAYMENT', 
      amount: 'P 3,500.00', 
      balance: 'P 0.00' 
    },
    { 
      id: 2, 
      date: '01-08-2026', 
      document: 'BILL00000945039', 
      type: 'BILL', 
      amount: 'P 2,800.00', 
      balance: 'P 3,500.00' 
    },
    { 
      id: 3, 
      date: '15-07-2026', 
      document: 'PYMT00000945038', 
      type: 'PAYMENT', 
      amount: 'P 2,800.00', 
      balance: 'P 6,300.00' 
    },
    { 
      id: 4, 
      date: '01-07-2026', 
      document: 'BILL00000945037', 
      type: 'BILL', 
      amount: 'P 2,800.00', 
      balance: 'P 9,100.00' 
    },
    { 
      id: 5, 
      date: '20-06-2026', 
      document: 'PNLT00000945036', 
      type: 'PENALTY', 
      amount: 'P 140.00', 
      balance: 'P 11,900.00' 
    },
    { 
      id: 6, 
      date: '15-06-2026', 
      document: 'PYMT00000945035', 
      type: 'PAYMENT', 
      amount: 'P 3,000.00', 
      balance: 'P 11,760.00' 
    },
    { 
      id: 7, 
      date: '01-06-2026', 
      document: 'BILL00000945034', 
      type: 'BILL', 
      amount: 'P 2,800.00', 
      balance: 'P 14,760.00' 
    },
    { 
      id: 8, 
      date: '25-05-2026', 
      document: 'MISC00000945033', 
      type: 'MISC C', 
      amount: 'P 500.00', 
      balance: 'P 17,560.00' 
    },
  ];

  // Payment Plans data
  const mockPaymentPlans = [
    {
      id: 1,
      name: 'Monthly Installments',
      description: 'Split your rates into monthly payments',
      amount: 'P 2,800.00/month',
      status: 'active',
      nextPayment: '01-09-2026',
      progress: 75
    },
    {
      id: 2,
      name: 'Quarterly Plan',
      description: 'Pay every 3 months',
      amount: 'P 8,400.00/quarter',
      status: 'inactive',
      nextPayment: 'N/A',
      progress: 0
    }
  ];

  const typeColors = {
    'PAYMENT': 'bg-green-500/10 text-green-500',
    'BILL': 'bg-blue-500/10 text-blue-500',
    'PENALTY': 'bg-red-500/10 text-red-500',
    'MISC C': 'bg-purple-500/10 text-purple-500',
  };

  const typeDescriptions = {
    'PAYMENT': 'Payment made',
    'BILL': 'Regular rates bill',
    'PENALTY': 'Late payment penalty',
    'MISC C': 'Miscellaneous charge',
  };

  const planStatusColors = {
    'active': 'bg-green-500/10 text-green-500',
    'inactive': 'bg-gray-500/10 text-gray-500',
    'pending': 'bg-yellow-500/10 text-yellow-500'
  };

  const filteredPayments = filter === 'all' 
    ? mockPayments 
    : mockPayments.filter(payment => payment.type === filter || 
        (filter === 'payment' && payment.type === 'PAYMENT') ||
        (filter === 'bill' && payment.type === 'BILL') ||
        (filter === 'penalty' && payment.type === 'PENALTY') ||
        (filter === 'misc' && payment.type === 'MISC C'));

  const calculateStats = () => {
    const totalPaid = mockPayments
      .filter(p => p.type === 'PAYMENT')
      .reduce((sum, p) => sum + parseFloat(p.amount.replace(/[^\d.]/g, '')), 0);
    
    const totalBilled = mockPayments
      .filter(p => p.type === 'BILL')
      .reduce((sum, p) => sum + parseFloat(p.amount.replace(/[^\d.]/g, '')), 0);
    
    const totalPenalties = mockPayments
      .filter(p => p.type === 'PENALTY')
      .reduce((sum, p) => sum + parseFloat(p.amount.replace(/[^\d.]/g, '')), 0);
    
    const currentBalance = parseFloat(mockPayments[0]?.balance.replace(/[^\d.]/g, '') || 0);
    
    return {
      totalPaid: `P ${totalPaid.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`,
      totalBilled: `P ${totalBilled.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`,
      totalPenalties: `P ${totalPenalties.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`,
      currentBalance: `P ${currentBalance.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`,
    };
  };

  const stats = calculateStats();

  const paymentMethods = [
    { id: 'visa', name: 'Visa Card', icon: 'VC', color: 'bg-blue-500/10 text-blue-500' },
    { id: 'mastercard', name: 'Mastercard', icon: 'MC', color: 'bg-red-500/10 text-red-500' },
    { id: 'mobile', name: 'Mobile Money', icon: 'MM', color: 'bg-green-500/10 text-green-500' },
    { id: 'bank', name: 'Bank Transfer', icon: 'BT', color: 'bg-purple-500/10 text-purple-500' },
  ];

  const handleMakePayment = () => {
    if (!paymentAmount || !selectedMethod) {
      alert('Please enter amount and select payment method');
      return;
    }

    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setActiveTab('history');
      setPaymentAmount('');
      setSelectedMethod('');
      alert(`Payment of P ${parseFloat(paymentAmount).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} processed successfully!`);
    }, 2000);
  };

  return (
    <div className="px-4 py-6 md:px-6 md:py-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-white">Payments</h1>
        <p className="text-gray-400 mt-1">Manage Your Rates Payments</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-border mb-6">
        <button
          onClick={() => setActiveTab('make-payment')}
          className={`px-6 py-3 font-medium transition-colors ${
            activeTab === 'make-payment'
              ? 'text-white border-b-2 border-primary'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <div className="flex items-center gap-2">
            <FiCreditCard size={16} />
            Make Payment
          </div>
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-6 py-3 font-medium transition-colors ${
            activeTab === 'history'
              ? 'text-white border-b-2 border-primary'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <div className="flex items-center gap-2">
            <FiFileText size={16} />
            Payment History
          </div>
        </button>
        <button
          onClick={() => setActiveTab('plans')}
          className={`px-6 py-3 font-medium transition-colors ${
            activeTab === 'plans'
              ? 'text-white border-b-2 border-primary'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <div className="flex items-center gap-2">
            <FiRepeat size={16} />
            Payment Plans
          </div>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="space-y-6">
        {activeTab === 'make-payment' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Payment Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Payment Amount */}
              <div className="bg-surface rounded-xl p-6 border border-border">
                <h2 className="text-lg font-semibold text-white mb-4">Payment Amount</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Enter Amount (P)</label>
                    <input
                      type="text"
                      placeholder="0.00"
                      value={paymentAmount}
                      onChange={(e) => setPaymentAmount(e.target.value.replace(/[^\d.]/g, ''))}
                      className="w-full px-4 py-3 text-2xl bg-white/5 border border-border rounded-lg focus:outline-none focus:border-primary text-white placeholder-gray-500"
                    />
                  </div>
                  
                  {/* Quick Amount Buttons */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['500.00', '1,000.00', '2,800.00', '5,000.00'].map((amount) => (
                      <button
                        key={amount}
                        onClick={() => setPaymentAmount(amount.replace(/,/g, ''))}
                        className="py-2 bg-white/5 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                      >
                        P {amount}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="bg-surface rounded-xl p-6 border border-border">
                <h2 className="text-lg font-semibold text-white mb-4">Select Payment Method</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`p-4 rounded-lg border transition-all ${
                        selectedMethod === method.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border bg-white/5 hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${method.color}`}>
                          <span className="font-bold">{method.icon}</span>
                        </div>
                        <span className="text-white font-medium">{method.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Payment Summary */}
            <div className="space-y-6">
              <div className="bg-surface rounded-xl p-6 border border-border">
                <h2 className="text-lg font-semibold text-white mb-4">Payment Summary</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Amount</span>
                    <span className="text-white">
                      {paymentAmount ? `P ${parseFloat(paymentAmount).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}` : 'P 0.00'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Processing Fee</span>
                    <span className="text-white">P 0.00</span>
                  </div>
                  <div className="border-t border-border pt-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Total</span>
                      <span className="text-white text-lg font-bold">
                        {paymentAmount ? `P ${parseFloat(paymentAmount).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}` : 'P 0.00'}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleMakePayment}
                  disabled={!paymentAmount || !selectedMethod || isProcessing}
                  className="w-full mt-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Processing...
                    </div>
                  ) : (
                    `Pay ${paymentAmount ? `P ${parseFloat(paymentAmount).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}` : ''}`
                  )}
                </button>

                <p className="text-center text-gray-400 text-sm mt-4">
                  Secure payment • Encrypted transaction
                </p>
              </div>

              {/* Quick Stats */}
              <div className="bg-surface rounded-xl p-6 border border-border">
                <h3 className="text-white font-medium mb-4">Your Account</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Current Balance</span>
                    <span className="text-white font-medium">{stats.currentBalance}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Next Due Date</span>
                    <span className="text-white font-medium">01-09-2026</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Days Remaining</span>
                    <span className="text-yellow-500 font-medium">15 days</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <>
            {/* Payment Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-surface rounded-xl p-6 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Current Balance</p>
                    <p className="text-2xl font-bold text-white mt-1">{stats.currentBalance}</p>
                  </div>
                  <FaWallet className="text-primary text-xl" />
                </div>
              </div>

              <div className="bg-surface rounded-xl p-6 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Total Paid</p>
                    <p className="text-2xl font-bold text-white mt-1">{stats.totalPaid}</p>
                  </div>
                  <FiCreditCard className="text-green-500 text-xl" />
                </div>
              </div>

              <div className="bg-surface rounded-xl p-6 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Total Billed</p>
                    <p className="text-2xl font-bold text-white mt-1">{stats.totalBilled}</p>
                  </div>
                  <FiFileText className="text-blue-500 text-xl" />
                </div>
              </div>

              <div className="bg-surface rounded-xl p-6 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Penalties</p>
                    <p className="text-2xl font-bold text-white mt-1">{stats.totalPenalties}</p>
                  </div>
                  <FiFileText className="text-red-500 text-xl" />
                </div>
              </div>
            </div>

            {/* Table Section */}
            <div className="bg-surface rounded-xl border border-border overflow-hidden">
              {/* Table Header - Controls */}
              <div className="p-6 border-b border-border">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <h2 className="text-lg font-semibold text-white">Payment Transactions</h2>
                  
                  <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    {/* Search */}
                    <div className="relative flex-1 sm:flex-initial">
                      <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                      <input
                        type="text"
                        placeholder="Search"
                        className="w-full pl-10 pr-4 py-2 bg-white/5 border border-border rounded-lg focus:outline-none focus:border-primary text-white placeholder-gray-500"
                      />
                    </div>

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap gap-2">
                      {[
                        { key: 'all', label: 'All' },
                        { key: 'payment', label: 'Payments' },
                        { key: 'bill', label: 'Bills' },
                        { key: 'penalty', label: 'Penalties' },
                        { key: 'misc', label: 'Misc C' }
                      ].map(({ key, label }) => (
                        <button
                          key={key}
                          onClick={() => setFilter(key)}
                          className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                            filter === key
                              ? 'bg-primary text-white'
                              : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    {/* Export Button */}
                    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors">
                      <FiDownload size={16} />
                      Export
                    </button>
                  </div>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-4 px-6 text-gray-400 font-medium text-sm">Date</th>
                      <th className="text-left py-4 px-6 text-gray-400 font-medium text-sm">Document</th>
                      <th className="text-left py-4 px-6 text-gray-400 font-medium text-sm">Type</th>
                      <th className="text-left py-4 px-6 text-gray-400 font-medium text-sm">Amount</th>
                      <th className="text-left py-4 px-6 text-gray-400 font-medium text-sm">Running Balance</th>
                      <th className="text-left py-4 px-6 text-gray-400 font-medium text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPayments.map((payment) => (
                      <tr 
                        key={payment.id} 
                        className="border-b border-border hover:bg-white/5 transition-colors group"
                      >
                        <td className="py-4 px-6">
                          <span className="text-white font-medium">{payment.date}</span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <FiFileText className="text-gray-500" size={14} />
                            <span className="text-gray-300 font-mono text-sm">{payment.document}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex flex-col gap-1">
                            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${typeColors[payment.type]}`}>
                              <span>{payment.type}</span>
                            </div>
                            <span className="text-xs text-gray-500">{typeDescriptions[payment.type]}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`font-medium ${
                            payment.type === 'PAYMENT' ? 'text-green-500' : 'text-white'
                          }`}>
                            {payment.amount}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="text-white font-medium">{payment.balance}</span>
                        </td>
                        <td className="py-4 px-6">
                          <button className="text-gray-400 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                            <FiEye size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Table Footer */}
              <div className="p-4 border-t border-border">
                <div className="flex justify-between items-center text-gray-400 text-sm">
                  <div>Showing {filteredPayments.length} of {mockPayments.length} transactions</div>
                  <div className="flex gap-4">
                    <button className="hover:text-white transition-colors">Previous</button>
                    <button className="hover:text-white transition-colors">Next</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-surface rounded-xl p-6 border border-border">
                <h3 className="text-white font-medium mb-3">Payment Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Total Transactions</span>
                    <span className="text-white font-medium">{mockPayments.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Payment Count</span>
                    <span className="text-white font-medium">{mockPayments.filter(p => p.type === 'PAYMENT').length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">On-time Rate</span>
                    <span className="text-green-500 font-medium">
                      {Math.round((mockPayments.filter(p => p.type === 'PAYMENT').length / 
                                  mockPayments.filter(p => p.type === 'BILL').length) * 100)}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-surface rounded-xl p-6 border border-border">
                <h3 className="text-white font-medium mb-3">Balance History</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Highest Balance</span>
                    <span className="text-white font-medium">P 17,560.00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Lowest Balance</span>
                    <span className="text-white font-medium">P 0.00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Avg Payment</span>
                    <span className="text-white font-medium">P 3,100.00</span>
                  </div>
                </div>
              </div>

              <div className="bg-surface rounded-xl p-6 border border-border">
                <h3 className="text-white font-medium mb-3">Next Bill</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Expected Date</span>
                    <span className="text-white font-medium">01-09-2026</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Estimated Amount</span>
                    <span className="text-white font-medium">P 2,800.00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Days Until Due</span>
                    <span className="text-yellow-500 font-medium">15 days</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'plans' && (
          <>
            {/* Payment Plans Header */}
            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-white mb-2">Payment Plans</h2>
                  <p className="text-gray-400">Set up automatic payment schedules to never miss a payment</p>
                </div>
                <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                  <FiPlus className="inline-block mr-2" /> Create New Plan
                </button>
              </div>

              {/* Active Plans */}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-white mb-4">Active Plans</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mockPaymentPlans.filter(plan => plan.status === 'active').map((plan) => (
                    <div key={plan.id} className="bg-surface/50 rounded-lg p-4 border border-border">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="text-white font-medium">{plan.name}</h4>
                          <p className="text-gray-400 text-sm mt-1">{plan.description}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${planStatusColors[plan.status]}`}>
                          {plan.status}
                        </span>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Amount</span>
                          <span className="text-white font-medium">{plan.amount}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Next Payment</span>
                          <span className="text-white font-medium">{plan.nextPayment}</span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Progress</span>
                            <span className="text-white">{plan.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-primary rounded-full h-2" 
                              style={{ width: `${plan.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 mt-4">
                        <button className="flex-1 py-2 bg-white/5 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors">
                          Edit Plan
                        </button>
                        <button className="flex-1 py-2 bg-red-500/10 text-red-400 hover:text-red-300 rounded-lg hover:bg-red-500/20 transition-colors">
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Create New Plan Options */}
              <div>
                <h3 className="text-lg font-medium text-white mb-4">Create New Payment Plan</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-surface/50 rounded-lg p-4 border border-border">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <FiCheckCircle className="text-primary" size={20} />
                    </div>
                    <h4 className="text-white font-medium mb-2">Monthly Plan</h4>
                    <p className="text-gray-400 text-sm mb-4">Pay your rates in equal monthly installments</p>
                    <button className="w-full py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                      Set Up Monthly
                    </button>
                  </div>
                  
                  <div className="bg-surface/50 rounded-lg p-4 border border-border">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <FiDollarSign className="text-primary" size={20} />
                    </div>
                    <h4 className="text-white font-medium mb-2">Quarterly Plan</h4>
                    <p className="text-gray-400 text-sm mb-4">Pay every 3 months (saves on transaction fees)</p>
                    <button className="w-full py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                      Set Up Quarterly
                    </button>
                  </div>
                  
                  <div className="bg-surface/50 rounded-lg p-4 border border-border">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <FiClock className="text-primary" size={20} />
                    </div>
                    <h4 className="text-white font-medium mb-2">Custom Plan</h4>
                    <p className="text-gray-400 text-sm mb-4">Create your own payment schedule</p>
                    <button className="w-full py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                      Customize
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Plan Benefits */}
            <div className="bg-surface rounded-xl p-6 border border-border">
              <h3 className="text-lg font-medium text-white mb-4">Benefits of Payment Plans</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-green-500/10 flex items-center justify-center">
                    <FiCheckCircle className="text-green-500" size={24} />
                  </div>
                  <h4 className="text-white font-medium mb-2">Avoid Penalties</h4>
                  <p className="text-gray-400 text-sm">Never pay late fees again with scheduled payments</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <FiClock className="text-blue-500" size={24} />
                  </div>
                  <h4 className="text-white font-medium mb-2">Save Time</h4>
                  <p className="text-gray-400 text-sm">Automate your payments and focus on what matters</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-purple-500/10 flex items-center justify-center">
                    <FiDollarSign className="text-purple-500" size={24} />
                  </div>
                  <h4 className="text-white font-medium mb-2">Budget Better</h4>
                  <p className="text-gray-400 text-sm">Spread costs evenly throughout the year</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}