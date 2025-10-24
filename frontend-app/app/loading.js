"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 z-50">
      {/* دوائر متحركة */}
      <div className="relative flex items-center justify-center mb-6">
        <motion.div
          className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        />
        <motion.div
          className="absolute w-10 h-10 border-4 border-indigo-400 border-t-transparent rounded-full"
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
        />
      </div>

      {/* النص */}
      <motion.h1 style={{textAlign:'center'}}
        className="text-2xl font-semibold text-gray-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      >
        Loading...
      </motion.h1>

      {/* شريط متدرج */}
      <motion.div
        className="mt-6 w-48 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: "12rem" }}
        transition={{
          duration: 1,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
    </div>
  );
}
