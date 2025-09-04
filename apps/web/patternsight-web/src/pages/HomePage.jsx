import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  TrendingUp, 
  Database, 
  Zap, 
  Target, 
  BarChart3,
  Star,
  Crown,
  Shield,
  CheckCircle,
  ArrowRight,
  X,
  Clock,
  Sparkles,
  Moon,
  Cpu
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });
  const [showBanner, setShowBanner] = useState(true);

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    { value: "18-20%", label: "Pattern Recognition", sublabel: "vs 0.007% random chance" },
    { value: "127K+", label: "Active Analyses" },
    { value: "150+", label: "Academic Citations" },
    { value: "2.4TB", label: "Data Processed" }
  ];

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Enhanced UPPS v3.0",
      description: "Advanced Universal Pattern Prediction System with 10 mathematical pillars for comprehensive analysis."
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "AI-Powered Analysis",
      description: "Integration with GPT-4, Claude, and Gemini for multi-perspective pattern recognition."
    },
    {
      icon: <Moon className="w-8 h-8" />,
      title: "Cosmic Intelligence",
      description: "Astronomical correlations and celestial pattern analysis for enhanced predictions."
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Academic Foundation",
      description: "Built on 8 peer-reviewed research papers from leading institutions worldwide."
    }
  ];

  return (
    <div className="relative">
      {/* Limited Time Banner */}
      {showBanner && (
        <motion.div
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 px-4 relative"
        >
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Clock className="w-5 h-5" />
              <span className="font-semibold">Limited Time: 50% Off All Add-Ons!</span>
              <div className="flex items-center space-x-2 bg-white/20 rounded-lg px-3 py-1">
                <span className="text-sm">Ends in:</span>
                <span className="font-mono font-bold">
                  {String(timeLeft.hours).padStart(2, '0')}:
                  {String(timeLeft.minutes).padStart(2, '0')}:
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
              </div>
            </div>
            <button
              onClick={() => setShowBanner(false)}
              className="text-white/80 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center bg-orange-500/20 border border-orange-500/30 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-orange-400 mr-2" />
              <span className="text-orange-300 text-sm font-medium">PatternSight v4.0 - Now with AI Enhancement Add-Ons</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Advanced Lottery
              <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent"> Pattern Analysis</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Explore mathematical patterns in lottery data through our Enhanced UPPS v3.0 system. 
              Built on academic research for educational analysis and entertainment purposes.
            </p>

            {/* Disclaimer */}
            <div className="bg-yellow-600/10 border border-yellow-500/30 rounded-lg p-4 mb-8 max-w-4xl mx-auto">
              <div className="flex items-center justify-center mb-2">
                <Shield className="w-5 h-5 text-yellow-400 mr-2" />
                <span className="text-yellow-400 font-bold">Educational & Entertainment Purpose</span>
              </div>
              <p className="text-yellow-100 text-sm">
                PatternSight provides mathematical pattern analysis for educational exploration and entertainment. 
                Our 18-20% pattern recognition accuracy refers to historical data analysis, not future prediction guarantees. 
                Lottery outcomes remain random and unpredictable.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/auth/signup">
                <Button size="lg" className="group">
                  Start Free Analysis
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/features">
                <Button variant="outline" size="lg">
                  Explore Features
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-orange-400 mb-1">{stat.value}</div>
                <div className="text-white text-sm font-medium">{stat.label}</div>
                {stat.sublabel && (
                  <div className="text-gray-400 text-xs">{stat.sublabel}</div>
                )}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-500/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Powered by Academic Research
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our Enhanced UPPS v3.0 system integrates 8 peer-reviewed research papers 
              to provide sophisticated mathematical pattern analysis.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-orange-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-On Marketplace Preview */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-900/50 to-blue-900/50">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              AI Enhancement Add-Ons
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Supercharge your analysis with specialized AI enhancement packages. 
              Each add-on provides unique analytical perspectives at just $5.99/month.
            </p>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  name: "Cosmic Intelligence",
                  icon: <Moon className="w-8 h-8" />,
                  description: "Astronomical correlations and celestial pattern analysis",
                  price: "$5.99/month"
                },
                {
                  name: "Claude Nexus Intelligence",
                  icon: <Brain className="w-8 h-8" />,
                  description: "Advanced reasoning with Claude AI integration",
                  price: "$5.99/month"
                },
                {
                  name: "Premium Enhancement",
                  icon: <Crown className="w-8 h-8" />,
                  description: "Multi-AI ensemble with GPT-4 and Gemini",
                  price: "$5.99/month"
                }
              ].map((addon, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6"
                >
                  <div className="text-orange-400 mb-4 flex justify-center">
                    {addon.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {addon.name}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4">
                    {addon.description}
                  </p>
                  <div className="text-orange-400 font-bold text-lg">
                    {addon.price}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-12">
              <Link to="/pricing">
                <Button size="lg" variant="secondary">
                  View All Add-Ons
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-orange-500/20 to-pink-500/20 border border-orange-500/30 rounded-2xl p-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Explore Pattern Analysis?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of users exploring mathematical patterns in lottery data 
              through our research-based analytical platform.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth/signup">
                <Button size="lg" className="group">
                  Start Free Analysis
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/research">
                <Button variant="outline" size="lg">
                  View Research Papers
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

