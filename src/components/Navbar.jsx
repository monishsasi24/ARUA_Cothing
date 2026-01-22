import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Search, X, Heart, User } from 'lucide-react';
import { Users, Baby } from 'lucide-react';
import Logo from './Logo';

const Navbar = ({ cartCount, onCartClick, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  return (
    <>
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-gradient-to-r from-purple-600/95 via-pink-600/95 to-blue-600/95 backdrop-blur-sm border-b border-white/20 shadow-lg relative"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-6"
          >
            <Logo />
            
            {/* Category Icons: Men, Women, Kids */}
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedCategory('men')}
                className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all ${
                  selectedCategory === 'men'
                    ? 'bg-white/30 text-white'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                <Users size={20} />
                <span className="text-sm font-medium">Men</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedCategory('women')}
                className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all ${
                  selectedCategory === 'women'
                    ? 'bg-white/30 text-white'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                <Users size={20} />
                <span className="text-sm font-medium">Women</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedCategory('kids')}
                className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all ${
                  selectedCategory === 'kids'
                    ? 'bg-white/30 text-white'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                <Baby size={20} />
                <span className="text-sm font-medium">Kids</span>
              </motion.button>
            </div>
          </motion.div>

          <div className="flex-1" />

          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsSearchOpen(true)}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
              title="Search"
            >
              <Search size={24} className="text-white" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
              title="Wishlist"
            >
              <Heart size={24} className="text-white" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
              title="Profile"
            >
              <User size={24} className="text-white" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCartClick}
              className="relative p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
              title="Cart"
            >
              <ShoppingBag size={24} className="text-white" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-yellow-400 text-purple-900 text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold"
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Expanded search overlay */}
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="absolute left-0 right-0 top-full z-50 border-b border-white/20 bg-gradient-to-r from-purple-600/98 via-pink-600/98 to-blue-600/98 shadow-lg"
        >
          <motion.form
            onSubmit={handleSearch}
            className="max-w-2xl mx-auto px-6 py-4"
          >
            <div className="flex flex-col bg-[#F5F5F5] border border-gray-200 rounded-lg overflow-hidden">
              <div className="flex items-center">
                <div className="px-4 py-3 bg-[#F5F5F5] border-r border-gray-300">
                  <Search size={20} className="text-[#7A7088]" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products, brands and more"
                  className="flex-1 px-4 py-3 bg-[#F5F5F5] text-[#707070] placeholder-[#707070] focus:outline-none"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="px-3 py-3 text-[#707070] hover:text-[#7A7088] transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="px-4 py-2 border-t border-gray-200">
                <p className="text-xs text-[#707070] italic">Search what you heart desires</p>
              </div>
            </div>
          </motion.form>
        </motion.div>
      )}
    </motion.nav>
    </>
  );
};

export default Navbar;
