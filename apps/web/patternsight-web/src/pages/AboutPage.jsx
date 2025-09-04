import { motion } from 'framer-motion';
import { Target, Award, TrendingUp, Database } from 'lucide-react';

export default function AboutPage() {
  const achievements = [
    { metric: "18-20%", label: "Pattern Recognition", icon: <Target className="w-6 h-6" /> },
    { metric: "150+", label: "Academic Citations", icon: <Award className="w-6 h-6" /> },
    { metric: "127K+", label: "Active Analyses", icon: <TrendingUp className="w-6 h-6" /> },
    { metric: "2.4TB", label: "Data Processed", icon: <Database className="w-6 h-6" /> }
  ];

  return (
    <div className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-white mb-6">About PatternSight</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Advanced lottery pattern analysis platform built on academic research 
            for educational exploration and entertainment purposes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center"
            >
              <div className="text-orange-400 mb-4 flex justify-center">
                {achievement.icon}
              </div>
              <div className="text-3xl font-bold text-white mb-2">{achievement.metric}</div>
              <div className="text-gray-300">{achievement.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8"
        >
          <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            PatternSight v4.0 represents the culmination of extensive academic research 
            in mathematical pattern analysis. Our platform provides educational tools 
            for exploring statistical concepts through lottery data analysis, built on 
            peer-reviewed research from leading institutions worldwide.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

