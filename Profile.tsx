import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Crown, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export function Profile() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-20 flex items-center justify-center">
        <div className="text-gray-600">Loading profile...</div>
      </div>
    );
  }

  const isPremium = profile.subscription_tier === 'premium';

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className={`h-32 ${isPremium ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-gray-200'}`} />

            <div className="px-8 pb-8">
              <div className="flex items-start justify-between -mt-16 mb-6">
                <div className="w-32 h-32 bg-white rounded-2xl shadow-lg flex items-center justify-center border-4 border-white">
                  {profile.avatar_url ? (
                    <img
                      src={profile.avatar_url}
                      alt={profile.full_name || 'User'}
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  ) : (
                    <User className="w-16 h-16 text-gray-400" />
                  )}
                </div>

                {isPremium && (
                  <div className="mt-4 flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg">
                    <Crown className="w-4 h-4" />
                    <span className="font-semibold">Premium Member</span>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {profile.full_name || 'Anonymous User'}
                  </h1>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span>{profile.email}</span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-1">Account Type</p>
                    <p className="text-lg font-semibold text-gray-900 capitalize">
                      {profile.subscription_tier}
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-1">Member Since</p>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-600" />
                      <p className="text-lg font-semibold text-gray-900">
                        {format(new Date(profile.created_at), 'MMM yyyy')}
                      </p>
                    </div>
                  </div>
                </div>

                {!isPremium && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Upgrade to Premium
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Unlock custom themes, advanced analytics, and more premium features.
                    </p>
                    <Link
                      to="/plans"
                      className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                    >
                      View Plans
                    </Link>
                  </div>
                )}

                {isPremium && profile.subscription_ends_at && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Subscription Status
                    </h3>
                    <p className="text-gray-600">
                      Your premium subscription renews on{' '}
                      {format(new Date(profile.subscription_ends_at), 'MMMM d, yyyy')}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
