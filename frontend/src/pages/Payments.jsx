import { useState } from 'react';
import { FiFilter, FiDownload, FiSearch, FiCreditCard, FiFileText, FiEye, FiPlus, FiRepeat, FiCheck } from 'react-icons/fi';
import { FaWallet, FaCcVisa, FaCcMastercard, FaExclamationCircle } from 'react-icons/fa';
import OrangeLogo from '../assets/logos/orange-logo.svg';
import BTCLogo from '../assets/logos/btc-logo.svg';
import MascomLogo from '../assets/logos/mascom-logo.svg';

export default function Payments() {
  const [activeTab, setActiveTab] = useState('make-payment');
  const [paymentAmount, setPaymentAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [filter, setFilter] = useState('all');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [paymentType, setPaymentType] = useState('card'); 
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  
  // Card detection state
  const [cardType, setCardType] = useState(null);
  const [setShowCardMessage] = useState(false);
  const [setCardMessage] = useState('');
  
  // Track multiple selected properties
  const [selectedProperties, setSelectedProperties] = useState([]);
  const [errors, setErrors] = useState({});

  // Mock properties
  const mockProperties = [
    { id: 'prop1', address: '123 Main St, Phakalane', balance: 'P 2,800.00', dueDate: '03-02-2026', balanceValue: 2800.00 },
    { id: 'prop2', address: '456 Broad St, Tsholofelo West', balance: 'P 1,500.00', dueDate: '04-01-2026', balanceValue: 1500.00 },
    { id: 'prop3', address: '789 River Rd, Tlokweng', balance: 'P 3,200.00', dueDate: '05-01-2026', balanceValue: 3200.00 },
  ];

  // Mock payments data
  const mockPayments = [
    { 
      id: 1, 
      date: '04-01-2026', 
      document: 'PYMT00000945040', 
      type: 'PAYMENT', 
      amount: 'P 3,500.00', 
      balance: 'P 0.00' 
    },
    { 
      id: 2, 
      date: '01-01-2026', 
      document: 'BILL00000945039', 
      type: 'BILL', 
      amount: 'P 2,800.00', 
      balance: 'P 3,500.00' 
    },
    { 
      id: 3, 
      date: '15-01-2026', 
      document: 'PYMT00000945038', 
      type: 'PAYMENT', 
      amount: 'P 2,800.00', 
      balance: 'P 6,300.00' 
    },
    { 
      id: 4, 
      date: '01-01-2026', 
      document: 'BILL00000945037', 
      type: 'BILL', 
      amount: 'P 2,800.00', 
      balance: 'P 9,100.00' 
    },
    { 
      id: 5, 
      date: '20-01-2026', 
      document: 'PNLT00000945036', 
      type: 'PENALTY', 
      amount: 'P 140.00', 
      balance: 'P 11,900.00' 
    },
  ];

  const typeColors = {
    'PAYMENT': 'bg-green-500/10 text-green-500',
    'BILL': 'bg-blue-500/10 text-blue-500',
    'PENALTY': 'bg-red-500/10 text-red-500',
  };

  // Calculate totals for selected properties
  const calculateTotals = () => {
    const selectedPropertiesData = mockProperties.filter(p => 
      selectedProperties.includes(p.id)
    );
    
    const subtotal = selectedPropertiesData.reduce((sum, prop) => sum + prop.balanceValue, 0);
    const processingFee = subtotal * 0.025;
    const total = subtotal + processingFee;
    
    return {
      subtotal,
      processingFee,
      total,
      selectedPropertiesList: selectedPropertiesData
    };
  };

  const totals = calculateTotals();

  const handlePropertySelect = (propertyId) => {
    const newSelectedProperties = selectedProperties.includes(propertyId)
      ? selectedProperties.filter(id => id !== propertyId)
      : [...selectedProperties, propertyId];
    
    setSelectedProperties(newSelectedProperties);
    
    // Calculate and update payment amount directly
    if (newSelectedProperties.length > 0) {
      const totalBalance = mockProperties
        .filter(p => newSelectedProperties.includes(p.id))
        .reduce((sum, prop) => sum + prop.balanceValue, 0);
      setPaymentAmount(totalBalance.toString());
    } else {
      setPaymentAmount('');
    }
  };

  // Handle select all properties
  const handleSelectAll = () => {
    if (selectedProperties.length === mockProperties.length) {
      setSelectedProperties([]);
      setPaymentAmount('');
    } else {
      const newSelectedProperties = mockProperties.map(p => p.id);
      setSelectedProperties(newSelectedProperties);
      const totalBalance = mockProperties.reduce((sum, prop) => sum + prop.balanceValue, 0);
      setPaymentAmount(totalBalance.toString());
    }
  };

  const filteredPayments = filter === 'all' 
    ? mockPayments 
    : mockPayments.filter(payment => payment.type === filter || 
        (filter === 'payment' && payment.type === 'PAYMENT') ||
        (filter === 'bill' && payment.type === 'BILL') ||
        (filter === 'penalty' && payment.type === 'PENALTY'));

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

  // Luhn algorithm validation
  const isValidLuhn = (number) => {
    const cleanNumber = number.replace(/\s/g, '');
    
    // Check if it's all digits
    if (!/^\d+$/.test(cleanNumber)) return false;
    
    let sum = 0;
    let isEven = false;
    
    // Start from the rightmost digit
    for (let i = cleanNumber.length - 1; i >= 0; i--) {
      let digit = parseInt(cleanNumber.charAt(i));
      
      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }
      
      sum += digit;
      isEven = !isEven;
    }
    
    return sum % 10 === 0;
  };

  // Card detection logic - IMMEDIATE detection
  const detectCardType = (number) => {
    const cleanNumber = number.replace(/\s/g, '');
    
    if (!cleanNumber) return null;
    
    // Visa: starts with 4 - detect immediately when user types "4"
    if (cleanNumber.startsWith('4')) {
      return 'visa';
    }
    
    // Mastercard: detect immediately for starting patterns
    // Check 51-55 (first 2 digits)
    if (cleanNumber.length >= 2) {
      const firstTwo = parseInt(cleanNumber.substring(0, 2));
      if (firstTwo >= 51 && firstTwo <= 55) {
        return 'mastercard';
      }
    }
    
    // Check 2221-2720 (first 4 digits)
    if (cleanNumber.length >= 4) {
      const firstFour = parseInt(cleanNumber.substring(0, 4));
      if (firstFour >= 2221 && firstFour <= 2720) {
        return 'mastercard';
      }
    }
    
    return null;
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    
    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const handleCardNumberChange = (value) => {
    const formatted = formatCardNumber(value);
    setCardNumber(formatted);
    
    // Detect card type IMMEDIATELY
    const detectedType = detectCardType(value);
    const previousType = cardType;
    
    if (detectedType !== previousType) {
      setCardType(detectedType);
      
      // Show message only when we detect a new valid card type
      if (detectedType) {
        setCardMessage(`You are using a ${detectedType === 'visa' ? 'Visa' : 'Mastercard'} card`);
        setShowCardMessage(true);
      } else {
        // Clear message if detection is lost (user deleted/changed digits)
        setShowCardMessage(false);
      }
    }
    
    // Run Luhn validation when card number is complete (16 digits)
    const cleanNumber = value.replace(/\s/g, '');
    
    if (cleanNumber.length === 16) {
      if (isValidLuhn(cleanNumber)) {
        // Clear card number error if it exists and Luhn passes
        setErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors.cardNumber;
          return newErrors;
        });
      }
    }
  };

  const formatExpiryDate = (value) => {
    let v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    
    // Don't allow more than 4 digits
    v = v.slice(0, 4);
    
    if (v.length >= 2) {
      // Extract month
      let month = parseInt(v.substring(0, 2));
      
      // Validate month: must be 01-12
      if (month > 12) {
        // If month > 12, cap it at 12
        month = 12;
        v = '12' + v.substring(2);
      } else if (month < 1 && v.length >= 2) {
        // If month < 1 (like 00), set to 01
        month = 1;
        v = '01' + v.substring(2);
      }
      
      // Format with slash
      const formatted = v.substring(0, 2) + (v.length > 2 ? '/' + v.substring(2, 4) : '');
      return formatted;
    }
    
    return v;
  };

  // Validation functions for individual fields
  const validateCardNumber = (value) => {
    if (!value) return 'Card number is required';
    
    const cleanNumber = value.replace(/\s/g, '');
    const detectedType = detectCardType(value);
    
    if (!detectedType) return 'Enter a valid Visa or Mastercard number';
    
    // Validate length - BOTH cards must be 16 digits
    if (cleanNumber.length !== 16) {
      return 'Card number must be 16 digits';
    }
    
    // Validate using Luhn algorithm
    if (!isValidLuhn(cleanNumber)) {
      return 'Invalid card number. Please check and try again.';
    }
    
    return '';
  };

  const validateExpiryDate = (value) => {
    if (!value) return 'Expiry date is required';
    if (value.length !== 5) return 'Enter a valid expiry date (MM/YY)';
    
    // Extract month and year
    const [monthStr, yearStr] = value.split('/');
    const month = parseInt(monthStr);
    const year = parseInt(yearStr);
    
    // Validate month
    if (month < 1 || month > 12) {
      return 'Month must be between 01 and 12';
    }
    
    // Get current date
    const now = new Date();
    const currentYear = now.getFullYear() % 100; // Get last 2 digits (e.g., 24 for 2024)
    const currentMonth = now.getMonth() + 1; // getMonth() returns 0-11
    
    // Validate not expired
    if (year < currentYear) {
      return 'Card has expired';
    }
    
    if (year === currentYear && month < currentMonth) {
      return 'Card has expired';
    }
    
    return '';
  };

  const validateCVV = (value) => {
    if (!value) return 'CVV is required';
    if (value.length !== 3) return 'Enter a valid 3-digit CVV';
    return '';
  };

  const validateMobileNumber = (value) => {
    if (!value) return 'Mobile number is required';
    if (value.length !== 8) return 'Please enter a valid 8-digit mobile number';
    
    // Must start with 71-78 (no 70 allowed)
    const firstTwoDigits = value.substring(0, 2);
    const firstDigit = value.substring(0, 1);
    const secondDigit = value.substring(1, 2);
    
    if (firstDigit !== '7') return 'Mobile number must start with 7';
    if (firstTwoDigits === '70' || firstTwoDigits === '79') return 'Invalid number. Mobile numbers start with 71-78';
    
    // Check if second digit is 1-9
    if (parseInt(secondDigit) < 1 || parseInt(secondDigit) > 9) {
      return 'Invalid number. Mobile numbers start with 71-78';
    }
    
    return '';
  };

  // Validation function
  const validateForm = () => {
    const newErrors = {};

    if (selectedProperties.length === 0) {
      newErrors.properties = 'Please select at least one property';
    }

    if (!paymentAmount || parseFloat(paymentAmount) <= 0) {
      newErrors.paymentAmount = 'Please enter a valid payment amount';
    }

    if (paymentType === 'card') {
      const cardNumError = validateCardNumber(cardNumber);
      const expiryError = validateExpiryDate(expiryDate);
      const cvvError = validateCVV(cvv);
      
      if (cardNumError) newErrors.cardNumber = cardNumError;
      if (expiryError) newErrors.expiryDate = expiryError;
      if (cvvError) newErrors.cvv = cvvError;
    } else {
      const mobileError = validateMobileNumber(mobileNumber);
      if (mobileError) newErrors.mobileNumber = mobileError;
      if (!selectedMethod) {
        newErrors.selectedMethod = 'Please select a carrier';
      }
    }

    if (!agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms to continue';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleMakePayment = () => {
    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setActiveTab('history');
      setPaymentAmount('');
      setCardNumber('');
      setExpiryDate('');
      setCvv('');
      setMobileNumber('');
      setSelectedProperties([]);
      setAgreeToTerms(false);
      setErrors({});
      setCardType(null);
      setShowCardMessage(false);
      
      const paymentMessage = `Payment of P ${parseFloat(paymentAmount).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} for ${selectedProperties.length} propert${selectedProperties.length === 1 ? 'y' : 'ies'} processed successfully!`;      
      alert(paymentMessage);
    }, 2000);
  };

  // Check if all required fields are filled
  const isFormValid = () => {
    const basicValid = selectedProperties.length > 0 &&
      paymentAmount && parseFloat(paymentAmount) > 0 &&
      agreeToTerms;

    if (paymentType === 'card') {
      return basicValid && 
        !validateCardNumber(cardNumber) &&
        !validateExpiryDate(expiryDate) &&
        !validateCVV(cvv);
    } else {
      return basicValid && 
        !validateMobileNumber(mobileNumber) &&
        selectedMethod;
    }
  };

  // Handle blur validation for individual fields
  const handleFieldBlur = (fieldName, value) => {
    let error = '';
    
    switch (fieldName) {
      case 'cardNumber':
        error = validateCardNumber(value);
        break;
      case 'expiryDate':
        error = validateExpiryDate(value);
        break;
      case 'cvv':
        error = validateCVV(value);
        break;
      case 'mobileNumber':
        error = validateMobileNumber(value);
        break;
      default:
        break;
    }
    
    if (error) {
      setErrors(prev => ({ ...prev, [fieldName]: error }));
    } else {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
    }
  };

  // Handle payment type change - COMPLETELY RESET the other method
  const handlePaymentTypeChange = (type) => {
    setPaymentType(type);
    
    // COMPLETELY RESET everything from the other payment method
    if (type === 'card') {
      // Clear ALL mobile data
      setSelectedMethod('');
      setMobileNumber('');
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.mobileNumber;
        delete newErrors.selectedMethod;
        return newErrors;
      });
    } else {
      // Clear ALL card data
      setCardNumber('');
      setExpiryDate('');
      setCvv('');
      setCardType(null);
      setShowCardMessage(false);
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.cardNumber;
        delete newErrors.expiryDate;
        delete newErrors.cvv;
        return newErrors;
      });
    }
  };

  // Handle logo hover for showing message
  const handleLogoHover = () => {
    if (cardType) {
      setCardMessage(`You are using a ${cardType === 'visa' ? 'Visa' : 'Mastercard'} card`);
      setShowCardMessage(true);
    }
  };

  // Reset form when switching between main tabs (Make Payment, History, Plans)
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab !== 'make-payment') {
      // Reset all form data when leaving make-payment tab
      setPaymentAmount('');
      setSelectedMethod('');
      setCardNumber('');
      setExpiryDate('');
      setCvv('');
      setMobileNumber('');
      setPaymentType('card');
      setAgreeToTerms(false);
      setCardType(null);
      setShowCardMessage(false);
      setSelectedProperties([]);
      setErrors({});
    }
  };

  // Rest of the JSX code remains the same...

  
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
          onClick={() => handleTabChange('make-payment')}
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
          onClick={() => handleTabChange('history')}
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
          onClick={() => handleTabChange('plans')}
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
          <div className="space-y-6">
            {/* Left Column - Payment Form */}
            <div className="space-y-6">
              {/* Select Property */}
              <div className="bg-surface rounded-xl p-6 border border-border">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-white">Select Properties to Pay</h2>
                  <button
                    onClick={handleSelectAll}
                    className="px-3 py-1 text-sm bg-white/5 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                  >
                    {selectedProperties.length === mockProperties.length ? 'Deselect All' : 'Select All'}
                  </button>
                </div>
                
                {errors.properties && (
                <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <p className="text-red-400 text-sm flex items-center gap-2">
                    <FaExclamationCircle className="text-red-400 shrink-0" size={14} />
                    {errors.properties}
                  </p>
                </div>
              )}
                
                {selectedProperties.length > 0 && (
                  <div className="mb-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                    <p className="text-blue-400 text-sm">
                      {selectedProperties.length} propert{selectedProperties.length === 1 ? 'y' : 'ies' } selected
                    </p>
                  </div>
                )}
                
                <div className="space-y-3">
                  {mockProperties.map((property) => (
                    <div
                      key={property.id}
                      onClick={() => handlePropertySelect(property.id)}
                      className={`p-4 rounded-lg border cursor-pointer transition-all ${
                        selectedProperties.includes(property.id)
                          ? 'border-primary bg-primary/5'
                          : 'border-border bg-white/5 hover:border-primary/50'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                            selectedProperties.includes(property.id)
                              ? 'bg-primary border-primary'
                              : 'border-gray-500'
                          }`}>
                            {selectedProperties.includes(property.id) && (
                              <FiCheck className="text-white" size={14} />
                            )}
                          </div>
                          <div>
                            <h3 className="text-white font-medium">{property.address}</h3>
                            <p className="text-gray-400 text-sm mt-1">Due: {property.dueDate}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-bold">{property.balance}</p>
                          <p className="text-gray-400 text-sm">Outstanding</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Method Selection */}
              <div className="bg-surface rounded-xl p-6 border border-border">
                <h2 className="text-lg font-semibold text-white mb-4">Payment Method</h2>
                
                {/* Method Toggle */}
                <div className="flex border-b border-border mb-6">
                  <button
                onClick={() => handlePaymentTypeChange('card')}
                className={`px-6 py-3 font-medium transition-colors ${
                  paymentType === 'card'
                    ? 'text-white border-b-2 border-primary'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Card Payment
              </button>
              <button
                onClick={() => handlePaymentTypeChange('mobile')}
                className={`px-6 py-3 font-medium transition-colors ${
                  paymentType === 'mobile'
                    ? 'text-white border-b-2 border-primary'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Carrier Billing
              </button>
                </div>

                {/* Card Payment Form */}
                {paymentType === 'card' ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Card Number</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      onChange={(e) => handleCardNumberChange(e.target.value)}
                      onKeyPress={(e) => {
                        // Prevent non-numeric input
                        if (!/[0-9]/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Tab') {
                          e.preventDefault();
                        }
                      }}
                      onBlur={() => handleFieldBlur('cardNumber', cardNumber)}
                      maxLength={19}
                      className={`w-full px-4 py-3 bg-white/5 border rounded-lg focus:outline-none focus:border-primary text-white placeholder-gray-500 ${
                        errors.cardNumber ? 'border-red-500' : 'border-border'
                      }`}
                    />
                      {errors.cardNumber && (
                        <p className="text-red-400 text-sm mt-1 flex items-center gap-2">
                          <FaExclamationCircle className="text-red-400 shrink-0" size={14} />
                          {errors.cardNumber}
                        </p>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-400 text-sm mb-2">Expiry Date</label>
                        <input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          placeholder="MM/YY"
                          value={expiryDate}
                          onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                          onKeyPress={(e) => {
                            // Prevent non-numeric input
                            if (!/[0-9]/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Tab') {
                              e.preventDefault();
                            }
                          }}
                          onBlur={() => handleFieldBlur('expiryDate', expiryDate)}
                          maxLength={5}
                          className={`w-full px-4 py-3 bg-white/5 border rounded-lg focus:outline-none focus:border-primary text-white placeholder-gray-500 ${
                            errors.expiryDate ? 'border-red-500' : 'border-border'
                          }`}
                        />
                        {errors.expiryDate && (
                        <p className="text-red-400 text-sm mt-1 flex items-center gap-2">
                          <FaExclamationCircle className="text-red-400 shrink-0" size={14} />
                          {errors.expiryDate}
                        </p>
                      )}
                      </div>
                      <div>
                        <label className="block text-gray-400 text-sm mb-2">CVV Code</label>
                        <input
                          type="password"
                          placeholder="000"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                          onBlur={() => handleFieldBlur('cvv', cvv)}
                          maxLength={3}
                          className={`w-full px-4 py-3 bg-white/5 border rounded-lg focus:outline-none focus:border-primary text-white placeholder-gray-500 ${
                            errors.cvv ? 'border-red-500' : 'border-border'
                          }`}
                        />
                        {errors.cvv && (
                        <p className="text-red-400 text-sm mt-1 flex items-center gap-2">
                          <FaExclamationCircle className="text-red-400 shrink-0" size={14} />
                          {errors.cvv}
                        </p>
                      )}
                      </div>
                    </div>

                    {/* Card Icons - BOTH ALWAYS VISIBLE */}
                    <div className="mt-4">
                      <div className="flex gap-3">
                        {/* Visa Logo - IMMEDIATE highlight when "4" is typed */}
                        <div
                          onMouseEnter={cardType === 'visa' ? handleLogoHover : undefined}
                          className={`p-3 rounded-lg border transition-all duration-200 flex items-center justify-center ${
                            cardType === 'visa'
                              ? 'border-primary bg-primary/5'
                              : 'border-border bg-white/5'
                          }`}
                          style={{ width: '60px', height: '40px' }}
                        >
                          <FaCcVisa 
                            className={`text-2xl transition-colors duration-200 ${
                              cardType === 'visa' ? 'text-blue-600' : 'text-gray-500'
                            }`} 
                          />
                        </div>
                        
                        {/* Mastercard Logo - IMMEDIATE highlight when 51-55 or 2221-2720 is typed */}
                        <div
                          onMouseEnter={cardType === 'mastercard' ? handleLogoHover : undefined}
                          className={`p-3 rounded-lg border transition-all duration-200 flex items-center justify-center ${
                            cardType === 'mastercard'
                              ? 'border-primary bg-primary/5'
                              : 'border-border bg-white/5'
                          }`}
                          style={{ width: '60px', height: '40px' }}
                        >
                          <FaCcMastercard 
                            className={`text-2xl transition-colors duration-200 ${
                              cardType === 'mastercard' ? 'text-red-600' : 'text-gray-500'
                            }`} 
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Mobile Payment Form */
                  <div className="space-y-3">
                    <label className="block text-gray-400 text-sm mb-2">Select Carrier</label>
                    {errors.selectedMethod && (
                      <p className="text-red-400 text-sm mb-2">{errors.selectedMethod}</p>
                    )}
                    <div className="grid grid-cols-3 gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedMethod('orange');
                        }}
                        className={`p-3 rounded-lg border flex flex-col items-center justify-center gap-2 ${
                          selectedMethod === 'orange' 
                            ? 'border-primary bg-primary/5' 
                            : 'border-border bg-white/5 hover:border-primary/50'
                        }`}
                      >
                        <div className="w-8 h-8 flex items-center justify-center">
                          <img src={OrangeLogo} alt="Orange Money" className="h-6 w-auto" />
                        </div>
                        <span className="text-white text-xs text-center">Orange Money</span>
                      </button>
                      
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedMethod('btc');
                        }}
                        className={`p-3 rounded-lg border flex flex-col items-center justify-center gap-2 ${
                          selectedMethod === 'btc' 
                            ? 'border-primary bg-primary/5' 
                            : 'border-border bg-white/5 hover:border-primary/50'
                        }`}
                      >
                        <div className="w-8 h-8 flex items-center justify-center">
                          <img src={BTCLogo} alt="BTC Mobile Money" className="h-6 w-auto" />
                        </div>
                        <span className="text-white text-xs text-center">BTC Smega</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedMethod('mascom');
                        }}
                        className={`p-3 rounded-lg border flex flex-col items-center justify-center gap-2 ${
                          selectedMethod === 'mascom' 
                            ? 'border-primary bg-primary/5' 
                            : 'border-border bg-white/5 hover:border-primary/50'
                        }`}
                      >
                        <div className="w-8 h-8 flex items-center justify-center">
                          <img src={MascomLogo} alt="Mascom MyZaka" className="h-6 w-auto" />
                        </div>
                        <span className="text-white text-xs text-center">Mascom MyZaka</span>
                      </button>
                    </div>
                    
                 <div className="mt-4">
                <label className="block text-gray-400 text-sm mb-2">Mobile Number</label>
                  <p className="text-gray-500 text-xs mb-4 max-w-prose">
                    We'll send you a confirmation PIN via SMS to authorize this payment.
                  </p>
                <div className="relative">
                  {/* Fixed prefix */}
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                    +267
                  </div>
                  <input
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    placeholder="71234567"
                    value={mobileNumber}
                    onChange={(e) => {
                      // Only allow numbers
                      const numericValue = e.target.value.replace(/\D/g, '');
                      // Check if first digit is 7
                      if (numericValue === '' || numericValue.charAt(0) === '7') {
                        setMobileNumber(numericValue.slice(0, 8));
                      }
                    }}
                    onKeyPress={(e) => {
                      // Prevent non-numeric input
                      if (!/[0-9]/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Tab') {
                        e.preventDefault();
                      }
                    }}
                    onBlur={() => handleFieldBlur('mobileNumber', mobileNumber)}
                    className={`w-full pl-16 pr-4 py-3 bg-white/5 border rounded-lg focus:outline-none focus:border-primary text-white placeholder-gray-500 ${
                      errors.mobileNumber ? 'border-red-500' : 'border-border'
                    }`}
                  />
                </div>
                {errors.mobileNumber && (
                  <p className="text-red-400 text-sm mt-1 flex items-center gap-2">
                    <FaExclamationCircle className="text-red-400 shrink-0" size={14} />
                    {errors.mobileNumber}
                  </p>
                )}
              </div>
                  </div>
                )}
              </div>

              {/* Terms and Conditions */}
              <div className="bg-surface rounded-xl p-6 border border-border">
                <div className="space-y-4">
                  <p className="text-gray-400 text-sm max-w-prose">
                    By ticking the box below, you agree to our Terms of Use, Privacy Statement, and that you are over 18. Payments will be processed immediately and cannot be reversed once completed.
                  </p>
                  
                  <div className="flex items-start gap-3">
                    <div className="flex items-center h-5">
                      <input
                        type="checkbox"
                        id="agreeToTerms"
                        checked={agreeToTerms}
                        onChange={(e) => setAgreeToTerms(e.target.checked)}
                        className="w-4 h-4 rounded border-border bg-white/5 checked:bg-primary checked:border-primary focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface"
                      />
                    </div>
                    <label htmlFor="agreeToTerms" className="text-gray-300 text-sm cursor-pointer">
                      I agree.
                    </label>
                  </div>
                  
                  {errors.agreeToTerms && (
                    <p className="text-red-400 text-sm">{errors.agreeToTerms}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Summary at Bottom*/}
            <div className="bg-surface rounded-xl p-6 border border-border mx-auto">
              <h2 className="text-lg font-semibold text-white mb-6">Payment Summary</h2>
              
              <div className="space-y-4">
                {/* Subtotal */}
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white font-medium">
                    P {totals.subtotal.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  </span>
                </div>
                
                {/* Convenience Fee */}
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="text-gray-400">Convenience Fee (2.5%)</span>
                  <span className="text-white font-medium">
                    P {totals.processingFee.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  </span>
                </div>
                
                {/* Total */}
                <div className="flex justify-between items-center pt-2">
                  <span className="text-white font-medium">Total Amount</span>
                  <span className="text-white text-xl font-bold">
                    P {totals.total.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  </span>
                </div>
              </div>
              
              {/* Checkout Button */}
              <button
                onClick={handleMakePayment}
                disabled={!isFormValid() || isProcessing}
                className={`w-full mt-6 py-4 rounded-lg transition-colors font-medium text-lg ${
                  isFormValid() 
                    ? 'bg-primary text-white hover:bg-primary/90' 
                    : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                }`}
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    Processing...
                  </div>
                ) : (
                  'Checkout'
                )}
              </button>
              
              <p className="text-gray-400 text-sm text-center mt-4">
                You will be charged immediately. All payments are final and non-refundable.
              </p>
            </div>
          </div>
        )}

        {/* Payment History Tab */}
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
              <div className="p-6 border-b border-border">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <h2 className="text-lg font-semibold text-white">Payment Transactions</h2>
                  
                  <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <div className="relative flex-1 sm:flex-initial">
                      <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                      <input
                        type="text"
                        placeholder="Search"
                        className="w-full pl-10 pr-4 py-2 bg-white/5 border border-border rounded-lg focus:outline-none focus:border-primary text-white placeholder-gray-500"
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {[
                        { key: 'all', label: 'All' },
                        { key: 'payment', label: 'Payments' },
                        { key: 'bill', label: 'Bills' },
                        { key: 'penalty', label: 'Penalties' },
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

                    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors">
                      <FiDownload size={16} />
                      Export
                    </button>
                  </div>
                </div>
              </div>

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
                          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${typeColors[payment.type]}`}>
                            <span>{payment.type}</span>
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
          </>
        )}

        {/* Payment Plans Tab (unchanged) */}
        {activeTab === 'plans' && (
          <>
            {/* Payment Plans content from your previous code */}
            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-white mb-2">Payment Plans</h2>
                  <p className="text-gray-400">Set up automatic payment schedules to never miss a payment.</p>
                </div>
                <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                  <FiPlus className="inline-block mr-2" /> Create New Plan
                </button>
              </div>
              {/* ... rest of payment plans content */}
            </div>
          </>
        )}
      </div>
    </div>
  );
}