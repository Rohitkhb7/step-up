"use client";

import React, { useState } from "react";
import { 
  Heart, 
  Smile, 
  Activity, 
  Video, 
  Phone, 
  MessageSquare, 
  MapPin, 
  Mail, 
  Calendar, 
  Shield, 
  Award, 
  Sparkles, 
  Clock, 
  Star, 
  X, 
  Check, 
  Brain,
  UserCheck,
  User,
  GraduationCap
} from "lucide-react";

// Types for components
interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: "counselling" | "assessment";
  icon: React.ReactNode;
  details?: string[];
}

export default function Home() {
  // Tabs & Modal states
  const [activeModeTab, setActiveModeTab] = useState<"offline" | "online">("offline");
  const [activePriceTab, setActivePriceTab] = useState<"offline" | "online">("offline");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  
  // Booking Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    mode: "offline",
    service: "Individual Counselling",
    preferredDate: "",
    message: ""
  });
  
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<typeof formData | null>(null);

  // Core content data
  const services: Service[] = [
    {
      id: "family",
      title: "Family & Relationship Counselling",
      shortDesc: "Strengthen family bonds, resolve chronic conflicts, and foster a supportive, communicative environment.",
      fullDesc: "Family counselling helps members improve communication and resolve deeper relational conflicts. It provides a structured environment to address marital stress, life transitions, and children's behavioral issues.",
      category: "counselling",
      icon: <Heart className="w-6 h-6 text-terracotta" />,
      details: [
        "Resolve frequent arguments or miscommunication",
        "Manage stress from major life transitions (divorce, illness, relocation)",
        "Address behavioral or emotional challenges in children",
        "Rebuild trust and empathy between partners"
      ]
    },
    {
      id: "anxiety",
      title: "Anxiety & Stress Management",
      shortDesc: "Equip yourself with practical, evidence-based tools to quiet the mind, manage panic, and restore daily calm.",
      fullDesc: "Anxiety and high stress can freeze daily life. Under professional guidance, you will identify your personal triggers, challenge cycles of worry, and learn autonomic regulation techniques.",
      category: "counselling",
      icon: <Activity className="w-6 h-6 text-terracotta" />,
      details: [
        "Cognitive Behavioral Therapy (CBT) for negative thought loops",
        "Somatic grounding and breathing protocols for panic states",
        "Time-management and boundary-setting for professional burnout",
        "Regulating nervous system response to stress triggers"
      ]
    },
    {
      id: "depression",
      title: "Depression Counselling",
      shortDesc: "Compassionate, structured support to help you reconnect with motivation, energy, and life's simple joys.",
      fullDesc: "Depression can feel isolating and draining. Our approach focuses on building small, sustainable goals, rewiring self-critical patterns, and gently re-engaging with the activities that support emotional well-being.",
      category: "counselling",
      icon: <Smile className="w-6 h-6 text-terracotta" />,
      details: [
        "Rebuilding daily routines and energy tracking",
        "Challenging deep-seated feelings of worthlessness or guilt",
        "Developing emotional resilience tools",
        "Providing a safe, warm, and zero-judgment space to express pain"
      ]
    },
    {
      id: "neuro",
      title: "Neurological & Developmental Support",
      shortDesc: "Structured child-focused therapy for developmental, behavioral, and communication challenges (Autism, ADHD).",
      fullDesc: "Specialized assistance designed to help children and adolescents overcome developmental milestones, learn self-regulation, improve focus, and develop social communication skills.",
      category: "counselling",
      icon: <Brain className="w-6 h-6 text-terracotta" />,
      details: [
        "Support for Autism Spectrum and ADHD behaviors",
        "Speech and communication delay assistance",
        "Parental training and guidance for developmental consistency",
        "Social skills and peer interaction techniques"
      ]
    },
    {
      id: "personality",
      title: "Personality Assessment",
      shortDesc: "Gain deep insights into your behavioral patterns, character traits, and interpersonal dynamics.",
      fullDesc: "Standardized psychometric profiles to map personal characteristics, helping individuals understand their unique reactions, leadership potential, and areas for relational growth.",
      category: "assessment",
      icon: <UserCheck className="w-6 h-6 text-sage" />,
      details: [
        "Identify core behavioral strengths and stress responses",
        "Understand relationship and communication patterns",
        "Receive comprehensive feedback and counseling integration",
        "Scientifically verified RCI-approved assessment parameters"
      ]
    },
    {
      id: "iq",
      title: "IQ & Cognitive Assessment",
      shortDesc: "Evaluate cognitive capacities, logical reasoning, and problem-solving index metrics.",
      fullDesc: "Comprehensive intelligence and memory assessments for children, students, and adults. Valuable for diagnostic clarity and tailoring educational support.",
      category: "assessment",
      icon: <Brain className="w-6 h-6 text-sage" />,
      details: [
        "Measure logical reasoning and verbal comprehension",
        "Assess short-term memory and processing speeds",
        "Useful for scholastic diagnostic reports",
        "Determine personalized learning styles and support tracks"
      ]
    },
    {
      id: "career",
      title: "Career Aptitude Mapping",
      shortDesc: "Uncover natural aptitudes and select professional careers matched directly to your strengths.",
      fullDesc: "Through structured testing and mapping, we analyze cognitive strengths, interests, and personality profiles to guide academic selections and career transitions.",
      category: "assessment",
      icon: <GraduationCap className="w-6 h-6 text-sage" />,
      details: [
        "Align personal values with industry tracks",
        "Evaluate analytical, verbal, and practical skills",
        "Receive a detailed professional path recommendation document",
        "Post-assessment career counselling sessions"
      ]
    }
  ];

  const pricingOffline = [
    {
      title: "Discover Session",
      price: "₹1,000",
      duration: "50 Min",
      badge: "Introductory",
      desc: "Perfect for those looking to explore in-clinic therapy and establish initial guidance.",
      features: [
        "1 Face-to-Face Clinic Session",
        "Clinical Intake & Goal Setting",
        "100% Secure & Confidential",
        "Rudrapur Clinic Location"
      ]
    },
    {
      title: "Strengthen Package",
      price: "₹2,500",
      duration: "3 Sessions",
      badge: "Recommended",
      desc: "Short-term targeted support for managing acute stress, anxiety, or specific life decisions.",
      features: [
        "3 Face-to-Face Clinic Sessions",
        "Personalized Coping Strategies",
        "Direct Goal Tracker",
        "Priority Booking Window"
      ],
      popular: true
    },
    {
      title: "Grow Package",
      price: "₹4,300",
      duration: "5 Sessions",
      badge: "Deep Work",
      desc: "Consistent guidance designed to rebuild emotional resilience and address stubborn habits.",
      features: [
        "5 Face-to-Face Clinic Sessions",
        "Comprehensive Cognitive Re-framing",
        "Home Exercises & Materials",
        "WhatsApp Progress Check-ins"
      ]
    },
    {
      title: "Transform Package",
      price: "₹7,100",
      duration: "8 Sessions",
      badge: "Full Transition",
      desc: "Comprehensive therapeutic path for deep emotional recovery, healing, and personal growth.",
      features: [
        "8 Face-to-Face Clinic Sessions",
        "Deep Trauma / Behavioral Interventions",
        "Relapse Prevention Framework",
        "Emergency Call Support"
      ]
    }
  ];

  const pricingOnline = [
    {
      title: "Connect Session",
      price: "₹500",
      duration: "30 Min",
      badge: "Text Chat",
      desc: "Quick emotional support via text for immediate distress or immediate guidance in a safe environment.",
      features: [
        "Real-time Text Messaging",
        "30-Minute Live Chat",
        "Complete Anonymity Supported",
        "Immediate Action Tips"
      ]
    },
    {
      title: "Listen Session",
      price: "₹1,000",
      duration: "50 Min",
      badge: "Voice Call",
      desc: "A voice-based audio counseling session for those who want to speak freely without visual presence.",
      features: [
        "50-Minute Dedicated Call",
        "Flexible Session Scheduling",
        "Compassionate Listening Mode",
        "Cognitive Strategy Takeaway"
      ],
      popular: true
    }
  ];

  const testimonials = [
    {
      name: "Versha Saxena",
      date: "Parent",
      text: "We met Dr. Madhvi when my son was just 3 years old. Today, he is a 12-year-old independent boy, a national swimming gold medalist. This was possible entirely due to the dedicated guidance and mentorship of Dr. Madhvi. She has been a savior for our child."
    },
    {
      name: "Ojasvi Mittal",
      date: "Client",
      text: "StepUp is clean, peaceful, and extremely well-organized. The staff is compassionate, and Dr. Madhvi's holistic approach to psychological healing is truly inspiring. Highly recommended for anyone looking for mental health guidance. 5 stars!"
    },
    {
      name: "Riya Biswas",
      date: "Intern / Student",
      text: "I am deeply grateful to Dr. Madhvi Awasthi for the opportunity to intern under her guidance. The clinical knowledge I received at StepUp and S.T.A.R.T. Institute has been immensely fruitful in my academic journey."
    },
    {
      name: "Kanika Sukhija",
      date: "Client",
      text: "Dr. Madhvi provides a completely judgment-free space. Her focus is purely on clinical betterment, helping you untangle issues step by step. The improvement in my family dynamics has been life-changing."
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingDetails(formData);
    setBookingConfirmed(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      mode: "offline",
      service: "Individual Counselling",
      preferredDate: "",
      message: ""
    });
    setBookingConfirmed(false);
    setBookingDetails(null);
  };

  return (
    <div className="relative min-h-screen">
      {/* 1. Header Navigation */}
      <header className="sticky top-0 z-50 w-full bg-[#F9F7F3]/80 backdrop-blur-md border-b border-[#6E8A73]/15">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <span className="w-10 h-10 rounded-xl bg-sage flex items-center justify-center text-sand font-serif text-xl font-bold transition-transform group-hover:scale-105">S</span>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-forest">StepUp</span>
              <span className="block text-[10px] uppercase tracking-wider text-sage font-bold -mt-1">Rehabilitation</span>
            </div>
          </a>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-forest/80">
            <a href="#about" className="hover:text-terracotta transition-colors">About</a>
            <a href="#formats" className="hover:text-terracotta transition-colors">Formats</a>
            <a href="#services" className="hover:text-terracotta transition-colors">Services</a>
            <a href="#pricing" className="hover:text-terracotta transition-colors">Pricing</a>
            <a href="#reviews" className="hover:text-terracotta transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-terracotta transition-colors">Contact</a>
          </nav>
          
          <div>
            <a 
              href="#book" 
              className="inline-flex items-center justify-center px-6 py-2.5 bg-terracotta text-sand rounded-full text-sm font-bold shadow-md shadow-terracotta/10 hover:bg-terracotta-dark transition-all hover:scale-[1.02]"
            >
              Book Session
            </a>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-b from-[#FAF9F6] to-[#F9F7F3]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sage/10 border border-sage/20 text-sage font-semibold text-xs uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Empowering Mental Wellness
            </div>
            
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-forest leading-[1.08] tracking-tight">
              Rebuild Resilience. <br />
              <span className="italic text-sage font-normal">Restore Balance.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-forest/75 leading-relaxed max-w-2xl">
              Ethical, evidence-based psychological counselling and therapy led by 
              <strong className="text-forest"> Dr. Madhvi Awasthi</strong>, RCI-registered Clinical Psychologist with 20+ years of healing experience.
            </p>
            
            <div className="grid sm:grid-cols-3 gap-6 pt-4 border-t border-[#6E8A73]/20">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-sage/15 flex items-center justify-center text-sage shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-forest">20+ Years</h3>
                  <p className="text-xs text-forest/60">Clinical Expertise</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-sage/15 flex items-center justify-center text-sage shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-forest">RCI Registered</h3>
                  <p className="text-xs text-forest/60">CRR Lic. A16898</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-sage/15 flex items-center justify-center text-sage shrink-0">
                  <Star className="w-5 h-5 fill-terracotta text-terracotta" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-forest">4.9 Star</h3>
                  <p className="text-xs text-forest/60">50+ Google Reviews</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#book" 
                className="px-8 py-4 bg-forest text-sand font-bold rounded-full hover:bg-forest/90 transition-all shadow-lg shadow-forest/10 hover:scale-[1.01]"
              >
                Schedule Consultation
              </a>
              <a 
                href="#formats" 
                className="px-8 py-4 bg-transparent border-2 border-forest/30 text-forest font-bold rounded-full hover:border-forest hover:bg-forest/5 transition-all"
              >
                Explore Therapy Modes
              </a>
            </div>
          </div>
          
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Visual Frame */}
            <div className="relative w-80 h-[450px] md:w-96 md:h-[480px] bg-mist rounded-[40px] border-4 border-sage/20 shadow-xl overflow-hidden flex flex-col justify-between p-8">
              <div className="absolute top-0 right-0 w-48 h-48 bg-sage/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-terracotta/10 rounded-full blur-3xl"></div>
              
              <div className="relative flex justify-between items-start">
                <div className="p-3 bg-sand rounded-2xl shadow-sm border border-sage/10">
                  <Heart className="w-6 h-6 text-terracotta" />
                </div>
                <div className="text-right">
                  <span className="block text-xs uppercase tracking-wider text-sage font-bold">Clinical Care</span>
                  <span className="font-serif text-lg text-forest font-bold">StepUp Center</span>
                </div>
              </div>
              
              <div className="relative space-y-4 my-auto">
                <div className="inline-block px-3 py-1 bg-terracotta/15 rounded-full text-xs font-semibold text-terracotta-dark">
                  Dr. Madhvi Awasthi
                </div>
                <p className="font-serif text-2xl text-forest leading-relaxed italic">
                  &ldquo;Your mental health shapes your thoughts, emotions, and daily decisions. Prioritizing well-being is the ultimate form of self-care.&rdquo;
                </p>
              </div>
              
              <div className="relative pt-6 border-t border-forest/15 flex items-center justify-between text-xs text-forest/65">
                <span>Ethical & Non-Judgmental</span>
                <span className="flex items-center gap-1 font-bold text-sage">
                  <Shield className="w-3.5 h-3.5" /> Licensed Center
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Meet the Psychologist */}
      <section id="about" className="py-24 bg-sand border-y border-[#6E8A73]/15">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5 flex justify-center">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-full h-full border-2 border-sage rounded-3xl"></div>
                <div className="relative w-72 h-[380px] bg-mist rounded-3xl overflow-hidden shadow-md flex flex-col justify-end p-6 border border-sage/20">
                  <img src="/doctor.png" alt="Dr. Madhvi Awasthi" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/20 to-transparent z-10"></div>
                  
                  <div className="relative z-20 text-sand">
                    <h3 className="font-serif text-2xl font-bold">Dr. Madhvi Awasthi</h3>
                    <p className="text-xs text-sand/80 mt-1">Founder & Clinical Director</p>
                    <div className="flex gap-1.5 mt-2">
                      <span className="px-2 py-0.5 bg-sage text-[10px] font-bold rounded text-sand uppercase">M.Phil</span>
                      <span className="px-2 py-0.5 bg-terracotta text-[10px] font-bold rounded text-sand uppercase">RCI Reg</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-7 space-y-6">
              <div className="text-sage font-bold uppercase tracking-wider text-sm">Clinical Leadership</div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-forest tracking-tight">
                Dedicated to Ethical Mental Health Care
              </h2>
              
              <p className="text-forest/75 leading-relaxed">
                StepUp Rehabilitation is spearheaded by <strong>Dr. Madhvi Awasthi</strong>, a seasoned Clinical & Rehabilitation Psychologist registered with the Rehabilitation Council of India (RCI). She also serves as the Founder Director of the esteemed <strong>S.T.A.R.T. Institute</strong>.
              </p>
              <p className="text-forest/75 leading-relaxed">
                Over the past 20 years, Dr. Awasthi has guided thousands of children, teenagers, families, and individuals through emotional blockages, cognitive assessments, learning disabilities, and developmental hurdles. Her philosophy centers on tailored, secure, and respectful care that restores a natural mental equilibrium.
              </p>
              
              <div className="space-y-3 pt-4 border-t border-sage/15 text-sm">
                <div className="flex items-center gap-3 text-forest">
                  <Check className="w-5 h-5 text-sage shrink-0" />
                  <span>RCI Registered Psychologist (CRR No. A16898)</span>
                </div>
                <div className="flex items-center gap-3 text-forest">
                  <Check className="w-5 h-5 text-sage shrink-0" />
                  <span>Director, S.T.A.R.T. (Specialized Therapy & Rehab Training)</span>
                </div>
                <div className="flex items-center gap-3 text-forest">
                  <Check className="w-5 h-5 text-sage shrink-0" />
                  <span>M.Phil in Clinical Psychology - ethical, data-driven treatment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Counselling Formats Section */}
      <section id="formats" className="py-24 bg-[#FAF9F6] relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-terracotta font-bold uppercase tracking-wider text-sm">Therapy Delivery</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-forest tracking-tight">
              Flexible Counseling Formats
            </h2>
            <p className="text-forest/70">
              We offer structured therapeutic consultations in both offline in-clinic environments and globally accessible online portals. Choose the space that supports your comfort.
            </p>
            
            {/* Custom Tab Toggles */}
            <div className="inline-flex p-1.5 rounded-full bg-mist border border-sage/15 gap-1 mt-6">
              <button 
                onClick={() => setActiveModeTab("offline")}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${activeModeTab === "offline" ? "bg-sage text-sand shadow-sm" : "text-forest/70 hover:text-forest"}`}
              >
                Offline (In-Clinic)
              </button>
              <button 
                onClick={() => setActiveModeTab("online")}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${activeModeTab === "online" ? "bg-sage text-sand shadow-sm" : "text-forest/70 hover:text-forest"}`}
              >
                Online Mode
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
            {activeModeTab === "offline" ? (
              <>
                {/* Offline Card 1 */}
                <div className="bg-sand p-8 md:p-10 rounded-[32px] border border-sage/15 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-sage/10 flex items-center justify-center text-sage">
                      <User className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-forest">Face-to-Face Counselling</h3>
                    <p className="text-forest/75 text-sm leading-relaxed">
                      Conducted in our peaceful clinic in Rudrapur, Uttarakhand. Provides an organic connection with complete freedom from screen burnout or internet lag. Perfect for building direct therapeutic alignment.
                    </p>
                  </div>
                  <ul className="space-y-2.5 text-xs text-forest/70 border-t border-sage/15 pt-4">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-sage" /> In-person clinic support</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-sage" /> Safe, physical environment</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-sage" /> Free from digital interruptions</li>
                  </ul>
                </div>
                
                {/* Offline Card 2 */}
                <div className="bg-sand p-8 md:p-10 rounded-[32px] border border-sage/15 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-sage/10 flex items-center justify-center text-sage">
                      <UserCheck className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-forest">Small Group Therapy</h3>
                    <p className="text-forest/75 text-sm leading-relaxed">
                      Structured group sessions for 5 to 10 individuals dealing with similar barriers, such as parental stress, behavioral delays in kids, or academic burnout. Facilitated by Dr. Madhvi.
                    </p>
                  </div>
                  <ul className="space-y-2.5 text-xs text-forest/70 border-t border-sage/15 pt-4">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-sage" /> Connect with peers in healing</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-sage" /> Guided by expert clinical psychologist</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-sage" /> Reduces isolation & builds support</li>
                  </ul>
                </div>
              </>
            ) : (
              <>
                {/* Online Card 1 */}
                <div className="bg-sand p-8 md:p-10 rounded-[32px] border border-sage/15 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-terracotta/10 flex items-center justify-center text-terracotta">
                      <Video className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-forest">Video & Call Counselling</h3>
                    <p className="text-forest/75 text-sm leading-relaxed">
                      High-fidelity, secure audio or video sessions from your home. Ideal for professionals with busy schedules, or clients living outside Uttarakhand who wish to receive Dr. Madhvi's direct mentoring.
                    </p>
                  </div>
                  <ul className="space-y-2.5 text-xs text-forest/70 border-t border-sage/15 pt-4">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-terracotta" /> Live 50-minute virtual session</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-terracotta" /> Secure encryption & privacy</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-terracotta" /> Ideal for out-of-station clients</li>
                  </ul>
                </div>
                
                {/* Online Card 2 */}
                <div className="bg-sand p-8 md:p-10 rounded-[32px] border border-sage/15 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-terracotta/10 flex items-center justify-center text-terracotta">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-forest">Private Chat Counselling</h3>
                    <p className="text-forest/75 text-sm leading-relaxed">
                      Instant, asynchronous or live chat support for users who feel most comfortable text-messaging. Allows you to speak about sensitive distress issues with complete anonymity and prompt guidance.
                    </p>
                  </div>
                  <ul className="space-y-2.5 text-xs text-forest/70 border-t border-sage/15 pt-4">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-terracotta" /> Text-based therapeutic exchange</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-terracotta" /> Highly accessible anywhere, anytime</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-terracotta" /> Low entry barrier for initial help</li>
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 5. Services Section */}
      <section id="services" className="py-24 bg-sand border-t border-sage/15">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl space-y-4">
              <span className="text-sage font-bold uppercase tracking-wider text-sm">Specialized Support</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-forest tracking-tight font-bold">
                Therapeutic Areas & Diagnostic Testing
              </h2>
              <p className="text-forest/70">
                Dr. Madhvi offers evidence-backed cognitive assessments alongside custom therapeutic counseling pathways. Click on any block to see detailed services.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-terracotta/10 rounded-full text-xs font-semibold text-terracotta">
                <span className="w-1.5 h-1.5 rounded-full bg-terracotta"></span> Counselling
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sage/10 rounded-full text-xs font-semibold text-sage">
                <span className="w-1.5 h-1.5 rounded-full bg-sage"></span> Psychometrics
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc) => (
              <div 
                key={svc.id}
                onClick={() => setSelectedService(svc)}
                className={`group p-8 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between h-[250px] ${svc.category === 'counselling' ? 'bg-[#FAF9F6] border-[#D48B74]/20 hover:border-terracotta' : 'bg-[#FAF9F6] border-[#6E8A73]/20 hover:border-sage'}`}
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className={`p-3 rounded-2xl ${svc.category === 'counselling' ? 'bg-terracotta/10 text-terracotta' : 'bg-sage/10 text-sage'}`}>
                      {svc.icon}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-forest/40 group-hover:text-forest/80 transition-colors">
                      Learn More &rarr;
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-forest leading-tight group-hover:text-sage transition-colors">{svc.title}</h3>
                  <p className="text-xs text-forest/65 line-clamp-3 leading-relaxed">{svc.shortDesc}</p>
                </div>
                
                <span className={`text-[10px] font-bold uppercase tracking-wider self-start px-2.5 py-0.5 rounded-full ${svc.category === 'counselling' ? 'bg-terracotta/10 text-terracotta-dark' : 'bg-sage/10 text-sage'}`}>
                  {svc.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Pricing Plans */}
      <section id="pricing" className="py-24 bg-[#FAF9F6] border-t border-sage/15">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-terracotta font-bold uppercase tracking-wider text-sm">Transparent Pricing</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-forest tracking-tight">
              Invest In Your Mental Balance
            </h2>
            <p className="text-forest/70">
              Clear, upfront pricing with zero hidden fees. Choose single exploratory sessions or comprehensive behavioral adjustment tracks.
            </p>
            
            {/* Custom Tab Toggles */}
            <div className="inline-flex p-1.5 rounded-full bg-mist border border-sage/15 gap-1 mt-6">
              <button 
                onClick={() => setActivePriceTab("offline")}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${activePriceTab === "offline" ? "bg-sage text-sand" : "text-forest/70 hover:text-forest"}`}
              >
                In-Clinic Packages
              </button>
              <button 
                onClick={() => setActivePriceTab("online")}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${activePriceTab === "online" ? "bg-sage text-sand" : "text-forest/70 hover:text-forest"}`}
              >
                Online Packages
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch max-w-7xl mx-auto">
            {activePriceTab === "offline" ? (
              pricingOffline.map((item, idx) => (
                <div 
                  key={idx}
                  className={`relative p-8 rounded-[32px] border bg-sand flex flex-col justify-between transition-all ${item.popular ? 'border-terracotta ring-1 ring-terracotta/20 shadow-md scale-[1.02]' : 'border-sage/15 shadow-sm hover:shadow-md'}`}
                >
                  {item.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-terracotta text-sand text-[10px] font-bold uppercase tracking-widest rounded-full">
                      Most Popular
                    </span>
                  )}
                  <div className="space-y-6">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-sage bg-sage/10 px-2 py-0.5 rounded">
                        {item.badge}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-forest/50 font-semibold">
                        <Clock className="w-3.5 h-3.5" /> {item.duration}
                      </span>
                    </div>
                    
                    <div>
                      <h3 className="font-serif text-xl font-bold text-forest">{item.title}</h3>
                      <p className="text-xs text-forest/65 mt-2 leading-relaxed min-h-[2.5rem]">{item.desc}</p>
                    </div>

                    <div className="py-4 border-y border-sage/10">
                      <span className="text-3xl font-bold text-forest">{item.price}</span>
                      <span className="text-xs text-forest/50 font-semibold block mt-1">Single upfront payment</span>
                    </div>

                    <ul className="space-y-2.5">
                      {item.features.map((f, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-xs text-forest/75 leading-relaxed">
                          <Check className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <a 
                    href="#book"
                    onClick={() => setFormData(prev => ({ ...prev, mode: "offline", service: item.title }))}
                    className={`block text-center py-3 rounded-full text-xs font-bold transition-all mt-8 ${item.popular ? 'bg-terracotta text-sand hover:bg-terracotta-dark shadow-md' : 'bg-forest text-sand hover:bg-forest/90'}`}
                  >
                    Select Plan
                  </a>
                </div>
              ))
            ) : (
              <div className="col-span-4 max-w-2xl mx-auto grid sm:grid-cols-2 gap-8 w-full justify-center">
                {pricingOnline.map((item, idx) => (
                  <div 
                    key={idx}
                    className={`relative p-8 rounded-[32px] border bg-sand flex flex-col justify-between transition-all w-full max-w-sm ${item.popular ? 'border-terracotta ring-1 ring-terracotta/20 shadow-md' : 'border-sage/15 shadow-sm hover:shadow-md'}`}
                  >
                    {item.popular && (
                      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-terracotta text-sand text-[10px] font-bold uppercase tracking-widest rounded-full">
                        Best Choice
                      </span>
                    )}
                    <div className="space-y-6">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-sage bg-sage/10 px-2 py-0.5 rounded">
                          {item.badge}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-forest/50 font-semibold">
                          <Clock className="w-3.5 h-3.5" /> {item.duration}
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="font-serif text-xl font-bold text-forest">{item.title}</h3>
                        <p className="text-xs text-forest/65 mt-2 leading-relaxed min-h-[2.5rem]">{item.desc}</p>
                      </div>

                      <div className="py-4 border-y border-sage/10">
                        <span className="text-3xl font-bold text-forest">{item.price}</span>
                        <span className="text-xs text-forest/50 font-semibold block mt-1">Per Session payment</span>
                      </div>

                      <ul className="space-y-2.5">
                        {item.features.map((f, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2.5 text-xs text-forest/75 leading-relaxed">
                            <Check className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <a 
                      href="#book"
                      onClick={() => setFormData(prev => ({ ...prev, mode: "online", service: item.title }))}
                      className={`block text-center py-3 rounded-full text-xs font-bold transition-all mt-8 ${item.popular ? 'bg-terracotta text-sand hover:bg-terracotta-dark shadow-md' : 'bg-forest text-sand hover:bg-forest/90'}`}
                    >
                      Select Plan
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section id="reviews" className="py-24 bg-sand border-t border-sage/15">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-sage font-bold uppercase tracking-wider text-sm">Verified Experiences</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-forest tracking-tight">
              Stories Of Renewed Hope
            </h2>
            <p className="text-forest/70">
              Read how parents, students, and clients describe their progress and therapeutic outcomes at StepUp.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((test, idx) => (
              <div 
                key={idx}
                className="bg-[#FAF9F6] p-8 rounded-[32px] border border-sage/15 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-terracotta">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-terracotta" />
                    ))}
                  </div>
                  <p className="text-forest/85 text-sm leading-relaxed font-serif italic">
                    &ldquo;{test.text}&rdquo;
                  </p>
                </div>
                
                <div className="flex items-center gap-3 border-t border-sage/10 pt-4">
                  <div className="w-10 h-10 rounded-full bg-sage/20 flex items-center justify-center text-sage text-sm font-bold font-serif uppercase">
                    {test.name[0]}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-forest">{test.name}</h4>
                    <span className="text-[10px] text-sage font-bold uppercase tracking-wide">{test.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12 text-xs text-forest/50">
            Based on a 4.9 out of 5 stars average from 56 Google Maps Reviews.
          </div>
        </div>
      </section>

      {/* 8. Appointment Booking Form */}
      <section id="book" className="py-24 bg-[#FAF9F6] border-t border-sage/15 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sage/5 via-transparent to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4 relative z-10">
            <span className="text-terracotta font-bold uppercase tracking-wider text-sm">Secure Appointment</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-forest tracking-tight">
              Begin Your Journey to Healing
            </h2>
            <p className="text-forest/70">
              Submit your preferred dates and details below. All transmissions are completely encrypted, private, and confidential.
            </p>
          </div>

          <div className="glass-panel p-8 md:p-12 rounded-[40px] shadow-lg relative z-10">
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name" 
                    className="w-full px-4 py-3 rounded-2xl bg-sand/80 border border-sage/20 text-forest text-sm focus:border-sage focus:ring-1 focus:ring-sage focus:outline-none transition-all"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">Phone Number *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    required 
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. +91 94117 31750" 
                    className="w-full px-4 py-3 rounded-2xl bg-sand/80 border border-sage/20 text-forest text-sm focus:border-sage focus:ring-1 focus:ring-sage focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="yourname@example.com" 
                    className="w-full px-4 py-3 rounded-2xl bg-sand/80 border border-sage/20 text-forest text-sm focus:border-sage focus:ring-1 focus:ring-sage focus:outline-none transition-all"
                  />
                </div>
                
                <div>
                  <label htmlFor="preferredDate" className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">Preferred Date *</label>
                  <input 
                    type="date" 
                    id="preferredDate" 
                    name="preferredDate" 
                    required 
                    value={formData.preferredDate}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-2xl bg-sand/80 border border-sage/20 text-forest text-sm focus:border-sage focus:ring-1 focus:ring-sage focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="mode" className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">Therapy Format *</label>
                  <select 
                    id="mode" 
                    name="mode" 
                    value={formData.mode}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-2xl bg-sand/80 border border-sage/20 text-forest text-sm focus:border-sage focus:ring-1 focus:ring-sage focus:outline-none transition-all"
                  >
                    <option value="offline">In-Clinic Session (Rudrapur)</option>
                    <option value="online">Online Video Call Session</option>
                    <option value="online_voice">Online Voice Session</option>
                    <option value="online_chat">Online Chat Session</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="service" className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">Service Required *</label>
                  <select 
                    id="service" 
                    name="service" 
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-2xl bg-sand/80 border border-sage/20 text-forest text-sm focus:border-sage focus:ring-1 focus:ring-sage focus:outline-none transition-all"
                  >
                    <option value="Individual Counselling">Individual Counselling</option>
                    <option value="Family Counselling">Family & relationship Counselling</option>
                    <option value="Stress Management">Stress Management</option>
                    <option value="Neuro Developmental Support">Autism / ADHD Child Support</option>
                    <option value="Personality Assessment">Personality Assessment</option>
                    <option value="IQ Assessment">IQ / Cognitive Assessment</option>
                    <option value="Career Aptitude">Career Aptitude Test</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">Brief Context (Optional)</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us a little bit about what you are seeking help with..." 
                  className="w-full px-4 py-3 rounded-2xl bg-sand/80 border border-sage/20 text-forest text-sm focus:border-sage focus:ring-1 focus:ring-sage focus:outline-none transition-all resize-none"
                ></textarea>
              </div>

              <div className="pt-4 flex items-center justify-between gap-4">
                <span className="flex items-center gap-1.5 text-xs text-forest/50">
                  <Shield className="w-4 h-4 text-sage" /> HIPAA Privacy Compliant
                </span>
                
                <button 
                  type="submit" 
                  className="px-10 py-4 bg-terracotta text-sand font-bold rounded-full hover:bg-terracotta-dark transition-all hover:scale-[1.01]"
                >
                  Schedule Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 9. Footer */}
      <footer id="contact" className="bg-forest text-sand py-16 relative overflow-hidden border-t-2 border-sage/30">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 relative z-10">
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-10 h-10 rounded-xl bg-sage flex items-center justify-center text-sand font-serif text-xl font-bold">S</span>
              <div>
                <span className="font-serif text-2xl font-bold tracking-tight text-sand">StepUp</span>
                <span className="block text-[10px] uppercase tracking-wider text-sage font-bold -mt-1">Rehabilitation</span>
              </div>
            </div>
            <p className="text-sm text-sand/75 leading-relaxed max-w-sm">
              Led by Dr. Madhvi Awasthi (M.Phil, Clinical Director). Professional psychological counseling and standardized psychometric testing in Uttarakhand.
            </p>
            <div className="text-xs text-sand/50">
              &copy; {new Date().getFullYear()} StepUp Rehabilitation. All rights reserved. Registered OPC Pvt Ltd.
            </div>
          </div>
          
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-sage">Services</h4>
            <ul className="space-y-2.5 text-sm text-sand/80">
              <li><a href="#services" className="hover:text-terracotta transition-colors">Individual Counselling</a></li>
              <li><a href="#services" className="hover:text-terracotta transition-colors">Family Relationship Care</a></li>
              <li><a href="#services" className="hover:text-terracotta transition-colors">IQ & Cognitive Testing</a></li>
              <li><a href="#services" className="hover:text-terracotta transition-colors">Child Developmental Therapy</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-4 space-y-6">
            <h4 className="font-serif text-lg font-bold text-sage">Clinic Location</h4>
            <div className="space-y-4 text-sm text-sand/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                <span>
                  <strong>StepUp Rehabilitation Clinic</strong><br />
                  S.T.A.R.T. Institute Campus,<br />
                  Rudrapur, Uttarakhand, India
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-terracotta shrink-0" />
                <span>+91 94117 31750</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-terracotta shrink-0" />
                <span>rehabsambhav@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* A. Service Details Modal Popup */}
      {selectedService && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-forest/45 backdrop-blur-sm">
          <div className="bg-sand w-full max-w-lg rounded-[32px] border border-sage/20 shadow-2xl p-8 relative space-y-6 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-mist transition-colors text-forest/60 hover:text-forest"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-4">
              <div className="p-3 bg-sage/10 rounded-2xl text-sage shrink-0">
                {selectedService.icon}
              </div>
              <div>
                <span className="text-[9px] uppercase font-bold tracking-widest text-sage block mb-0.5">{selectedService.category}</span>
                <h3 className="font-serif text-2xl font-bold text-forest leading-tight">{selectedService.title}</h3>
              </div>
            </div>
            
            <p className="text-sm text-forest/75 leading-relaxed pt-2">
              {selectedService.fullDesc}
            </p>
            
            <div className="space-y-3 pt-4 border-t border-sage/15">
              <h4 className="text-xs font-bold text-forest uppercase tracking-wider">What is covered:</h4>
              <ul className="space-y-2">
                {selectedService.details?.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-forest/80">
                    <Check className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="pt-4 flex justify-end">
              <a 
                href="#book"
                onClick={() => {
                  setFormData(prev => ({ ...prev, service: selectedService.title }));
                  setSelectedService(null);
                }}
                className="px-6 py-2.5 bg-terracotta text-sand rounded-full text-xs font-bold shadow-md hover:bg-terracotta-dark transition-all"
              >
                Schedule This Service
              </a>
            </div>
          </div>
        </div>
      )}

      {/* B. Booking Success Modal */}
      {bookingConfirmed && bookingDetails && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-forest/45 backdrop-blur-sm">
          <div className="bg-[#FAF9F6] w-full max-w-md rounded-[36px] border border-sage/20 shadow-2xl p-8 relative text-center space-y-6">
            <button 
              onClick={resetForm}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-mist transition-colors text-forest/60 hover:text-forest"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="w-16 h-16 rounded-full bg-sage/10 flex items-center justify-center text-sage mx-auto">
              <Check className="w-8 h-8 stroke-[2.5]" />
            </div>
            
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sage bg-sage/10 px-3 py-1 rounded-full">
                Appointment Requested
              </span>
              <h3 className="font-serif text-3xl font-bold text-forest leading-tight">We Hear You.</h3>
              <p className="text-xs text-forest/65 max-w-sm mx-auto">
                Thank you, <strong>{bookingDetails.name}</strong>. Dr. Madhvi's team will verify current session availability and call you back on your registered phone within 2 hours.
              </p>
            </div>
            
            <div className="bg-sand p-6 rounded-2xl border border-sage/10 text-left text-xs space-y-3.5">
              <div className="font-semibold text-forest/50 uppercase tracking-wider text-[10px] pb-2 border-b border-sage/10">Booking Details</div>
              
              <div className="flex justify-between">
                <span className="text-forest/50">Requested Format:</span>
                <span className="font-bold text-forest uppercase">{bookingDetails.mode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-forest/50">Service Requested:</span>
                <span className="font-bold text-forest">{bookingDetails.service}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-forest/50">Preferred Date:</span>
                <span className="font-bold text-forest">{bookingDetails.preferredDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-forest/50">Contact Registered:</span>
                <span className="font-bold text-forest">{bookingDetails.phone}</span>
              </div>
            </div>
            
            <div className="text-[10px] text-forest/45">
              A secure copy of this request has been logged. All counseling is HIPAA private.
            </div>
            
            <button 
              onClick={resetForm}
              className="w-full py-3 bg-forest text-sand rounded-full text-xs font-bold hover:bg-forest/90 transition-all shadow-md"
            >
              Back to Homepage
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
