import { motion } from 'framer-motion';
import { Mail, Phone, Instagram, Twitter, Youtube, Facebook, Smartphone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-purple-900/90 via-pink-900/80 to-blue-900/90 border-t border-white/20 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left"
          >
            <h3 className="text-2xl font-light text-white mb-6">
              In case of any concern, Contact Us
            </h3>
            
            <div className="flex flex-col gap-4">
              <motion.a
                href="mailto:support@arua.com"
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <Mail size={20} />
                <span>support@arua.com</span>
              </motion.a>
              <motion.a
                href="tel:+918296487454"
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <Phone size={20} />
                <span>+91 82964 87454</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Download Apps Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <h3 className="text-xl font-light text-white mb-4 flex items-center justify-center md:justify-start gap-2">
              <Smartphone size={24} />
              Download it
            </h3>
            <div className="flex flex-col gap-3 items-center md:items-start">
              <motion.a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 hover:bg-white/20 transition-all"
              >
                <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                  <span className="text-xs font-bold text-purple-900">G</span>
                </div>
                <div className="text-left">
                  <p className="text-xs text-white/60">Get it on</p>
                  <p className="text-sm font-semibold text-white">Google Play</p>
                </div>
              </motion.a>
              <motion.a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 hover:bg-white/20 transition-all"
              >
                <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                  <span className="text-lg">🍎</span>
                </div>
                <div className="text-left">
                  <p className="text-xs text-white/60">Download on the</p>
                  <p className="text-sm font-semibold text-white">App Store</p>
                </div>
              </motion.a>
            </div>
          </motion.div>

          {/* Social Media Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center md:text-right"
          >
            <h3 className="text-xl font-light text-white mb-4">Connect with us</h3>
            <div className="flex items-center justify-center md:justify-end gap-4">
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/20 transition-all"
                title="Instagram"
              >
                <Instagram size={24} className="text-white" />
              </motion.a>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/20 transition-all"
                title="Twitter"
              >
                <Twitter size={24} className="text-white" />
              </motion.a>
              <motion.a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/20 transition-all"
                title="YouTube"
              >
                <Youtube size={24} className="text-white" />
              </motion.a>
              <motion.a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/20 transition-all"
                title="Facebook"
              >
                <Facebook size={24} className="text-white" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center">
          <p className="text-white/70 text-sm mb-2">
            © 2026 www.arua.com. All rights reserved.
          </p>
          <p className="text-white/70 text-sm">
            A ARUA company
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
