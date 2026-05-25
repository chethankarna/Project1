import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CreditCard,
  Smartphone,
  Building,
  Lock,
  User,
  Shield,
  CheckCircle,
  RotateCcw,
  Loader2,
  Check,
  Download
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';

export default function PaymentPage() {
  const navigate = useNavigate();

  // Component States
  const [selectedPlan, setSelectedPlan] = useState('premium');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [fields, setFields] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    upiId: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedBank, setSelectedBank] = useState('SBI');
  const [txnId, setTxnId] = useState('');
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  // Expiry date format MM/YY
  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      value = value.slice(0, 2) + '/' + value.slice(2);
    }
    setFields(prev => ({ ...prev, expiry: value }));
  };

  // Card formatting 0000 0000 0000 0000
  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    let formatted = '';
    for (let i = 0; i < value.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += ' ';
      formatted += value[i];
    }
    setFields(prev => ({ ...prev, cardNumber: formatted }));
  };

  // CVV formatting (digits only, max 3)
  const handleCvvChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 3);
    setFields(prev => ({ ...prev, cvv: value }));
  };

  const handlePay = (e) => {
    if (e) e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const generatedTxnId = 'P1-TXN-' + Math.random().toString(36).substring(2, 12).toUpperCase();
      setTxnId(generatedTxnId);
      setIsSuccess(true);
    }, 2000);
  };

  const selectUpiApp = (appSuffix) => {
    setFields(prev => ({ ...prev, upiId: `student@${appSuffix}` }));
  };

  const handleDownloadReceipt = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloaded(true);
      const receiptText = `
=========================================
          PROJECT1 PAYMENT RECEIPT        
=========================================
Transaction ID: ${txnId}
Date: ${new Date().toLocaleDateString()}
Plan: ${selectedPlan === 'premium' ? 'Project1 Premium' : 'Project1 Free'}
Amount: ${selectedPlan === 'premium' ? '₹588.82' : '₹0.00'}
Payment Method: ${
        paymentMethod === 'card' 
          ? 'Credit/Debit Card' 
          : paymentMethod === 'upi' 
            ? 'UPI (' + (fields.upiId || 'Direct UPI') + ')' 
            : 'Net Banking (' + selectedBank + ')'
      }
Status: SUCCESSFUL
=========================================
Thank you for upgrading!
Happy learning with Project1 Premium!
=========================================
`;
      const element = document.createElement("a");
      const file = new Blob([receiptText], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `receipt-${txnId}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1200);
  };

  // Calculation values based on selected plan
  const isPremium = selectedPlan === 'premium';
  const subtotal = isPremium ? 499.00 : 0.00;
  const gst = isPremium ? 89.82 : 0.00;
  const total = isPremium ? 588.82 : 0.00;

  const getPaymentMethodLabel = () => {
    if (paymentMethod === 'card') return 'card';
    if (paymentMethod === 'upi') return 'upi';
    if (paymentMethod === 'netbanking') return 'netbanking';
    return 'payment';
  };

  return (
    <DashboardLayout>
      <div className="w-full max-w-7xl mx-auto min-w-0 overflow-hidden px-1">
        {isSuccess ? (
          /* SUCCESS SCREEN */
          <div className="py-12 flex items-center justify-center">
            <div className="w-full max-w-[480px] mx-auto p-10 bg-white border border-[#F0EDFF] rounded-[24px] text-center shadow-lg slide-up">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] mx-auto flex items-center justify-center shadow-lg scale-in">
                <Check className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="text-28px font-extrabold text-[#1E1B4B] mt-5 leading-tight">
                Payment Successful!
              </h2>
              
              <p className="text-[15px] text-[#6B7280] mt-2">
                You now have full access to Project1 Premium. Happy learning!
              </p>

              {/* Transaction details block */}
              <div className="bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl p-5 mt-6 text-left space-y-2.5 text-xs text-[#6B7280]">
                <div className="flex justify-between items-center py-1 border-b border-[#F0EDFF]/50 pb-1.5">
                  <span>Transaction ID</span>
                  <span className="font-mono font-semibold text-[#1E1B4B]">{txnId}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-[#F0EDFF]/50 pb-1.5">
                  <span>Plan</span>
                  <span className="font-semibold text-[#1E1B4B]">
                    {selectedPlan === 'premium' ? 'Project1 Premium' : 'Project1 Free'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span>Amount</span>
                  <span className="font-semibold text-[#1E1B4B]">
                    ₹{total.toFixed(2)} paid via {getPaymentMethodLabel()}
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-6 space-y-2">
                <button
                  onClick={() => navigate('/student-dashboard')}
                  className="bg-[#4F46E5] text-white py-3 px-6 rounded-xl font-bold w-full hover:bg-[#4338CA] hover:scale-105 active:scale-95 transition-all duration-200 mt-6 block text-center"
                >
                  Go to Dashboard
                </button>
                
                <button
                  onClick={handleDownloadReceipt}
                  disabled={downloading}
                  className="border border-[#4F46E5] text-[#4F46E5] py-3 px-6 rounded-xl font-bold w-full hover:bg-[#F5F3FF] hover:scale-105 active:scale-95 transition-all duration-200 mt-2 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {downloading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Downloading...</span>
                    </>
                  ) : downloaded ? (
                    <>
                      <Check className="w-4 h-4 text-[#10B981]" />
                      <span>Receipt Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Download Receipt</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* TWO COLUMN LAYOUT */
          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,_1fr)_360px] gap-6 items-start">
            
            {/* LEFT COLUMN — PAYMENT FORM */}
            <div className="space-y-6 min-w-0">
              
              {/* PLAN SELECTION Card */}
              <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-[28px]">
                <h3 className="text-[16px] font-bold text-[#1E1B4B] mb-4">
                  Select Plan
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Free Plan */}
                  <div
                    onClick={() => setSelectedPlan('free')}
                    className={`border-2 rounded-2xl p-5 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                      selectedPlan === 'free'
                        ? 'border-[#4F46E5] bg-[#EEF2FF]'
                        : 'border-[#E5E7EB] hover:border-[#4F46E5]/40 bg-white'
                    }`}
                  >
                    <span className="text-[11px] uppercase font-bold text-[#6B7280] block tracking-wider">
                      Free
                    </span>
                    <div className="text-[24px] font-extrabold text-[#1E1B4B] mt-1">
                      ₹0/month
                    </div>
                    
                    <ul className="mt-4 space-y-2 text-xs text-[#6B7280]">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#6B7280]"></div>
                        Basic lessons
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#6B7280]"></div>
                        Limited quizzes
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#6B7280]"></div>
                        Shared AI chat
                      </li>
                    </ul>
                  </div>

                  {/* Premium Plan */}
                  <div
                    onClick={() => setSelectedPlan('premium')}
                    className={`relative rounded-2xl p-5 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                      selectedPlan === 'premium'
                        ? 'shadow-indigo-100/40 shadow-xl'
                        : 'hover:border-[#4F46E5]/40 bg-white'
                    }`}
                    style={
                      selectedPlan === 'premium'
                        ? {
                            backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #4F46E5, #7C3AED)',
                            backgroundOrigin: 'border-box',
                            backgroundClip: 'padding-box, border-box',
                            border: '2px solid transparent',
                          }
                        : {
                            border: '2px solid #E5E7EB',
                          }
                    }
                  >
                    <div className="absolute top-3 right-3 bg-[#FEF3C7] text-[#D97706] text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Most Popular
                    </div>
                    
                    <span className="text-[11px] uppercase font-bold text-[#4F46E5] block tracking-wider">
                      Premium
                    </span>
                    <div className="text-[24px] font-extrabold text-[#1E1B4B] mt-1">
                      ₹499/month
                    </div>
                    
                    <ul className="mt-4 space-y-2 text-xs text-[#1E1B4B] font-bold">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#4F46E5]"></div>
                        All K-12 lessons
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#4F46E5]"></div>
                        Unlimited quizzes & tests
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#4F46E5]"></div>
                        Dedicated AI tutor
                      </li>
                    </ul>
                  </div>

                </div>
              </div>

              {/* PAYMENT METHOD TABS Card */}
              <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-[28px]">
                <h3 className="text-[16px] font-bold text-[#1E1B4B] mb-4">
                  Payment Method
                </h3>

                {/* Tabs header */}
                <div className="grid grid-cols-3 border-b border-[#F0EDFF] mb-6">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3.5 min-h-[44px] text-xs sm:text-sm transition-all border-b-2 outline-none cursor-pointer border-none bg-transparent ${
                      paymentMethod === 'card'
                        ? 'border-b-2 border-[#4F46E5] text-[#4F46E5] font-semibold'
                        : 'border-b-2 border-transparent text-[#6B7280] hover:bg-[#F8F7FF]'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Card</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3.5 min-h-[44px] text-xs sm:text-sm transition-all border-b-2 outline-none cursor-pointer border-none bg-transparent ${
                      paymentMethod === 'upi'
                        ? 'border-b-2 border-[#4F46E5] text-[#4F46E5] font-semibold'
                        : 'border-b-2 border-transparent text-[#6B7280] hover:bg-[#F8F7FF]'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>UPI</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3.5 min-h-[44px] text-xs sm:text-sm transition-all border-b-2 outline-none cursor-pointer border-none bg-transparent ${
                      paymentMethod === 'netbanking'
                        ? 'border-b-2 border-[#4F46E5] text-[#4F46E5] font-semibold'
                        : 'border-b-2 border-transparent text-[#6B7280] hover:bg-[#F8F7FF]'
                    }`}
                  >
                    <Building className="w-4 h-4" />
                    <span>Net Banking</span>
                  </button>
                </div>

                {/* Payment form */}
                <form id="payment-form" onSubmit={handlePay} className="space-y-4">
                  
                  {/* Card Payment Tab Content */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#1E1B4B]">
                          Card Number
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6B7280]">
                            <CreditCard className="w-4 h-4" />
                          </div>
                          <input
                            type="text"
                            value={fields.cardNumber}
                            onChange={handleCardNumberChange}
                            placeholder="0000 0000 0000 0000"
                            className="w-full pl-10 pr-4 py-3 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] placeholder-[#6B7280] focus:outline-none focus:border-[#4F46E5] transition"
                            required={paymentMethod === 'card'}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#1E1B4B]">
                            Expiry Date
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6B7280]">
                              <CreditCard className="w-4 h-4" />
                            </div>
                            <input
                              type="text"
                              value={fields.expiry}
                              onChange={handleExpiryChange}
                              placeholder="MM/YY"
                              className="w-full pl-10 pr-4 py-3 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] placeholder-[#6B7280] focus:outline-none focus:border-[#4F46E5] transition"
                              required={paymentMethod === 'card'}
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#1E1B4B]">
                            CVV
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6B7280]">
                              <Lock className="w-4 h-4" />
                            </div>
                            <input
                              type="password"
                              value={fields.cvv}
                              onChange={handleCvvChange}
                              placeholder="123"
                              className="w-full pl-10 pr-4 py-3 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] placeholder-[#6B7280] focus:outline-none focus:border-[#4F46E5] transition"
                              required={paymentMethod === 'card'}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#1E1B4B]">
                          Cardholder Name
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6B7280]">
                            <User className="w-4 h-4" />
                          </div>
                          <input
                            type="text"
                            value={fields.cardName}
                            onChange={(e) => setFields(prev => ({ ...prev, cardName: e.target.value }))}
                            placeholder="Enter name as on card"
                            className="w-full pl-10 pr-4 py-3 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] placeholder-[#6B7280] focus:outline-none focus:border-[#4F46E5] transition"
                            required={paymentMethod === 'card'}
                          />
                        </div>
                      </div>

                      {/* Accepted Cards Row */}
                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        <span className="text-xs text-[#6B7280] mr-2">Accepted cards:</span>
                        <div className="flex gap-1.5">
                          <span className="white bg-white border border-[#E5E7EB] rounded-lg px-2.5 py-1 text-[11px] font-bold text-[#374151]">Visa</span>
                          <span className="white bg-white border border-[#E5E7EB] rounded-lg px-2.5 py-1 text-[11px] font-bold text-[#374151]">Mastercard</span>
                          <span className="white bg-white border border-[#E5E7EB] rounded-lg px-2.5 py-1 text-[11px] font-bold text-[#374151]">RuPay</span>
                          <span className="white bg-white border border-[#E5E7EB] rounded-lg px-2.5 py-1 text-[11px] font-bold text-[#374151]">Amex</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* UPI Tab Content */}
                  {paymentMethod === 'upi' && (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#1E1B4B]">
                          UPI ID
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6B7280]">
                            <Smartphone className="w-4 h-4" />
                          </div>
                          <input
                            type="text"
                            value={fields.upiId}
                            onChange={(e) => setFields(prev => ({ ...prev, upiId: e.target.value }))}
                            placeholder="yourname@upi"
                            className="w-full pl-10 pr-4 py-3 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] placeholder-[#6B7280] focus:outline-none focus:border-[#4F46E5] transition"
                            required={paymentMethod === 'upi'}
                          />
                        </div>
                      </div>

                      <div className="space-y-2 pt-2">
                        <span className="text-xs text-[#6B7280] block">Pay using:</span>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => selectUpiApp('okaxis')}
                            className="white bg-white border border-[#E5E7EB] hover:border-[#4F46E5] cursor-pointer rounded-xl px-4 py-2.5 min-h-[44px] text-xs font-semibold text-[#374151] transition hover:scale-105 active:scale-95 duration-200 flex items-center justify-center"
                          >
                            GPay
                          </button>
                          <button
                            type="button"
                            onClick={() => selectUpiApp('ybl')}
                            className="white bg-white border border-[#E5E7EB] hover:border-[#4F46E5] cursor-pointer rounded-xl px-4 py-2.5 min-h-[44px] text-xs font-semibold text-[#374151] transition hover:scale-105 active:scale-95 duration-200 flex items-center justify-center"
                          >
                            PhonePe
                          </button>
                          <button
                            type="button"
                            onClick={() => selectUpiApp('paytm')}
                            className="white bg-white border border-[#E5E7EB] hover:border-[#4F46E5] cursor-pointer rounded-xl px-4 py-2.5 min-h-[44px] text-xs font-semibold text-[#374151] transition hover:scale-105 active:scale-95 duration-200 flex items-center justify-center"
                          >
                            Paytm
                          </button>
                          <button
                            type="button"
                            onClick={() => selectUpiApp('upi')}
                            className="white bg-white border border-[#E5E7EB] hover:border-[#4F46E5] cursor-pointer rounded-xl px-4 py-2.5 min-h-[44px] text-xs font-semibold text-[#374151] transition hover:scale-105 active:scale-95 duration-200 flex items-center justify-center"
                          >
                            BHIM
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Net Banking Tab Content */}
                  {paymentMethod === 'netbanking' && (
                    <div className="space-y-4">
                      <span className="text-xs font-semibold text-[#1E1B4B] block">Popular Banks</span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {[
                          { id: 'SBI', name: 'SBI' },
                          { id: 'HDFC', name: 'HDFC' },
                          { id: 'ICICI', name: 'ICICI' },
                          { id: 'Axis', name: 'Axis' },
                        ].map((bank) => (
                          <div
                            key={bank.id}
                            onClick={() => setSelectedBank(bank.id)}
                            className={`border rounded-xl p-3 text-center text-xs font-semibold cursor-pointer transition-all hover:scale-105 active:scale-95 duration-200 flex items-center justify-center min-h-[44px] ${
                              selectedBank === bank.id
                                ? 'border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5]'
                                : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#4F46E5]'
                            }`}
                          >
                            {bank.name}
                          </div>
                        ))}
                      </div>

                      <div className="space-y-1.5 pt-2">
                        <label className="text-xs font-semibold text-[#1E1B4B] block">Other Banks</label>
                        <select
                          value={['SBI', 'HDFC', 'ICICI', 'Axis'].includes(selectedBank) ? '' : selectedBank}
                          onChange={(e) => {
                            if (e.target.value) setSelectedBank(e.target.value);
                          }}
                          className="w-full px-4 py-3 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] focus:outline-none focus:border-[#4F46E5] transition"
                        >
                          <option value="">Choose another bank...</option>
                          <option value="Kotak Mahindra">Kotak Mahindra Bank</option>
                          <option value="PNB">Punjab National Bank</option>
                          <option value="Bank of Baroda">Bank of Baroda</option>
                          <option value="IndusInd">IndusInd Bank</option>
                          <option value="Yes Bank">Yes Bank</option>
                        </select>
                      </div>
                    </div>
                  )}
                </form>

                {/* SECURE PAYMENT NOTICE */}
                <div className="mt-4 flex items-center gap-1.5 text-[12px] text-[#6B7280]">
                  <Shield className="w-4 h-4 text-[#10B981]" />
                  <span>Secured by 256-bit SSL encryption</span>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN — ORDER SUMMARY */}
            <div className="static xl:sticky xl:top-[88px] min-w-0">
              <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-[28px] shadow-sm">
                <h3 className="text-[18px] font-bold text-[#1E1B4B] mb-4">
                  Order Summary
                </h3>

                {/* Plan Detail */}
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-[#1E1B4B]">
                      {isPremium ? 'Project1 Premium' : 'Project1 Free'}
                    </h4>
                    <span className="text-[12px] text-[#6B7280]">
                      Monthly
                    </span>
                  </div>
                  <span className="font-bold text-[#1E1B4B]">
                    ₹{subtotal.toFixed(2)}
                  </span>
                </div>

                <hr className="border-[#F0EDFF] my-4" />

                {/* Premium features list */}
                <div className="space-y-3">
                  <ul className="space-y-2">
                    {[
                      "Full Grade 3 to 12 content",
                      "Unlimited video lessons",
                      "Question paper generator",
                      "Unlimited tests and quizzes",
                      "AI Chatbot unlimited access",
                      "Progress tracking and insights"
                    ].map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#374151]">
                        <CheckCircle className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <hr className="border-[#F0EDFF] my-4" />

                {/* Price Breakdown */}
                <div className="space-y-2.5 text-xs text-[#6B7280]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (18%)</span>
                    <span>₹{gst.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm pt-2 border-t border-[#F0EDFF] font-bold text-[#1E1B4B]">
                    <span>Total</span>
                    <span className="text-lg text-[#1E1B4B]">
                      ₹{total.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* PAY NOW Button */}
                <div className="mt-6">
                  <button
                    type="submit"
                    form="payment-form"
                    disabled={isProcessing}
                    className="w-full bg-[#F59E0B] hover:bg-[#D97706] hover:scale-105 active:scale-95 transition-all duration-200 text-white font-bold py-4 min-h-[44px] rounded-xl shadow-[0_6px_20px_rgba(245,158,11,0.3)] flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed select-none cursor-pointer border-none"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Processing Payment...</span>
                      </>
                    ) : (
                      <>
                        {paymentMethod === 'card' && <CreditCard className="w-5 h-5" />}
                        {paymentMethod === 'upi' && <Smartphone className="w-5 h-5" />}
                        {paymentMethod === 'netbanking' && <Building className="w-5 h-5" />}
                        <span>Pay ₹{total.toFixed(2)}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Guarantee footer */}
                <div className="text-[12px] text-[#6B7280] text-center mt-3 justify-center flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>30-day money back guarantee</span>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
