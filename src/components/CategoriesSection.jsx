import { motion } from 'framer-motion';
import { categories } from '../data/categories';
import { ArrowRight } from 'lucide-react';

const CategoriesSection = () => {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            Shop by Category
          </h2>
          <p className="text-white/80 text-lg font-light">
            Explore our curated collections
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:border-white/40 transition-all cursor-pointer"
            >
              <div className="aspect-[3/2] overflow-hidden">
                <motion.img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 via-pink-900/70 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-semibold mb-2">{category.name}</h3>
                <p className="text-white/90 mb-3 text-sm">{category.description}</p>
                <div className="flex items-center justify-between">
                  <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                    {category.offer}
                  </span>
                  <span className="text-sm text-white/80">
                    {category.count} items
                  </span>
                </div>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="mt-4 flex items-center gap-2 text-white font-medium group-hover:text-yellow-200 transition-colors"
                >
                  Shop Now <ArrowRight size={18} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
