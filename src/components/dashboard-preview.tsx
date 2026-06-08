"use client";

import { motion } from "framer-motion";
import { 
  Bell, 
  MapPin, 
  Package, 
  ShoppingCart, 
  Users, 
  BookOpen, 
  Wallet, 
  Gift, 
  Store, 
  Tag, 
  Ticket, 
  MessageSquare,
  LayoutDashboard,
  Truck,
  Bot,
  Box
} from "lucide-react";
import { cn } from "@/lib/utils";

export function DashboardPreview() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-cream relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-saffron/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-sky-200/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 md:mb-16 px-2 sm:px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-serif text-navy mb-4"
          >
            A Dashboard Built for Control
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-1 bg-saffron mx-auto rounded-full mb-6"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-gray-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-sans"
          >
            Experience complete visibility over your shipments. Track, consolidate, and save with our intuitive interface.
          </motion.p>
        </div>

        {/* Browser Window Wrapper */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="rounded-2xl border border-white/40 shadow-2xl overflow-hidden bg-white/50 backdrop-blur-sm mx-auto max-w-5xl"
          style={{ boxShadow: "0 25px 50px -12px rgba(26, 34, 51, 0.25)" }}
        >
          {/* Mac/Browser Header */}
          <div className="bg-gray-100/80 border-b border-gray-200 px-4 py-3 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="flex-1 text-center">
              <div className="bg-white/60 mx-auto max-w-md rounded-md py-1 text-xs text-gray-500 font-medium font-sans">
                dashboard.ganges.world
              </div>
            </div>
          </div>

          {/* Actual Dashboard UI Mock */}
          <div className="flex bg-[#161c28] h-[520px] sm:h-[560px] md:h-[600px] overflow-hidden rounded-b-xl font-sans text-sm pb-10">
            {/* Minimal Sidebar */}
            <div className="w-56 bg-[#161c28] border-r border-gray-800 flex flex-col pt-4 overflow-y-auto hidden md:flex shrink-0 custom-scrollbar">
              <div className="px-5 mb-8 text-2xl font-serif font-bold text-white tracking-wide">
                Ganges
              </div>
              <div className="px-5 mb-3 text-xs text-gray-400 font-semibold tracking-wider">
                Parcels
              </div>
              
              <div className="flex flex-col gap-1 px-3">
                <div className="bg-saffron text-navy px-4 py-2.5 rounded-md flex items-center gap-3 font-semibold cursor-pointer">
                  <LayoutDashboard size={18} />
                  Dashboard
                </div>
                {[
                  { icon: Package, label: "Locker" },
                  { icon: Truck, label: "Shipments" },
                  { icon: ShoppingCart, label: "Personal Shopper" },
                  { icon: Box, label: "Bulk Product" },
                  { icon: MapPin, label: "Address Book" },
                  { icon: Wallet, label: "Wallet" },
                  { icon: Gift, label: "Refer & Earn" },
                  { icon: Store, label: "Indian Stores" },
                  { icon: Tag, label: "Stores Offers" },
                  { icon: Ticket, label: "Coupons Available" },
                  { icon: MessageSquare, label: "Feature Request" },
                ].map((item, i) => (
                  <div key={i} className="text-gray-300 hover:bg-white/5 hover:text-white px-4 py-2.5 rounded-md flex items-center gap-3 transition-colors cursor-pointer group">
                    <item.icon size={18} className="text-gray-500 group-hover:text-gray-300 transition-colors" />
                    {item.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col bg-[#1a2233] overflow-hidden relative">
              
              {/* Top Nav (Mock) */}
              <div className="h-16 border-b border-gray-800 bg-[#161c28] flex items-center justify-between px-6 shrink-0 z-10">
                <div className="flex items-center gap-4">
                  <div className="md:hidden text-2xl font-serif font-bold text-white">Ganges</div>
                  <div className="hidden sm:flex gap-3">
                    <button className="bg-white text-red-500 font-semibold text-xs px-3 py-1.5 rounded-sm hover:-translate-y-0.5 transition-transform">
                      Prohibited Items
                    </button>
                    <button className="border border-gray-600 text-gray-200 font-medium text-xs px-3 py-1.5 rounded-sm hover:border-gray-400 hover:-translate-y-0.5 transition-all">
                      Here&apos;s your guide!
                    </button>
                    <button className="bg-white text-navy font-semibold text-xs px-3 py-1.5 rounded-sm hover:-translate-y-0.5 transition-transform">
                      Track Order
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="relative cursor-pointer">
                    <Bell size={20} className="text-gray-300 hover:text-white transition-colors" />
                    <span className="absolute -top-1 -right-1 w-2h-2 bg-red-500 rounded-full border border-[#161c28] p-1"></span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-navy font-bold text-sm cursor-pointer border-2 border-transparent hover:border-saffron transition-colors">
                    G
                  </div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto custom-scrollbar relative">

                {/* Welcome Card */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="bg-white rounded-xl p-4 sm:p-5 md:p-6 mb-6 sm:mb-8 flex flex-col md:flex-row justify-between items-start md:items-center shadow-lg mx-1 gap-3 md:gap-0"
                >
                  <div>
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-800 mb-1">Hello gangescompany</h2>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium">Your Locker ID: <span className="font-semibold text-slate-700">SF-27H21-451753</span></p>
                  </div>
                  <div className="md:text-right">
                    <p className="text-[10px] sm:text-xs text-slate-400 font-bold tracking-wider mb-1">WALLET BALANCE:</p>
                    <p className="text-xl sm:text-2xl font-bold text-slate-800">₹ 0</p>
                  </div>
                </motion.div>

                {/* Section Title */}
                <motion.h3 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-sm font-bold text-gray-400 tracking-wider mb-4 px-1"
                >
                  YOUR SHIPMENT OVERVIEW
                </motion.h3>

                {/* Stat Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 px-1">
                  {/* Card 1: Locker */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-xl p-4 sm:p-6 text-center shadow-lg relative overflow-hidden group hover:-translate-y-1 transition-transform"
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
                      <Package size={80} />
                    </div>
                    <Package size={36} className="text-white mx-auto mb-3 relative z-10" />
                    <h4 className="text-3xl sm:text-4xl font-bold text-white mb-2 relative z-10">0</h4>
                    <p className="text-white/90 text-xs font-bold tracking-wider mb-5 relative z-10">PACKAGES IN LOCKER</p>
                    <button className="bg-black text-white text-xs font-bold py-2.5 px-6 rounded-md w-full hover:bg-gray-900 transition-colors relative z-10 shadow-md">
                      VIEW LOCKER
                    </button>
                  </motion.div>

                  {/* Card 2: Transit */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, type: "spring" }}
                    className="bg-gradient-to-br from-orange-400 to-rose-400 rounded-xl p-4 sm:p-6 text-center shadow-lg relative overflow-hidden group hover:-translate-y-1 transition-transform"
                  >
                     <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
                      <Truck size={80} />
                    </div>
                    <Truck size={36} className="text-white mx-auto mb-3 relative z-10" />
                    <h4 className="text-3xl sm:text-4xl font-bold text-white mb-2 relative z-10">0</h4>
                    <p className="text-white/90 text-xs font-bold tracking-wider mb-5 relative z-10">SHIPMENTS IN TRANSIT</p>
                    <button className="bg-black text-white text-xs font-bold py-2.5 px-6 rounded-md w-full hover:bg-gray-900 transition-colors relative z-10 shadow-md">
                      TRACK NOW
                    </button>
                  </motion.div>

                  {/* Card 3: Shopper */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className="bg-gradient-to-br from-sky-400 to-blue-500 rounded-xl p-4 sm:p-6 text-center shadow-lg relative overflow-hidden group hover:-translate-y-1 transition-transform"
                  >
                     <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
                      <ShoppingCart size={80} />
                    </div>
                    <ShoppingCart size={36} className="text-white mx-auto mb-3 relative z-10" />
                    <h4 className="text-3xl sm:text-4xl font-bold text-white mb-2 relative z-10">0</h4>
                    <p className="text-white/90 text-xs font-bold tracking-wider mb-5 relative z-10">PERSONAL SHOPPER</p>
                    <button className="bg-black text-white text-xs font-bold py-2.5 px-6 rounded-md w-full hover:bg-gray-900 transition-colors relative z-10 shadow-md">
                      CREATE ORDER
                    </button>
                  </motion.div>
                </div>

                {/* Quick Actions (Just a header mock) */}
                <motion.h3 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="text-sm font-bold text-gray-400 tracking-wider mb-4 px-1"
                >
                  QUICK ACTIONS
                </motion.h3>

                {/* Floating Bot Button Mock */}
                <div className="absolute bottom-6 right-6 z-20">
                   <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, type: "spring" }}
                    whileHover={{ scale: 1.1 }}
                    className="w-14 h-14 bg-saffron rounded-full shadow-lg flex items-center justify-center cursor-pointer text-navy"
                  >
                    <Bot size={28} />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Basic style for the custom scrollbar mock */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.1); 
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.1); 
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255,255,255,0.2); 
        }
      `}} />
    </section>
  );
}
