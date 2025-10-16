import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      'Create basic posts',
      'Markdown support',
      'Code syntax highlighting',
      'Public post viewing',
      'Community engagement',
    ],
    cta: 'Current Plan',
    tier: 'free',
  },
  {
    name: 'Premium',
    price: '$9.99',
    period: 'per month',
    description: 'For serious developers',
    features: [
      'Everything in Free',
      'Custom post banners',
      'Custom theme colors',
      'Advanced content controls',
      'Detailed analytics dashboard',
      'Post performance insights',
      'Engagement metrics',
      'Priority support',
    ],
    cta: 'Go Premium',
    tier: 'premium',
    popular: true,
  },
];

export function Plans() {
  const { user, profile } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start free and upgrade when you're ready to unlock advanced features
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-white rounded-2xl shadow-sm border-2 p-8 ${
                plan.popular
                  ? 'border-blue-600 shadow-lg'
                  : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Sparkles className="w-4 h-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold text-gray-900">
                    {plan.price}
                  </span>
                  <span className="ml-2 text-gray-600">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-0.5">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        plan.popular ? 'bg-blue-100' : 'bg-gray-100'
                      }`}>
                        <Check className={`w-3 h-3 ${
                          plan.popular ? 'text-blue-600' : 'text-gray-600'
                        }`} />
                      </div>
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {user ? (
                profile?.subscription_tier === plan.tier ? (
                  <button
                    disabled
                    className="w-full py-3 rounded-lg border-2 border-gray-300 text-gray-500 font-semibold cursor-not-allowed"
                  >
                    Current Plan
                  </button>
                ) : plan.tier === 'premium' ? (
                  <Link
                    to="/payment"
                    className={`block w-full py-3 rounded-lg text-center font-semibold transition-all ${
                      plan.popular
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'border-2 border-gray-300 text-gray-900 hover:border-gray-400'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                ) : (
                  <button
                    disabled
                    className="w-full py-3 rounded-lg border-2 border-gray-300 text-gray-500 font-semibold cursor-not-allowed"
                  >
                    Downgrade Unavailable
                  </button>
                )
              ) : (
                <Link
                  to="/signup"
                  className={`block w-full py-3 rounded-lg text-center font-semibold transition-all ${
                    plan.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'border-2 border-gray-300 text-gray-900 hover:border-gray-400'
                  }`}
                >
                  Get Started
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600">
            All plans include our core features. Upgrade or downgrade anytime.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
