import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome } from 'react-icons/fa';
import PageTransition from '../components/PageTransition';

const NotFound = () => {
  return (
    <PageTransition className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto"
        >
          <h1 className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-4">
            404
          </h1>
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Page Not Found</h2>
          <p className="text-slate-500 mb-8">
            Oops! The page you are looking for doesn't exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-slate-800 text-white font-medium hover:bg-indigo-600 hover:-translate-y-1 transition-all shadow-lg shadow-slate-200"
          >
            <FaHome /> Back to Home
          </Link>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default NotFound;
