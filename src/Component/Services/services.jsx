// 'use client'

// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { motion, AnimatePresence } from 'framer-motion'
// import InfiniteSlider from 'react-infinite-slider-component' // Make sure to install this package
// import {
//   ChevronLeft,
//   ChevronRight,
//   Code,
//   Smartphone,
//   Brain,
//   Database,
//   BarChart3,
//   Megaphone
// } from 'lucide-react'

// export default function Services() {
//   const navigate = useNavigate();
//   const [currentSlide, setCurrentSlide] = useState(0)

//   const services = [
//     {
//       id: 1,
//       title: 'AI Solutions',
//       description: 'Leverage cutting-edge artificial intelligence to automate processes, enhance decision-making, and unlock new business opportunities.',
//       icon: Brain,
//       color: 'from-indigo-600 to-blue-600',
//       technologies: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision'],
//     },
//     {
//       id: 2,
//       title: 'Web Development',
//       description: 'Create responsive, scalable web applications that engage users and drive business growth with modern technologies.',
//       icon: Code,
//       color: 'from-pink-600 to-red-600',
//       technologies: ['React', 'Next.js', 'Node.js', 'TypeScript'],
//     },
//     {
//       id: 3,
//       title: 'Mobile App Development',
//       description: 'Build feature-rich mobile applications for iOS and Android that provide exceptional user experiences.',
//       icon: Smartphone,
//       color: 'from-amber-600 to-orange-600',
//       technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
//     },
//     {
//       id: 4,
//       title: 'Data Analytics',
//       description: 'Transform raw data into actionable insights with our advanced analytics and business intelligence solutions.',
//       icon: BarChart3,
//       color: 'from-green-600 to-emerald-600',
//       technologies: ['Python', 'R', 'Tableau', 'Power BI'],
//     },
//     {
//       id: 5,
//       title: 'Cloud Infrastructure',
//       description: 'Deploy and scale your applications with reliable, secure cloud infrastructure and DevOps solutions.',
//       icon: Database,
//       color: 'from-purple-600 to-pink-600',
//       technologies: ['AWS', 'Azure', 'GCP', 'Docker'],
//     },
//   ]

//   // Service Card component for the scrollable strip
//   const ServiceCard = ({ service, index }) => {
//     const Icon = service.icon
    
//     return (
//       <motion.div
//         initial={{ opacity: 0, scale: 0.9 }}
//         whileInView={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.5, delay: index * 0.1 }}
//         whileHover={{ 
//           y: -8,
//           transition: { duration: 0.2 }
//         }}
//         className="group relative w-[280px] md:w-[320px] flex-shrink-0 cursor-pointer"
//         onClick={() => setCurrentSlide(services.findIndex(s => s.id === service.id))}
//       >
//         <div className="relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 h-full">
//           {/* Glow effect on hover */}
//           <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`} />
          
//           {/* Icon */}
//           <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
//             <Icon size={28} className="text-white" />
//           </div>
          
//           {/* Content */}
//           <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
//             {service.title}
//           </h3>
          
//           <p className="text-gray-400 text-sm leading-relaxed mb-4">
//             {service.description.substring(0, 100)}...
//           </p>
          
//           {/* Tech tags */}
//           <div className="flex flex-wrap gap-1.5 mt-3">
//             {service.technologies.slice(0, 3).map((tech, idx) => (
//               <span key={idx} className="text-[10px] px-2 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400">
//                 {tech}
//               </span>
//             ))}
//           </div>
          
//           {/* Arrow indicator */}
//           <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//             <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
//               <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//               </svg>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//     )
//   }

//   const Icon = services[currentSlide].icon

//   const next = () => {
//     setCurrentSlide((prev) => (prev + 1) % services.length)
//   }

//   const prev = () => {
//     setCurrentSlide((prev) => (prev - 1 + services.length) % services.length)
//   }

//   return (
//     <section id="services" className="py-28 bg-[#05070D] px-6 md:px-12 relative overflow-hidden">
//       <div>hihuhumljkhgfdsadfghyujiokpl</div>
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-600/20 blur-[120px] rounded-full" />
//       <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/20 blur-[100px] rounded-full" />

//       <div className="relative max-w-7xl mx-auto px-6 z-10">
//         {/* Services Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 28 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="text-center mb-8"
//         >
//           <span
//             className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium tracking-widest mb-5"
//             style={{
//               background: 'rgba(124,58,237,0.1)',
//               border: '1px solid rgba(124,58,237,0.3)',
//               color: '#A78BFA',
//               fontFamily: 'monospace',
//             }}
//           >
//             <Megaphone size={11} />
//             WHAT WE DO
//           </span>

//           <h2
//             className="text-4xl md:text-5xl font-black mb-4"
//             style={{ fontFamily: "'Syne', sans-serif" }}
//           >
//             Ideal{' '}
//             <span
//               style={{
//                 background: 'linear-gradient(135deg, #0E6BA8, #38BDF8)',
//                 WebkitBackgroundClip: 'text',
//                 WebkitTextFillColor: 'transparent',
//                 backgroundClip: 'text',
//               }}
//             >
//               Solutions
//             </span>
//             {' '}For You
//           </h2>

//           <p
//             className="text-gray-500 max-w-xl mx-auto text-base"
//             style={{ fontFamily: "'DM Sans', sans-serif" }}
//           >
//             From concept to deployment — we craft digital experiences that elevate your brand and drive results.
//           </p>

//           <div
//             className="mx-auto mt-6 h-px w-24"
//             style={{ background: 'linear-gradient(90deg,transparent,#7C3AED,#A78BFA,transparent)' }}
//           />
//         </motion.div>

//         {/* Scrollable Services Strip */}
//         <div className="mb-16">
//           <div
//             className="relative"
//             style={{
//               maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
//               WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
//             }}
//           >
//             <div className="flex gap-4 overflow-x-auto pb-8 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
//               {services.map((service, i) => (
//                 <ServiceCard key={service.title} service={service} index={i} />
//               ))}
//             </div>
//           </div>

//           {/* Scroll hint */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             transition={{ duration: 0.6, delay: 0.4 }}
//             viewport={{ once: true }}
//             className="flex items-center gap-4 mt-6 justify-center"
//           >
//             <div
//               className="h-px flex-1 max-w-[100px]"
//               style={{ background: 'linear-gradient(to right, transparent, rgba(124,58,237,0.2))' }}
//             />
//             <p
//               className="text-xs tracking-[0.2em] uppercase"
//               style={{ color: 'rgba(148,163,184,0.3)', fontFamily: 'monospace' }}
//             >
//               Scroll to explore · click any card
//             </p>
//             <div
//               className="h-px flex-1 max-w-[100px]"
//               style={{ background: 'linear-gradient(to left, transparent, rgba(124,58,237,0.2))' }}
//             />
//           </motion.div>
//         </div>

//         {/* Featured Service Detail Section */}
//         <div className="relative mt-16">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="text-center mb-8"
//           >
//             <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
//               Featured Service
//             </h3>
//             <p className="text-gray-400">Detailed breakdown of our highlighted solution</p>
//           </motion.div>

//           {/* Detailed Card */}
//           <div className="relative">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={currentSlide}
//                 initial={{ opacity: 0, x: 120, scale: 0.95 }}
//                 animate={{ opacity: 1, x: 0, scale: 1 }}
//                 exit={{ opacity: 0, x: -120, scale: 0.95 }}
//                 transition={{ duration: 0.6, ease: 'easeInOut' }}
//                 className="grid md:grid-cols-2 gap-10 items-center 
//                 bg-white/5 backdrop-blur-xl border border-white/10 
//                 rounded-3xl p-8 md:p-12 relative overflow-hidden"
//               >
//                 {/* Glow Effect */}
//                 <div
//                   className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${services[currentSlide].color} opacity-10 blur-2xl`}
//                 />

//                 {/* LEFT CONTENT */}
//                 <div className="relative z-10">
//                   <motion.div
//                     initial={{ scale: 0.8, opacity: 0 }}
//                     animate={{ scale: 1, opacity: 1 }}
//                     className={`w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-to-br ${services[currentSlide].color} mb-6`}
//                   >
//                     <Icon size={30} className="text-white" />
//                   </motion.div>

//                   <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
//                     {services[currentSlide].title}
//                   </h3>

//                   <p className="text-gray-400 text-lg mb-8 leading-relaxed">
//                     {services[currentSlide].description}
//                   </p>

//                   {/* Tech Stack */}
//                   <div className="mb-8">
//                     <p className="text-sm text-white/70 mb-3 uppercase tracking-wider">
//                       Technologies
//                     </p>

//                     <div className="flex flex-wrap gap-2">
//                       {services[currentSlide].technologies.map((tech, idx) => (
//                         <motion.span
//                           key={idx}
//                           initial={{ opacity: 0, y: 10 }}
//                           animate={{ opacity: 1, y: 0 }}
//                           transition={{ delay: idx * 0.08 }}
//                           className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white/80"
//                         >
//                           {tech}
//                         </motion.span>
//                       ))}
//                     </div>
//                   </div>

//                   {/* CTA */}
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     onClick={() => navigate('/about')}
//                     className={`px-6 py-3 rounded-full bg-gradient-to-r ${services[currentSlide].color} text-white font-semibold shadow-lg`}
//                   >
//                     Learn More
//                   </motion.button>
//                 </div>

//                 {/* RIGHT VISUAL */}
//                 <div className="relative hidden md:flex items-center justify-center">
//                   <div
//                     className={`absolute w-72 h-72 rounded-full bg-gradient-to-br ${services[currentSlide].color} blur-3xl opacity-30`}
//                   />
//                   <Icon size={120} className="text-white/80 z-10" />
//                 </div>
//               </motion.div>
//             </AnimatePresence>

//             {/* Navigation */}
//             <div className="flex items-center justify-between mt-12">
//               <div className="flex gap-4">
//                 <motion.button
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.9 }}
//                   onClick={prev}
//                   className="p-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-lg hover:bg-white/10 transition-colors"
//                 >
//                   <ChevronLeft size={24} className="text-white" />
//                 </motion.button>

//                 <motion.button
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.9 }}
//                   onClick={next}
//                   className="p-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-lg hover:bg-white/10 transition-colors"
//                 >
//                   <ChevronRight size={24} className="text-white" />
//                 </motion.button>
//               </div>

//               {/* Counter */}
//               <div className="text-gray-400 font-semibold">
//                 <span className="text-white font-bold">{currentSlide + 1}</span> /{' '}
//                 {services.length}
//               </div>
//             </div>

//             {/* Dots */}
//             <div className="flex justify-center gap-2 mt-8">
//               {services.map((_, idx) => (
//                 <motion.button
//                   key={idx}
//                   onClick={() => setCurrentSlide(idx)}
//                   whileHover={{ scale: 1.2 }}
//                   className={`h-2 rounded-full transition-all duration-300 ${
//                     idx === currentSlide ? 'bg-white w-8' : 'bg-white/30 w-2'
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         .scrollbar-hide::-webkit-scrollbar {
//           display: none;
//         }
//       `}</style>
//     </section>
//   )
// }