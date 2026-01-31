import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calculator, DollarSign, PieChart, TrendingUp, Info } from 'lucide-react';

const TaxCalculator = () => {
  const [salary, setSalary] = useState('');
  const [regime, setRegime] = useState('new');
  const [deductions, setDeductions] = useState({
    hra: '',
    transport: '',
    medical: '',
    lta: '',
    others: ''
  });
  const [results, setResults] = useState(null);

  const calculateTax = () => {
    const annualSalary = parseFloat(salary) || 0;
    if (annualSalary === 0) return;

    let taxableIncome = annualSalary;
    let tax = 0;
    let cess = 0;

    // Calculate deductions for old regime
    if (regime === 'old') {
      const totalDeductions = Object.values(deductions).reduce((sum, value) => sum + (parseFloat(value) || 0), 0);
      const standardDeduction = 50000;
      taxableIncome = Math.max(0, annualSalary - standardDeduction - totalDeductions);
    }

    // Tax calculation based on regime
    if (regime === 'new') {
      // New Tax Regime 2023-24
      if (taxableIncome <= 300000) tax = 0;
      else if (taxableIncome <= 600000) tax = (taxableIncome - 300000) * 0.05;
      else if (taxableIncome <= 900000) tax = 15000 + (taxableIncome - 600000) * 0.10;
      else if (taxableIncome <= 1200000) tax = 45000 + (taxableIncome - 900000) * 0.15;
      else if (taxableIncome <= 1500000) tax = 90000 + (taxableIncome - 1200000) * 0.20;
      else tax = 150000 + (taxableIncome - 1500000) * 0.30;
    } else {
      // Old Tax Regime
      if (taxableIncome <= 250000) tax = 0;
      else if (taxableIncome <= 500000) tax = (taxableIncome - 250000) * 0.05;
      else if (taxableIncome <= 1000000) tax = 12500 + (taxableIncome - 500000) * 0.20;
      else tax = 112500 + (taxableIncome - 1000000) * 0.30;
    }

    // Health and Education Cess (4%)
    cess = tax * 0.04;
    const totalTax = tax + cess;

    // Professional Tax (varies by state, assuming ₹2,500 annually)
    const professionalTax = 2500;

    // PF and ESI calculations
    const basicSalary = annualSalary * 0.4; // Assuming 40% is basic
    const pf = Math.min(basicSalary * 0.12, 21600); // 12% of basic, max ₹21,600
    const esi = annualSalary <= 2500000 ? annualSalary * 0.0075 : 0; // 0.75% if salary <= 25L

    const totalDeductionsAmount = totalTax + professionalTax + pf + esi;
    const takeHome = annualSalary - totalDeductionsAmount;

    setResults({
      grossSalary: annualSalary,
      taxableIncome,
      incomeTax: tax,
      cess,
      totalTax,
      professionalTax,
      pf,
      esi,
      totalDeductions: totalDeductionsAmount,
      takeHome,
      monthlyTakeHome: takeHome / 12,
      effectiveTaxRate: ((totalTax / annualSalary) * 100).toFixed(2)
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/learning"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Learning
        </Link>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Income Tax 
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Calculator</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Calculate your take-home salary and understand tax implications for the financial year 2023-24. 
            Perfect for freshers to plan their finances.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calculator Form */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="flex items-center mb-6">
              <Calculator className="w-6 h-6 text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Tax Calculator</h2>
            </div>

            <div className="space-y-6">
              {/* Annual Salary */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Annual Salary (₹)
                </label>
                <input
                  type="number"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  placeholder="Enter your annual salary"
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Tax Regime */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tax Regime
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setRegime('new')}
                    className={`p-3 border rounded-lg text-center transition-colors ${
                      regime === 'new'
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="font-medium">New Regime</div>
                    <div className="text-xs text-gray-600">Lower rates, no deductions</div>
                  </button>
                  <button
                    onClick={() => setRegime('old')}
                    className={`p-3 border rounded-lg text-center transition-colors ${
                      regime === 'old'
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="font-medium">Old Regime</div>
                    <div className="text-xs text-gray-600">Higher rates, with deductions</div>
                  </button>
                </div>
              </div>

              {/* Deductions (only for old regime) */}
              {regime === 'old' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Deductions (₹)
                  </label>
                  <div className="space-y-3">
                    <input
                      type="number"
                      placeholder="HRA"
                      value={deductions.hra}
                      onChange={(e) => setDeductions({...deductions, hra: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <input
                      type="number"
                      placeholder="Transport Allowance"
                      value={deductions.transport}
                      onChange={(e) => setDeductions({...deductions, transport: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <input
                      type="number"
                      placeholder="Medical Allowance"
                      value={deductions.medical}
                      onChange={(e) => setDeductions({...deductions, medical: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <input
                      type="number"
                      placeholder="LTA"
                      value={deductions.lta}
                      onChange={(e) => setDeductions({...deductions, lta: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <input
                      type="number"
                      placeholder="Other Deductions"
                      value={deductions.others}
                      onChange={(e) => setDeductions({...deductions, others: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              )}

              <button
                onClick={calculateTax}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105"
              >
                Calculate Tax
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-6">
            {results ? (
              <>
                {/* Summary Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl shadow-sm p-6 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{formatCurrency(results.takeHome)}</div>
                    <div className="text-sm text-gray-600">Annual Take-Home</div>
                  </div>
                  <div className="bg-white rounded-xl shadow-sm p-6 text-center">
                    <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{formatCurrency(results.monthlyTakeHome)}</div>
                    <div className="text-sm text-gray-600">Monthly Take-Home</div>
                  </div>
                </div>

                {/* Detailed Breakdown */}
                <div className="bg-white rounded-xl shadow-sm p-8">
                  <div className="flex items-center mb-6">
                    <PieChart className="w-6 h-6 text-blue-600 mr-3" />
                    <h3 className="text-xl font-bold text-gray-900">Detailed Breakdown</h3>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">Gross Salary</span>
                      <span className="font-medium text-gray-900">{formatCurrency(results.grossSalary)}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">Taxable Income</span>
                      <span className="font-medium text-gray-900">{formatCurrency(results.taxableIncome)}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">Income Tax</span>
                      <span className="font-medium text-red-600">{formatCurrency(results.incomeTax)}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">Health & Education Cess</span>
                      <span className="font-medium text-red-600">{formatCurrency(results.cess)}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">Professional Tax</span>
                      <span className="font-medium text-red-600">{formatCurrency(results.professionalTax)}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">Provident Fund</span>
                      <span className="font-medium text-red-600">{formatCurrency(results.pf)}</span>
                    </div>
                    {results.esi > 0 && (
                      <div className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-gray-600">ESI</span>
                        <span className="font-medium text-red-600">{formatCurrency(results.esi)}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center py-3 bg-gray-50 rounded-lg px-4">
                      <span className="font-medium text-gray-900">Total Deductions</span>
                      <span className="font-bold text-red-600">{formatCurrency(results.totalDeductions)}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 bg-green-50 rounded-lg px-4">
                      <span className="font-medium text-gray-900">Net Take-Home</span>
                      <span className="font-bold text-green-600">{formatCurrency(results.takeHome)}</span>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Info className="w-5 h-5 text-blue-600 mr-2" />
                      <span className="font-medium text-blue-900">Tax Insights</span>
                    </div>
                    <p className="text-sm text-blue-800">
                      Your effective tax rate is {results.effectiveTaxRate}%. 
                      {regime === 'new' ? ' You\'re using the new tax regime with lower rates.' : ' You\'re using the old tax regime with deductions.'}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                <Calculator className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">Ready to Calculate?</h3>
                <p className="text-gray-600">
                  Enter your salary details and click calculate to see your tax breakdown and take-home salary.
                </p>
              </div>
            )}

            {/* Tax Saving Tips */}
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Tax Saving Tips for Freshers</h3>
              <div className="space-y-3">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-gray-700 text-sm">Invest in ELSS mutual funds for tax deduction under 80C</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-gray-700 text-sm">Consider health insurance for deduction under 80D</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-gray-700 text-sm">Keep receipts for HRA if you're paying rent</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-gray-700 text-sm">Compare new vs old tax regime based on your deductions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaxCalculator;