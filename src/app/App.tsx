import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  User, 
  Wrench, 
  MapPin, 
  Zap, 
  Target, 
  BarChart, 
  Smartphone, 
  Cpu, 
  TrendingUp, 
  AlertTriangle, 
  Rocket, 
  CheckCircle2,
  Users,
  Search,
  BookOpen,
  Mail,
  PieChart as PieChartIcon,
  ShieldCheck,
  Globe,
  DollarSign
} from 'lucide-react';
import { 
  BarChart as ReBarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

// --- Constants & Types ---

const COLORS = ['#0A192F', '#FF8C42', '#3B82F6', '#10B981', '#F59E0B'];

const SlideWrapper = ({ children, active, direction }: { children: React.ReactNode, active: boolean, direction: number }) => (
  <AnimatePresence initial={false} custom={direction}>
    {active && (
      <motion.div
        custom={direction}
        initial={{ opacity: 0, x: direction > 0 ? 300 : -300 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: direction > 0 ? -300 : 300 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="absolute inset-0 w-full h-full p-8 md:p-16 flex flex-col justify-center bg-background"
      >
        {children}
      </motion.div>
    )}
  </AnimatePresence>
);

const SectionTitle = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-8">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-secondary font-medium uppercase tracking-wider"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: 100 }}
      className="h-1 bg-secondary mt-4 rounded-full"
    />
  </div>
);

const Card = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ y: -5 }}
    className={`bg-white p-6 rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-all duration-300 ${className}`}
  >
    {children}
  </motion.div>
);

// --- Slides ---

const Slide1 = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
    <div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary font-medium mb-6"
      >
        <Zap className="w-4 h-4 text-secondary" />
        AI-Powered Marketplace
      </motion.div>
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-6xl md:text-8xl font-heading font-black text-primary leading-tight mb-6"
      >
        Machrou3i
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-xl text-muted-foreground max-w-lg mb-10 leading-relaxed"
      >
        Digital Platform Connecting Artisans with Clients. Empowering local craftsmanship through technology.
      </motion.p>
      
      <div className="space-y-4 text-sm text-muted-foreground border-l-4 border-secondary pl-6">
        <p><span className="font-bold text-primary">Prepared by:</span> Oussama Guerroudj</p>
        <p><span className="font-bold text-primary">Project Type:</span> Startup / Academic Project</p>
        <p><span className="font-bold text-primary">Country:</span> Algeria</p>
      </div>
    </div>
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white"
      >
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1722411927625-0e478acf502b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg"
          alt="Artisan working"
          className="w-full h-[500px] object-cover"
        />
      </motion.div>
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-primary/5 rounded-full blur-3xl" />
    </div>
  </div>
);

const Slide2 = () => (
  <div className="max-w-5xl">
    <SectionTitle subtitle="Setting the Stage">Project Context</SectionTitle>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
      <div className="space-y-6">
        {[
          "Algeria has a large number of skilled artisans working in different trades.",
          "Most artisan services operate in an informal and unstructured market.",
          "Clients face difficulties accessing reliable services quickly.",
          "Digital transformation in this sector remains limited."
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-start gap-4"
          >
            <div className="mt-1 w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4 text-secondary" />
            </div>
            <p className="text-lg text-muted-foreground">{item}</p>
          </motion.div>
        ))}
      </div>
      <Card className="bg-primary text-white flex flex-col justify-center items-center text-center p-12">
        <AlertTriangle className="w-16 h-16 text-secondary mb-6" />
        <h3 className="text-2xl font-heading font-bold mb-4">The Impact</h3>
        <p className="text-primary-foreground/80 leading-relaxed italic text-lg">
          "This situation creates inefficiency, wasted time, and missed economic opportunities for both clients and artisans."
        </p>
      </Card>
    </div>
  </div>
);

const Slide3 = () => (
  <div className="max-w-6xl">
    <SectionTitle subtitle="The Challenge">Problem Statement</SectionTitle>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
      <Card delay={0.1}>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-red-50 rounded-xl">
            <User className="text-red-500 w-6 h-6" />
          </div>
          <h3 className="text-2xl font-heading font-bold">Clients struggle to:</h3>
        </div>
        <ul className="space-y-4">
          <li className="flex gap-2"><span>•</span> Find reliable artisans</li>
          <li className="flex gap-2"><span>•</span> Compare prices and quality</li>
          <li className="flex gap-2"><span>•</span> Book services efficiently</li>
        </ul>
      </Card>
      <Card delay={0.2}>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-orange-50 rounded-xl">
            <Wrench className="text-orange-500 w-6 h-6" />
          </div>
          <h3 className="text-2xl font-heading font-bold">Artisans suffer from:</h3>
        </div>
        <ul className="space-y-4">
          <li className="flex gap-2"><span>•</span> Lack of visibility</li>
          <li className="flex gap-2"><span>•</span> Irregular demand</li>
          <li className="flex gap-2"><span>•</span> Absence of digital tools</li>
        </ul>
      </Card>
    </div>
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-12 text-center p-8 bg-secondary/5 border-2 border-dashed border-secondary/20 rounded-2xl"
    >
      <p className="text-xl font-medium text-primary italic">
        The absence of a centralized digital platform creates a major gap between supply and demand.
      </p>
    </motion.div>
  </div>
);

const Slide4 = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
    <div>
      <SectionTitle subtitle="Our Solution">Project Idea</SectionTitle>
      <p className="text-xl text-muted-foreground mb-8">
        Machrou3i is a digital platform that connects clients with nearby artisans using geolocation and intelligent matching.
      </p>
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
          <MapPin className="text-secondary mb-2" />
          <p className="font-bold">Geolocation</p>
        </div>
        <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
          <Zap className="text-secondary mb-2" />
          <p className="font-bold">AI Recommender</p>
        </div>
        <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
          <ShieldCheck className="text-secondary mb-2" />
          <p className="font-bold">Trust & Safety</p>
        </div>
        <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
          <BookOpen className="text-secondary mb-2" />
          <p className="font-bold">LMS for Artisans</p>
        </div>
      </div>
    </div>
    <div className="relative">
      <Card className="p-4 relative z-10">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1762341119237-98df67c9c3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg"
          alt="App UI Mockup"
          className="rounded-lg shadow-lg"
        />
        <div className="absolute -bottom-6 -right-6 bg-secondary text-white p-6 rounded-2xl shadow-xl">
          <p className="font-heading font-bold">"Efficiency & Trust"</p>
        </div>
      </Card>
    </div>
  </div>
);

const Slide5 = () => (
  <div className="max-w-6xl">
    <SectionTitle subtitle="What we aim to achieve">Project Objectives</SectionTitle>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
      <div>
        <h3 className="text-2xl font-heading font-bold mb-6 flex items-center gap-2">
          <Target className="text-primary" /> Main Objectives
        </h3>
        <div className="space-y-4">
          {[
            "Simplify access to artisan services",
            "Increase artisans’ income and visibility",
            "Digitize the informal artisan sector"
          ].map((obj, i) => (
            <motion.div 
              key={i} 
              whileHover={{ x: 10 }}
              className="p-4 bg-white border-l-4 border-primary shadow-sm rounded-r-xl"
            >
              {obj}
            </motion.div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-heading font-bold mb-6 flex items-center gap-2">
          <TrendingUp className="text-secondary" /> Secondary Objectives
        </h3>
        <div className="space-y-4">
          {[
            "Encourage digital adoption",
            "Improve service quality",
            "Support local economic growth"
          ].map((obj, i) => (
            <motion.div 
              key={i} 
              whileHover={{ x: 10 }}
              className="p-4 bg-white border-l-4 border-secondary shadow-sm rounded-r-xl"
            >
              {obj}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Slide6 = () => (
  <div className="max-w-6xl">
    <SectionTitle subtitle="Who we serve">Target Market</SectionTitle>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
      <Card className="flex items-center gap-8">
        <div className="w-32 h-32 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
          <Users className="w-12 h-12 text-primary" />
        </div>
        <div>
          <h3 className="text-2xl font-heading font-bold text-primary mb-4">Clients</h3>
          <ul className="text-muted-foreground grid grid-cols-2 gap-x-4 gap-y-2">
            <li>• Households</li>
            <li>• Property owners</li>
            <li>• Small businesses</li>
            <li>• Landlords</li>
          </ul>
        </div>
      </Card>
      <Card className="flex items-center gap-8 border-secondary/20 bg-secondary/[0.02]">
        <div className="w-32 h-32 rounded-full bg-secondary/5 flex items-center justify-center shrink-0">
          <Wrench className="w-12 h-12 text-secondary" />
        </div>
        <div>
          <h3 className="text-2xl font-heading font-bold text-secondary mb-4">Artisans</h3>
          <ul className="text-muted-foreground grid grid-cols-2 gap-x-4 gap-y-2">
            <li>• Plumbers</li>
            <li>• Electricians</li>
            <li>• Carpenters</li>
            <li>• Painters</li>
            <li>• Craftsmen</li>
          </ul>
        </div>
      </Card>
    </div>
    <div className="mt-12 text-center p-6 bg-primary text-white rounded-2xl">
      <p className="text-lg">Machrou3i targets both sides of the market to ensure balance and sustainability.</p>
    </div>
  </div>
);

const Slide7 = () => (
  <div className="max-w-4xl mx-auto text-center">
    <SectionTitle subtitle="Validating the Idea">Market Survey Overview</SectionTitle>
    <div className="grid grid-cols-3 gap-8 mt-16 mb-16">
      <div className="p-8 bg-primary/5 rounded-3xl">
        <p className="text-5xl font-black text-primary mb-2">30</p>
        <p className="text-muted-foreground uppercase text-xs tracking-widest font-bold">Total Respondents</p>
      </div>
      <div className="p-8 bg-secondary/10 rounded-3xl">
        <p className="text-5xl font-black text-secondary mb-2">20</p>
        <p className="text-muted-foreground uppercase text-xs tracking-widest font-bold">Clients</p>
      </div>
      <div className="p-8 bg-primary/5 rounded-3xl">
        <p className="text-5xl font-black text-primary mb-2">10</p>
        <p className="text-muted-foreground uppercase text-xs tracking-widest font-bold">Artisans</p>
      </div>
    </div>
    <Card className="bg-white border-none shadow-xl inline-block p-10">
      <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
        <span className="font-bold text-primary">Method:</span> Online questionnaire and interviews. <br/>
        The survey aimed to validate the problem, measure interest, and evaluate platform features.
      </p>
    </Card>
  </div>
);

const Slide8 = () => {
  const data = [
    { name: 'Difficulty Locating', value: 75 },
    { name: 'Would Use Platform', value: 85 },
    { name: 'Distance Matters', value: 90 },
    { name: 'Rely on Word of Mouth', value: 45 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 h-full">
      <div className="flex flex-col justify-center">
        <SectionTitle subtitle="Client Perspectives">Survey Results</SectionTitle>
        <ul className="space-y-6 mt-8">
          {data.map((item, i) => (
            <motion.li 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex justify-between items-center p-4 bg-primary/5 rounded-xl"
            >
              <span className="font-medium text-primary">{item.name}</span>
              <span className="text-2xl font-black text-secondary">{item.value}%</span>
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="bg-white p-8 rounded-3xl shadow-lg border border-border/50 flex flex-col items-center justify-center">
        <h4 className="text-center font-bold mb-8 text-primary">Key Indicators (Clients)</h4>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ReBarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" hide />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="value" fill="#FF8C42" radius={[10, 10, 0, 0]} />
            </ReBarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-6 text-sm text-center text-muted-foreground italic">
          Results confirm a strong unmet need for a structured solution.
        </p>
      </div>
    </div>
  );
};

const Slide9 = () => {
  const data = [
    { name: 'No Digital Presence', value: 60, fill: '#0A192F' },
    { name: 'Struggle for Clients', value: 50, fill: '#FF8C42' },
    { name: 'Willing to Join', value: 80, fill: '#3B82F6' },
    { name: 'Interested in Training', value: 70, fill: '#10B981' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 h-full">
      <div className="flex flex-col justify-center">
        <SectionTitle subtitle="Artisan Perspectives">Survey Results</SectionTitle>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {data.map((item, i) => (
            <Card key={i} className="text-center p-6">
              <p className="text-4xl font-black mb-2" style={{ color: item.fill }}>{item.value}%</p>
              <p className="text-sm font-medium text-muted-foreground">{item.name}</p>
            </Card>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div className="w-full h-96">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={8}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const Slide10 = () => (
  <div className="max-w-6xl">
    <SectionTitle subtitle="Win-Win Model">Value Proposition</SectionTitle>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 items-stretch">
      <div className="relative group">
        <div className="absolute inset-0 bg-primary/5 rounded-3xl transform group-hover:rotate-1 transition-transform" />
        <div className="relative p-10 bg-white rounded-3xl border border-primary/10 h-full shadow-sm group-hover:shadow-xl transition-all">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-8">
            <User className="text-white w-8 h-8" />
          </div>
          <h3 className="text-3xl font-heading font-bold text-primary mb-6">For Clients:</h3>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <CheckCircle2 className="text-secondary w-5 h-5" />
              <span className="text-lg">Fast access to trusted artisans</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="text-secondary w-5 h-5" />
              <span className="text-lg">Nearby professionals</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="text-secondary w-5 h-5" />
              <span className="text-lg">Transparent reviews and ratings</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative group">
        <div className="absolute inset-0 bg-secondary/5 rounded-3xl transform group-hover:-rotate-1 transition-transform" />
        <div className="relative p-10 bg-white rounded-3xl border border-secondary/10 h-full shadow-sm group-hover:shadow-xl transition-all">
          <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-8">
            <Wrench className="text-white w-8 h-8" />
          </div>
          <h3 className="text-3xl font-heading font-bold text-secondary mb-6">For Artisans:</h3>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <CheckCircle2 className="text-primary w-5 h-5" />
              <span className="text-lg">Increased visibility</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="text-primary w-5 h-5" />
              <span className="text-lg">Stable demand</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="text-primary w-5 h-5" />
              <span className="text-lg">Digital tools and training</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const Slide11 = () => (
  <div className="max-w-6xl">
    <SectionTitle subtitle="Our Edge">Competitive Analysis</SectionTitle>
    <div className="mt-12 overflow-hidden rounded-3xl border border-border shadow-lg">
      <table className="w-full text-left">
        <thead className="bg-primary text-white">
          <tr>
            <th className="p-6">Feature</th>
            <th className="p-6">Traditional (FB/Word of Mouth)</th>
            <th className="p-6 bg-secondary">Machrou3i Advantage</th>
          </tr>
        </thead>
        <tbody className="bg-white">
          <tr className="border-b">
            <td className="p-6 font-bold">Quality Control</td>
            <td className="p-6 text-red-500">None / Random</td>
            <td className="p-6 font-bold text-green-600">Verified Reviews</td>
          </tr>
          <tr className="border-b">
            <td className="p-6 font-bold">Matching</td>
            <td className="p-6 text-red-500">Manual / Slow</td>
            <td className="p-6 font-bold text-green-600">AI-Powered (Smart)</td>
          </tr>
          <tr className="border-b">
            <td className="p-6 font-bold">Booking System</td>
            <td className="p-6 text-red-500">None</td>
            <td className="p-6 font-bold text-green-600">Integrated Scheduling</td>
          </tr>
          <tr>
            <td className="p-6 font-bold">Trust Factor</td>
            <td className="p-6 text-red-500">Low / Unreliable</td>
            <td className="p-6 font-bold text-green-600">High / Transparent</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

const Slide12 = () => (
  <div className="max-w-6xl">
    <SectionTitle subtitle="Monetization Strategy">Business Model</SectionTitle>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
      {[
        { title: "Commissions", desc: "Small % per completed service", icon: <DollarSign className="w-8 h-8"/>, color: "bg-blue-500" },
        { title: "Subscriptions", desc: "Monthly premium for artisans", icon: <Users className="w-8 h-8"/>, color: "bg-orange-500" },
        { title: "Paid Training", desc: "Specialized skill courses", icon: <BookOpen className="w-8 h-8"/>, color: "bg-green-500" },
        { title: "Featured Ads", desc: "Priority placement for pros", icon: <TrendingUp className="w-8 h-8"/>, color: "bg-purple-500" },
      ].map((item, i) => (
        <Card key={i} delay={i * 0.1} className="flex flex-col items-center text-center p-8">
          <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg`}>
            {item.icon}
          </div>
          <h3 className="text-xl font-bold mb-3">{item.title}</h3>
          <p className="text-muted-foreground">{item.desc}</p>
        </Card>
      ))}
    </div>
    <div className="mt-12 text-center">
      <p className="text-xl font-medium text-primary bg-secondary/10 py-4 px-8 rounded-full inline-block">
        The business model is diversified and scalable.
      </p>
    </div>
  </div>
);

const Slide13 = () => (
  <div className="max-w-6xl h-full">
    <SectionTitle subtitle="The User Experience">Key Features</SectionTitle>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12">
      {[
        { title: "Rich Profiles", icon: <User/> },
        { title: "Geo Search", icon: <MapPin/> },
        { title: "AI Recommender", icon: <Cpu/> },
        { title: "Booking", icon: <CheckCircle2/> },
        { title: "Reviews", icon: <ShieldCheck/> },
        { title: "LMS", icon: <BookOpen/> },
      ].map((feature, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
          className="flex flex-col items-center p-8 bg-white rounded-3xl border border-border/50 shadow-sm hover:border-secondary hover:shadow-xl transition-all duration-500"
        >
          <div className="p-4 bg-primary/5 rounded-2xl text-secondary mb-4">
            {feature.icon}
          </div>
          <p className="font-bold text-primary">{feature.title}</p>
        </motion.div>
      ))}
    </div>
  </div>
);

const Slide14 = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center h-full">
    <div className="relative">
      <div className="absolute inset-0 bg-secondary/10 blur-3xl rounded-full" />
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="relative z-10 w-80 h-80 mx-auto border-4 border-dashed border-secondary/30 rounded-full flex items-center justify-center"
      >
        <div className="w-60 h-60 bg-primary/5 border border-primary/10 rounded-full flex items-center justify-center">
          <Cpu className="w-24 h-24 text-primary animate-pulse" />
        </div>
      </motion.div>
    </div>
    <div>
      <SectionTitle subtitle="The Smart Core">AI Integration</SectionTitle>
      <div className="space-y-6 mt-8">
        {[
          "Smart artisan-client matching",
          "Demand prediction for better scheduling",
          "Automated chatbot for instant support",
          "Personalized service recommendations"
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-border shadow-sm"
          >
            <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
              <Zap className="w-5 h-5" />
            </div>
            <p className="font-medium text-lg">{item}</p>
          </motion.div>
        ))}
      </div>
      <p className="mt-8 text-muted-foreground italic">
        AI enhances efficiency and user experience.
      </p>
    </div>
  </div>
);

const Slide15 = () => (
  <div className="max-w-5xl mx-auto">
    <SectionTitle subtitle="Built for Scale">Technology Stack</SectionTitle>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
      <div className="space-y-8">
        <div>
          <h4 className="font-bold text-secondary uppercase tracking-widest text-xs mb-4">Frontend</h4>
          <div className="flex gap-4">
            <div className="px-6 py-3 bg-white border rounded-xl shadow-sm font-bold">React</div>
            <div className="px-6 py-3 bg-white border rounded-xl shadow-sm font-bold">Flutter</div>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-secondary uppercase tracking-widest text-xs mb-4">Backend</h4>
          <div className="flex gap-4">
            <div className="px-6 py-3 bg-white border rounded-xl shadow-sm font-bold">FastAPI</div>
            <div className="px-6 py-3 bg-white border rounded-xl shadow-sm font-bold">Node.js</div>
          </div>
        </div>
      </div>
      <div className="space-y-8">
        <div>
          <h4 className="font-bold text-secondary uppercase tracking-widest text-xs mb-4">Database & AI</h4>
          <div className="flex gap-4">
            <div className="px-6 py-3 bg-white border rounded-xl shadow-sm font-bold">PostgreSQL</div>
            <div className="px-6 py-3 bg-white border rounded-xl shadow-sm font-bold">Python / ML</div>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-secondary uppercase tracking-widest text-xs mb-4">Infrastructure</h4>
          <div className="flex gap-4">
            <div className="px-6 py-3 bg-white border rounded-xl shadow-sm font-bold">Cloud Hosting</div>
            <div className="px-6 py-3 bg-white border rounded-xl shadow-sm font-bold">Google APIs</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Slide16 = () => (
  <div className="max-w-6xl">
    <SectionTitle subtitle="Growth Strategy">Marketing Strategy</SectionTitle>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
      <Card className="flex flex-col items-center text-center p-8 bg-blue-50/50">
        <Mail className="w-10 h-10 text-blue-500 mb-4" />
        <h3 className="font-bold mb-2">Social Campaigns</h3>
        <p className="text-sm text-muted-foreground">Targeted ads on Facebook, Instagram, and TikTok.</p>
      </Card>
      <Card className="flex flex-col items-center text-center p-8 bg-orange-50/50">
        <Users className="w-10 h-10 text-orange-500 mb-4" />
        <h3 className="font-bold mb-2">Associations</h3>
        <p className="text-sm text-muted-foreground">Direct partnerships with local craft unions.</p>
      </Card>
      <Card className="flex flex-col items-center text-center p-8 bg-green-50/50">
        <Zap className="w-10 h-10 text-green-500 mb-4" />
        <h3 className="font-bold mb-2">Referrals</h3>
        <p className="text-sm text-muted-foreground">Incentives for current users to invite friends.</p>
      </Card>
      <Card className="flex flex-col items-center text-center p-8 bg-purple-50/50">
        <MapPin className="w-10 h-10 text-purple-500 mb-4" />
        <h3 className="font-bold mb-2">Local Events</h3>
        <p className="text-sm text-muted-foreground">Workshops and physical pop-ups in key cities.</p>
      </Card>
    </div>
    <div className="mt-12 p-8 bg-primary text-white rounded-3xl">
      <p className="text-xl text-center italic">"Marketing focuses on trust and community engagement."</p>
    </div>
  </div>
);

const Slide17 = () => (
  <div className="max-w-6xl">
    <SectionTitle subtitle="Numbers & Outlook">Financial Overview</SectionTitle>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
      <Card className="p-10">
        <h3 className="text-2xl font-bold mb-8 flex items-center gap-2"><DollarSign className="text-red-500"/> Costs</h3>
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Platform Development</span>
            <div className="h-2 w-32 bg-red-100 rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: '80%' }} className="h-full bg-red-500" />
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Hosting & Maintenance</span>
            <div className="h-2 w-32 bg-red-100 rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: '30%' }} className="h-full bg-red-500" />
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Marketing Expenses</span>
            <div className="h-2 w-32 bg-red-100 rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: '60%' }} className="h-full bg-red-500" />
            </div>
          </div>
        </div>
      </Card>
      <Card className="p-10 border-green-100">
        <h3 className="text-2xl font-bold mb-8 flex items-center gap-2"><TrendingUp className="text-green-500"/> Revenue Streams</h3>
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Service Commissions</span>
            <span className="font-bold text-green-600">Primary</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Subscriptions</span>
            <span className="font-bold text-green-600">Recurring</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Training Programs</span>
            <span className="font-bold text-green-600">Scalable</span>
          </div>
        </div>
        <div className="mt-10 p-4 bg-green-50 rounded-xl border border-green-200 text-center">
          <p className="font-bold text-green-800">Break-even expected within 18–24 months</p>
        </div>
      </Card>
    </div>
  </div>
);

const Slide18 = () => (
  <div className="max-w-6xl">
    <SectionTitle subtitle="Preparedness">Risks and Mitigation</SectionTitle>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
      <div className="space-y-4">
        <div className="p-4 bg-red-50 rounded-xl flex items-center gap-3">
          <AlertTriangle className="text-red-500" />
          <p className="font-bold">Low Adoption</p>
        </div>
        <div className="p-6 bg-white border-2 border-primary/5 rounded-2xl">
          <p className="text-muted-foreground">Mitigation: Massive awareness campaigns and onboarding support.</p>
        </div>
      </div>
      <div className="space-y-4">
        <div className="p-4 bg-orange-50 rounded-xl flex items-center gap-3">
          <ShieldCheck className="text-orange-500" />
          <p className="font-bold">Trust Issues</p>
        </div>
        <div className="p-6 bg-white border-2 border-primary/5 rounded-2xl">
          <p className="text-muted-foreground">Mitigation: Identity verification, rating systems, and insurance.</p>
        </div>
      </div>
      <div className="space-y-4">
        <div className="p-4 bg-blue-50 rounded-xl flex items-center gap-3">
          <TrendingUp className="text-blue-500" />
          <p className="font-bold">Competition</p>
        </div>
        <div className="p-6 bg-white border-2 border-primary/5 rounded-2xl">
          <p className="text-muted-foreground">Mitigation: AI differentiation and local community focus.</p>
        </div>
      </div>
    </div>
  </div>
);

const Slide19 = () => (
  <div className="max-w-6xl">
    <SectionTitle subtitle="Roadmap">Future Development</SectionTitle>
    <div className="relative mt-20">
      <div className="absolute top-1/2 left-0 w-full h-1 bg-primary/10 -translate-y-1/2" />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
        {[
          { title: "Mobile App", desc: "Native iOS/Android launch", icon: <Smartphone/> },
          { title: "Price AI", desc: "AI-based estimations", icon: <Cpu/> },
          { title: "Expansion", desc: "Across North Africa", icon: <Globe/> },
          { title: "Partners", desc: "Gov & Institutional", icon: <Users/> },
        ].map((step, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-white border-4 border-secondary rounded-full flex items-center justify-center mb-6 shadow-lg">
              <div className="text-secondary">{step.icon}</div>
            </div>
            <h3 className="font-bold text-primary mb-2">{step.title}</h3>
            <p className="text-xs text-muted-foreground text-center px-4">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const Slide20 = () => (
  <div className="flex flex-col items-center justify-center text-center h-full space-y-10">
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="w-32 h-32 bg-primary rounded-[40px] flex items-center justify-center text-white shadow-2xl"
    >
      <Zap className="w-16 h-16 text-secondary" />
    </motion.div>
    
    <div>
      <SectionTitle subtitle="The Final Word">Conclusion</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 max-w-5xl">
        {[
          "Empowers artisans",
          "Simplifies access",
          "Promotes inclusion",
          "Strengthens economy"
        ].map((text, i) => (
          <div key={i} className="px-6 py-4 bg-white border rounded-2xl font-bold text-primary shadow-sm">
            {text}
          </div>
        ))}
      </div>
    </div>

    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-secondary text-white px-10 py-6 rounded-3xl text-3xl font-heading font-black shadow-xl"
    >
      Machrou3i connects skills with opportunity.
    </motion.div>
  </div>
);

// --- Main App ---

const slides = [
  Slide1, Slide2, Slide3, Slide4, Slide5, 
  Slide6, Slide7, Slide8, Slide9, Slide10, 
  Slide11, Slide12, Slide13, Slide14, Slide15, 
  Slide16, Slide17, Slide18, Slide19, Slide20
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-white font-sans text-primary">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/2 -skew-x-12 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-border/20 z-50">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          className="h-full bg-secondary transition-all duration-500"
        />
      </div>

      {/* Content Area */}
      <main className="relative w-full h-full">
        {slides.map((_, index) => (
          <SlideWrapper key={index} active={currentSlide === index} direction={direction}>
            <CurrentSlideComponent />
          </SlideWrapper>
        ))}
      </main>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 right-8 flex items-center gap-6 z-50">
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > currentSlide ? 1 : -1);
                setCurrentSlide(i);
              }}
              className={`w-2 h-2 rounded-full transition-all ${
                currentSlide === i ? 'w-8 bg-secondary' : 'bg-primary/20 hover:bg-primary/40'
              }`}
              title={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        
        <div className="flex items-center gap-2 ml-4">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`p-3 rounded-full transition-all ${
              currentSlide === 0 
                ? 'bg-border/20 text-muted-foreground cursor-not-allowed' 
                : 'bg-primary text-white hover:bg-primary/90 hover:scale-110'
            }`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className={`p-3 rounded-full transition-all ${
              currentSlide === slides.length - 1
                ? 'bg-border/20 text-muted-foreground cursor-not-allowed' 
                : 'bg-secondary text-white hover:bg-secondary/90 hover:scale-110'
            }`}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-10 left-10 text-sm font-bold text-muted-foreground z-50">
        {String(currentSlide + 1).padStart(2, '0')} <span className="mx-1 text-secondary">/</span> {slides.length}
      </div>

      {/* Branding */}
      <div className="absolute top-10 left-10 flex items-center gap-2 z-50 pointer-events-none">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <Zap className="w-4 h-4 text-secondary" />
        </div>
        <span className="font-heading font-black text-xl tracking-tight text-primary">Machrou3i</span>
      </div>
    </div>
  );
}
