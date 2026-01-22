import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2 } from 'lucide-react';

const ShoppingCart = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-purple-900/40 backdrop-blur-sm z-40"
          />
          
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-gradient-to-br from-purple-900/95 via-pink-900/95 to-blue-900/95 backdrop-blur-lg shadow-2xl z-50 flex flex-col border-l border-white/20"
          >
            <div className="p-6 border-b border-white/20 flex items-center justify-between">
              <h2 className="text-2xl font-light text-white">Shopping Cart</h2>
              <motion.button
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 text-white/80 hover:text-white transition-colors"
              >
                <X size={24} />
              </motion.button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <p className="text-white/80 font-light text-lg mb-2">
                    Your cart is empty
                  </p>
                  <p className="text-white/60 text-sm">
                    Add items to get started
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20"
                    >
                      <div className="w-20 h-24 rounded overflow-hidden bg-white/10 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-light text-white mb-1">
                            {item.name}
                          </h3>
                          <p className="text-sm text-white/80">
                            ${item.price}
                          </p>
                        </div>
                        
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <motion.button
                              whileTap={{ scale: 0.9 }}
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              className="p-1 rounded border border-white/30 text-white/80 hover:bg-white/20 hover:text-white transition-colors"
                            >
                              <Minus size={14} />
                            </motion.button>
                            <span className="w-8 text-center text-white">
                              {item.quantity}
                            </span>
                            <motion.button
                              whileTap={{ scale: 0.9 }}
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="p-1 rounded border border-white/30 text-white/80 hover:bg-white/20 hover:text-white transition-colors"
                            >
                              <Plus size={14} />
                            </motion.button>
                          </div>
                          
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => onRemoveItem(item.id)}
                            className="p-1 text-white/70 hover:text-red-300 transition-colors"
                          >
                            <Trash2 size={16} />
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
            
            {cartItems.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-6 border-t border-white/20 bg-white/10 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-lg font-light text-white/80">Total</span>
                  <span className="text-2xl font-light text-white">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-light text-lg rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
                >
                  Checkout
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ShoppingCart;
