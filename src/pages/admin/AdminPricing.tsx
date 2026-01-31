import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit, 
  Save, 
  Plus, 
  Trash2, 
  DollarSign,
  Users,
  TrendingUp,
  Settings,
  Eye,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';

const AdminPricing = () => {
  const [editingPlan, setEditingPlan] = useState<string | null>(null);
  const [plans, setPlans] = useState([
    {
      id: 'free',
      name: 'Free',
      description: 'Perfect for getting started with your job search',
      monthlyPrice: 0,
      yearlyPrice: 0,
      features: [
        'Access to job listings',
        'Basic DSA problems (50+)',
        'Community access',
        'Basic profile creation',
        'Job application tracking',
        'Resume templates',
        'Email support'
      ],
      limitations: [
        'Limited to 5 job applications per month',
        'Basic analytics only',
        'No priority support'
      ],
      isActive: true,
      isPopular: false,
      trialDays: 0,
      subscribers: 12450
    },
    {
      id: 'pro',
      name: 'Pro',
      description: 'Accelerate your career with advanced features',
      monthlyPrice: 499,
      yearlyPrice: 4990,
      features: [
        'Everything in Free',
        'Unlimited job applications',
        'Advanced DSA problems (500+)',
        'AI-powered resume review',
        'Personalized job recommendations',
        'Interview preparation materials',
        'Career roadmap tracking',
        'Priority email support',
        'Application analytics',
        'Salary negotiation guides'
      ],
      limitations: [],
      isActive: true,
      isPopular: true,
      trialDays: 7,
      subscribers: 3280
    },
    {
      id: 'premium',
      name: 'Premium',
      description: 'Complete career transformation with expert guidance',
      monthlyPrice: 999,
      yearlyPrice: 9990,
      features: [
        'Everything in Pro',
        'All DSA problems (1000+)',
        '1-on-1 mentorship sessions',
        'Mock interview sessions',
        'Portfolio review & feedback',
        'LinkedIn profile optimization',
        'Exclusive job opportunities',
        'Direct recruiter connections',
        'Advanced analytics dashboard',
        'Phone & chat support',
        'Custom learning paths',
        'Industry insider tips'
      ],
      limitations: [],
      isActive: true,
      isPopular: false,
      trialDays: 3,
      subscribers: 890
    }
  ]);

  const [newFeature, setNewFeature] = useState('');
  const [newLimitation, setNewLimitation] = useState('');

  const stats = [
    { 
      label: 'Total Revenue', 
      value: '₹2.4L', 
      change: '+22%', 
      icon: DollarSign, 
      color: 'from-green-500 to-green-600' 
    },
    { 
      label: 'Active Subscribers', 
      value: plans.reduce((sum, plan) => sum + plan.subscribers, 0).toLocaleString(), 
      change: '+15%', 
      icon: Users, 
      color: 'from-blue-500 to-blue-600' 
    },
    { 
      label: 'Conversion Rate', 
      value: '12.5%', 
      change: '+3.2%', 
      icon: TrendingUp, 
      color: 'from-purple-500 to-purple-600' 
    },
    { 
      label: 'Avg. Revenue/User', 
      value: '₹650', 
      change: '+8.1%', 
      icon: DollarSign, 
      color: 'from-orange-500 to-orange-600' 
    }
  ];

  const handleEditPlan = (planId: string) => {
    setEditingPlan(planId);
  };

  const handleSavePlan = (planId: string) => {
    setEditingPlan(null);
    // Here you would typically save to database
    console.log('Saving plan:', planId);
  };

  const handleUpdatePlan = (planId: string, field: string, value: any) => {
    setPlans(plans.map(plan => 
      plan.id === planId ? { ...plan, [field]: value } : plan
    ));
  };

  const handleAddFeature = (planId: string) => {
    if (newFeature.trim()) {
      setPlans(plans.map(plan => 
        plan.id === planId 
          ? { ...plan, features: [...plan.features, newFeature.trim()] }
          : plan
      ));
      setNewFeature('');
    }
  };

  const handleRemoveFeature = (planId: string, featureIndex: number) => {
    setPlans(plans.map(plan => 
      plan.id === planId 
        ? { ...plan, features: plan.features.filter((_, index) => index !== featureIndex) }
        : plan
    ));
  };

  const handleAddLimitation = (planId: string) => {
    if (newLimitation.trim()) {
      setPlans(plans.map(plan => 
        plan.id === planId 
          ? { ...plan, limitations: [...plan.limitations, newLimitation.trim()] }
          : plan
      ));
      setNewLimitation('');
    }
  };

  const handleRemoveLimitation = (planId: string, limitationIndex: number) => {
    setPlans(plans.map(plan => 
      plan.id === planId 
        ? { ...plan, limitations: plan.limitations.filter((_, index) => index !== limitationIndex) }
        : plan
    ));
  };

  const formatPrice = (price: number) => {
    if (price === 0) return 'Free';
    return `₹${price.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <Link to="/admin" className="flex items-center text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <h2 className="text-xl font-bold text-gray-900">Pricing Management</h2>
        </div>
        <div className="p-6">
          <div className="space-y-2">
            <div className="text-sm text-gray-600 mb-2">Quick Actions</div>
            <button className="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition-all duration-300">
              View Public Pricing
            </button>
            <button className="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition-all duration-300">
              Revenue Analytics
            </button>
            <button className="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition-all duration-300">
              Subscriber Management
            </button>
            <button className="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition-all duration-300">
              Billing Settings
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Pricing Management</h1>
            <p className="text-gray-600">Manage subscription plans, pricing, and features</p>
          </div>
          <div className="flex space-x-4">
            <Link
              to="/pricing"
              className="group flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-105"
            >
              <Eye className="w-4 h-4 mr-2" />
              View Public Page
            </Link>
            <button className="group flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95">
              <Plus className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-90" />
              Add New Plan
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-gray-700">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">{stat.value}</p>
                    <p className="text-sm font-medium text-green-600 transition-colors duration-300 group-hover:scale-110">
                      {stat.change} from last month
                    </p>
                  </div>
                  <div className={`w-10 h-10 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pricing Plans */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div key={plan.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
              {/* Plan Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  {editingPlan === plan.id ? (
                    <input
                      type="text"
                      value={plan.name}
                      onChange={(e) => handleUpdatePlan(plan.id, 'name', e.target.value)}
                      className="text-xl font-bold text-gray-900 border-b border-blue-500 focus:outline-none"
                    />
                  ) : (
                    <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                  )}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleUpdatePlan(plan.id, 'isPopular', !plan.isPopular)}
                      className={`px-2 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                        plan.isPopular 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-800'
                      }`}
                    >
                      {plan.isPopular ? 'Popular' : 'Set Popular'}
                    </button>
                    <button
                      onClick={() => handleUpdatePlan(plan.id, 'isActive', !plan.isActive)}
                      className="transition-colors duration-300"
                    >
                      {plan.isActive ? (
                        <ToggleRight className="w-6 h-6 text-green-500" />
                      ) : (
                        <ToggleLeft className="w-6 h-6 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>

                {editingPlan === plan.id ? (
                  <textarea
                    value={plan.description}
                    onChange={(e) => handleUpdatePlan(plan.id, 'description', e.target.value)}
                    className="w-full text-gray-600 border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={2}
                  />
                ) : (
                  <p className="text-gray-600">{plan.description}</p>
                )}

                {/* Pricing */}
                <div className="mt-4">
                  <div className="flex items-center space-x-4">
                    <div>
                      <label className="block text-xs text-gray-500">Monthly</label>
                      {editingPlan === plan.id ? (
                        <input
                          type="number"
                          value={plan.monthlyPrice}
                          onChange={(e) => handleUpdatePlan(plan.id, 'monthlyPrice', parseInt(e.target.value) || 0)}
                          className="text-lg font-bold text-gray-900 border-b border-blue-500 focus:outline-none w-20"
                        />
                      ) : (
                        <div className="text-lg font-bold text-gray-900">{formatPrice(plan.monthlyPrice)}</div>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500">Yearly</label>
                      {editingPlan === plan.id ? (
                        <input
                          type="number"
                          value={plan.yearlyPrice}
                          onChange={(e) => handleUpdatePlan(plan.id, 'yearlyPrice', parseInt(e.target.value) || 0)}
                          className="text-lg font-bold text-gray-900 border-b border-blue-500 focus:outline-none w-20"
                        />
                      ) : (
                        <div className="text-lg font-bold text-gray-900">{formatPrice(plan.yearlyPrice)}</div>
                      )}
                    </div>
                  </div>
                  
                  {/* Trial Days */}
                  <div className="mt-2">
                    <label className="block text-xs text-gray-500">Trial Days</label>
                    {editingPlan === plan.id ? (
                      <input
                        type="number"
                        value={plan.trialDays}
                        onChange={(e) => handleUpdatePlan(plan.id, 'trialDays', parseInt(e.target.value) || 0)}
                        className="text-sm text-blue-600 border-b border-blue-500 focus:outline-none w-16"
                      />
                    ) : (
                      <div className="text-sm text-blue-600">{plan.trialDays} days</div>
                    )}
                  </div>
                </div>

                {/* Subscribers */}
                <div className="mt-4 flex items-center text-sm text-gray-500">
                  <Users className="w-4 h-4 mr-1" />
                  {plan.subscribers.toLocaleString()} subscribers
                </div>
              </div>

              {/* Features */}
              <div className="p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">Features</h4>
                    {editingPlan === plan.id && (
                      <button
                        onClick={() => handleAddFeature(plan.id)}
                        className="text-blue-600 hover:text-blue-700 text-sm"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  
                  {editingPlan === plan.id && (
                    <div className="mb-3">
                      <input
                        type="text"
                        value={newFeature}
                        onChange={(e) => setNewFeature(e.target.value)}
                        placeholder="Add new feature..."
                        className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        onKeyPress={(e) => e.key === 'Enter' && handleAddFeature(plan.id)}
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">• {feature}</span>
                        {editingPlan === plan.id && (
                          <button
                            onClick={() => handleRemoveFeature(plan.id, index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Limitations */}
                {plan.limitations.length > 0 && (
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">Limitations</h4>
                      {editingPlan === plan.id && (
                        <button
                          onClick={() => handleAddLimitation(plan.id)}
                          className="text-blue-600 hover:text-blue-700 text-sm"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    
                    {editingPlan === plan.id && (
                      <div className="mb-3">
                        <input
                          type="text"
                          value={newLimitation}
                          onChange={(e) => setNewLimitation(e.target.value)}
                          placeholder="Add new limitation..."
                          className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          onKeyPress={(e) => e.key === 'Enter' && handleAddLimitation(plan.id)}
                        />
                      </div>
                    )}

                    <div className="space-y-2">
                      {plan.limitations.map((limitation, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <span className="text-red-600">• {limitation}</span>
                          {editingPlan === plan.id && (
                            <button
                              onClick={() => handleRemoveLimitation(plan.id, index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  {editingPlan === plan.id ? (
                    <>
                      <button
                        onClick={() => handleSavePlan(plan.id)}
                        className="flex-1 flex items-center justify-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        Save
                      </button>
                      <button
                        onClick={() => setEditingPlan(null)}
                        className="flex-1 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-105"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEditPlan(plan.id)}
                        className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </button>
                      <button className="flex items-center justify-center px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-105">
                        <Settings className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPricing;