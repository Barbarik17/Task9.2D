import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code2, LogOut, User, Plus, BarChart3 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function Navbar() {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <Code2 className="w-6 h-6 text-gray-900 group-hover:text-blue-600 transition-colors" />
            <span className="text-xl font-semibold text-gray-900">DEV@Deakin</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              to="/posts"
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm font-medium"
            >
              Posts
            </Link>
            <Link
              to="/plans"
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm font-medium"
            >
              Plans
            </Link>

            {user ? (
              <>
                {profile?.subscription_tier === 'premium' && (
                  <Link
                    to="/analytics"
                    className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 transition-colors text-sm font-medium"
                  >
                    <BarChart3 className="w-4 h-4" />
                    <span>Analytics</span>
                  </Link>
                )}
                <Link
                  to="/create"
                  className="flex items-center space-x-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create</span>
                </Link>
                <div className="flex items-center space-x-3">
                  <Link
                    to="/profile"
                    className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    <User className="w-5 h-5" />
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-gray-900 transition-colors text-sm font-medium"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
