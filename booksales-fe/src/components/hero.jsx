/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Search, ShoppingBag, User } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">

      {/* Hero Content */}
      <div className="relative px-6 md:px-12 lg:px-20 pt-10 pb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Search Bar */}
            <div className="mb-8">
              <div className="relative max-w-md">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full pl-12 pr-4 py-3 bg-white rounded-full shadow-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-4">
              Looking for Special Books?
              <br />
              <span className="text-yellow-600">Discover the Unfound.</span>
            </h1>

            <p className="text-slate-600 mb-8 max-w-lg">
              Unearth rare and timeless books from around the world.
              <br />
              Find the stories that history almost forgot.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-6 py-3 bg-slate-900 text-white font-semibold rounded-full hover:bg-slate-800 transition-all shadow-lg"
              >
                Start Exploring
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-6 py-3 bg-white text-slate-900 font-semibold rounded-full border border-slate-300 hover:border-slate-400 transition-all shadow-md"
              >
                Browse Collections
              </motion.a>
            </div>
          </motion.div>

          {/* Right Illustration with Spotlight */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative flex justify-center"
          >
            {/* ANIMASI LAMPU SPOTLIGHT */}
            <div className="absolute inset-0 -top-32 -right-32 w-full h-full pointer-events-none overflow-hidden">
              <motion.div
                animate={{
                  rotate: [0, 5, 0, -5, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-0 right-0 w-96 h-96 bg-yellow-400 rounded-full filter blur-3xl opacity-40"
              />
              <motion.div
                animate={{
                  x: [0, 20, 0, -20, 0],
                  y: [0, -20, 0, 20, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-10 right-10 w-64 h-64 bg-amber-300 rounded-full filter blur-2xl opacity-30"
              />
            </div>

            {/* Ilustrasi dengan Gambar Lokal */}
            <div className="relative z-10">
              <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 p-6 md:p-8 rounded-3xl">
                <div className="">
                  
                  {/* GAMBAR ORANG BACA BUKU */}
                  <div className="relative rounded-xl overflow-hidden">
                    <img
                      src="/images/read-book.png"
                      alt="Person reading a rare book"
                      className="w-full h-auto object-cover max-h-96 md:max-h-none"
                    />
                    
                    {/* Efek kilau di buku (opsional) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white opacity-20 pointer-events-none"></div>
                  </div>

                  {/* Buku di tangan (overlay kecil) */}
                  <div className="absolute bottom-6 left-8 md:bottom-8 md:left-12 w-28 h-40 md:w-32 md:h-48 bg-white rounded-lg shadow-xl transform rotate-12 overflow-hidden">
                    <img
                      src="/images/book-cover.png"
                      alt="Book in hand"
                      className="w-full h-full object-cover scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black opacity-10"></div>
                  </div>

                  {/* Efek cahaya lembut di atas gambar */}
                  <motion.div
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-yellow-200 to-transparent opacity-40 rounded-t-2xl"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 max-w-7xl mx-auto"
        >
          <h3 className="text-xl font-semibold text-slate-900 mb-6">What Collectors Say?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "David R.",
                role: "Book Collector",
                text: "I searched for this book for 2 years. Found it here in 12 minutes. Absolutely incredible!",
                rating: 5,
              },
              {
                name: "Emma L.",
                role: "Historian",
                text: "Holding a first edition of my favorite novel felt surreal. Thank you for making this possible!",
                rating: 5,
              },
              {
                name: "John M.",
                role: "Literature Professor",
                text: "A hidden gem for rare book lovers. Their collection is unmatched.",
                rating: 5,
              },
              {
                name: "Mia K.",
                role: "Avid Reader",
                text: "Incredible selection. Found a signed copy I thought was lost forever.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all"
              >
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-slate-300 to-slate-400 rounded-full mr-3"></div>
                  <div>
                    <p className="font-semibold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-500 text-sm">★</span>
                  ))}
                </div>
                <p className="text-slate-600 text-sm italic">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}