import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Search, X, Heart, User, Menu } from 'lucide-react';
import { Users, Baby } from 'lucide-react';
import Logo from './Logo';

const Navbar = ({ cartCount, onCartClick, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
      className="sticky top-0 z-50 bg-gradient-to-r from-purple-600/95 via-pink-600/95 to-blue-600/95 backdrop-blur-sm border-b border-white/20 shadow-lg relative w-full overflow-x-hidden max-w-full"
    >
      <div className="w-full px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4">
        {/* Mobile Layout */}
        <div className="md:hidden w-full">
          {/* Phone-first header row: logo always visible + cart always visible */}
          <div className="grid grid-cols-[auto,1fr,auto] items-center gap-2 w-full min-w-0">
            <div className="flex items-center flex-shrink-0">
              <Logo />
            </div>

            <div className="flex items-center justify-center min-w-0">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMobileMenuOpen((v) => !v)}
                className="px-2 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-white/90 text-xs font-medium flex items-center gap-1.5 max-w-full"
                aria-label="Open menu"
                aria-expanded={isMobileMenuOpen}
              >
                <Menu size={14} className="text-white" />
                <span className="truncate">Menu</span>
              </motion.button>
            </div>

            <div className="flex items-center justify-end gap-1 flex-shrink-0">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsSearchOpen(true)}
                className="p-1.5 bg-white/20 backdrop-blur-sm rounded-full"
                title="Search"
              >
                <Search size={14} className="text-white" />
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onCartClick}
                className="relative p-1.5 bg-white/20 backdrop-blur-sm rounded-full"
                title="Cart"
              >
                <ShoppingBag size={14} className="text-white" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 bg-yellow-400 text-purple-900 text-[8px] rounded-full w-3.5 h-3.5 flex items-center justify-center font-semibold leading-none"
                  >
                    {cartCount > 9 ? '9+' : cartCount}
                  </motion.span>
                )}
              </motion.button>
            </div>
          </div>

          {/* Collapsible mobile menu (categories + extra widgets) */}
          {isMobileMenuOpen && (
            <div className="mt-2 rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm p-2">
              <div className="flex items-center justify-between gap-2 mb-2">
                <p className="text-white/90 text-xs font-semibold">Shop</p>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 bg-white/20 rounded-full"
                  aria-label="Close menu"
                >
                  <X size={14} className="text-white" />
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedCategory('men');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-2 rounded-full transition-all ${
                    selectedCategory === 'men'
                      ? 'bg-white/30 text-white'
                      : 'bg-white/10 text-white/90'
                  }`}
                >
                  <Users size={14} />
                  <span className="text-xs font-medium">Men</span>
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedCategory('women');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-2 rounded-full transition-all ${
                    selectedCategory === 'women'
                      ? 'bg-white/30 text-white'
                      : 'bg-white/10 text-white/90'
                  }`}
                >
                  <Users size={14} />
                  <span className="text-xs font-medium">Women</span>
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedCategory('kids');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-2 rounded-full transition-all ${
                    selectedCategory === 'kids'
                      ? 'bg-white/30 text-white'
                      : 'bg-white/10 text-white/90'
                  }`}
                >
                  <Baby size={14} />
                  <span className="text-xs font-medium">Kids</span>
                </motion.button>
              </div>

              <div className="mt-2 pt-2 border-t border-white/20 flex items-center gap-2">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-1.5 px-2.5 py-2 bg-white/10 rounded-full text-white/90 text-xs font-medium"
                  title="Wishlist"
                >
                  <Heart size={14} />
                  <span>Wishlist</span>
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-1.5 px-2.5 py-2 bg-white/10 rounded-full text-white/90 text-xs font-medium"
                  title="Profile"
                >
                  <User size={14} />
                  <span>Profile</span>
                </motion.button>
              </div>
            </div>
          )}
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between gap-4 w-full">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 lg:gap-6"
          >
            <Logo />
            
            {/* Category Icons: Men, Women, Kids */}
            <div className="flex items-center gap-2 lg:gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedCategory('men')}
                className={`flex items-center gap-2 px-2 lg:px-3 py-2 rounded-full transition-all ${
                  selectedCategory === 'men'
                    ? 'bg-white/30 text-white'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                <Users size={18} className="lg:w-5 lg:h-5" />
                <span className="text-xs lg:text-sm font-medium">Men</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedCategory('women')}
                className={`flex items-center gap-2 px-2 lg:px-3 py-2 rounded-full transition-all ${
                  selectedCategory === 'women'
                    ? 'bg-white/30 text-white'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                <Users size={18} className="lg:w-5 lg:h-5" />
                <span className="text-xs lg:text-sm font-medium">Women</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedCategory('kids')}
                className={`flex items-center gap-2 px-2 lg:px-3 py-2 rounded-full transition-all ${
                  selectedCategory === 'kids'
                    ? 'bg-white/30 text-white'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                <Baby size={18} className="lg:w-5 lg:h-5" />
                <span className="text-xs lg:text-sm font-medium">Kids</span>
              </motion.button>
            </div>
          </motion.div>

          <div className="flex items-center gap-2 lg:gap-4 flex-shrink-0">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsSearchOpen(true)}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
              title="Search"
            >
              <Search size={20} className="lg:w-6 lg:h-6 text-white" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
              title="Wishlist"
            >
              <Heart size={20} className="lg:w-6 lg:h-6 text-white" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
              title="Profile"
            >
              <User size={20} className="lg:w-6 lg:h-6 text-white" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCartClick}
              className="relative p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
              title="Cart"
            >
              <ShoppingBag size={20} className="lg:w-6 lg:h-6 text-white" />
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
          exit={{ opacity: 0, height: 0 }}
          className="absolute left-0 right-0 top-full z-50 border-b border-white/20 bg-gradient-to-r from-purple-600/98 via-pink-600/98 to-blue-600/98 shadow-lg w-full"
        >
          <motion.form
            onSubmit={handleSearch}
            className="max-w-2xl mx-auto px-2 sm:px-4 md:px-6 py-3 md:py-4"
          >
            <div className="flex flex-col bg-[#F5F5F5] border border-gray-200 overflow-hidden">
              <div className="flex items-center">
                <div className="px-3 sm:px-4 py-2 sm:py-3 bg-[#F5F5F5] border-r border-gray-300">
                  <Search size={18} className="sm:w-5 sm:h-5 text-[#7A7088]" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products, brands and more"
                  className="flex-1 px-2 sm:px-4 py-2 sm:py-3 bg-[#F5F5F5] text-sm sm:text-base text-[#707070] placeholder-[#707070] focus:outline-none"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="px-2 sm:px-3 py-2 sm:py-3 text-[#707070] hover:text-[#7A7088] transition-colors"
                >
                  <X size={18} className="sm:w-5 sm:h-5" />
                </button>
              </div>
              <div className="px-3 sm:px-4 py-1.5 sm:py-2 border-t border-gray-200">
                <p className="text-[10px] sm:text-xs text-[#707070] italic">Search what you heart desires</p>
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
