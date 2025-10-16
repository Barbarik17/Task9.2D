import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function PaymentSuccess() {
  const { refreshProfile } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      refreshProfile();
    }, 2000);

    return () => clearTimeout(timer);
  }, [refreshProfile]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-green-600" />
          </motion.div>

          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Welcome to Premium!
          </h1>
          <p className="text-gray-600 mb-8">
            Your subscription is now active. Enjoy all premium features!
          </p>

          <div className="space-y-3">
            <Link
              to="/create"
              className="group flex items-center justify-center space-x-2 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              <span>Create Your First Premium Post</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/analytics"
              className="block w-full border-2 border-gray-300 text-gray-900 py-3 rounded-lg hover:border-gray-400 transition-colors font-semibold"
            >
              View Analytics Dashboard
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
