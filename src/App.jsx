import React, { useState, useEffect } from 'react';
import { Dumbbell, Users, Trophy, Clock, Target, Zap, Phone, MapPin } from 'lucide-react';

export default function GymLanding() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const sections = document.querySelectorAll('section');
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActiveSection(index);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const testimonials = [
    { name: "Sarah Johnson", text: "Lost 30 pounds in 3 months! The trainers are amazing and super supportive.", rating: 5 },
    { name: "Mike Chen", text: "Best gym I've ever joined. Great equipment and awesome community vibe.", rating: 5 },
    { name: "Emma Davis", text: "Transformed my life! The personal training sessions are worth every penny.", rating: 5 }
  ];

  const values = [
    { icon: <Trophy className="w-8 h-8" />, title: "Expert Trainers", desc: "Certified professionals with 10+ years experience" },
    { icon: <Clock className="w-8 h-8" />, title: "24/7 Access", desc: "Work out on your schedule, any time of day" },
    { icon: <Users className="w-8 h-8" />, title: "Community", desc: "Join our supportive fitness family" },
    { icon: <Target className="w-8 h-8" />, title: "Custom Plans", desc: "Personalized workout and nutrition guidance" },
    { icon: <Zap className="w-8 h-8" />, title: "Modern Equipment", desc: "State-of-the-art machines and free weights" },
    { icon: <Dumbbell className="w-8 h-8" />, title: "Group Classes", desc: "Over 50 classes weekly included free" }
  ];

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 to-black"></div>
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #22c55e 2px, #22c55e 4px)',
            transform: `translateY(${scrollY * 0.5}px)`
          }}
        ></div>
        
        <div className="relative z-10 text-center px-4 animate-fade-in">
          <div className="inline-block mb-6 animate-bounce-slow">
            <Dumbbell className="w-20 h-20 text-green-500" />
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent animate-slide-up">
            GYM XYZ
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Transform Your Body, Transform Your Life
          </p>
          <button className="bg-green-500 hover:bg-green-600 text-black font-bold px-8 py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-110 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            Start Your Journey Today
          </button>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-green-500 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-green-500 rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="min-h-screen flex items-center justify-center py-20 px-4 bg-gradient-to-b from-black to-green-950/20">
        <div className="max-w-6xl w-full">
          <h2 className="text-5xl md:text-6xl font-black text-center mb-16 bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
            Success Stories
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-green-900/30 to-black border border-green-500/30 p-8 rounded-2xl transform transition-all duration-500 hover:scale-105 hover:border-green-500 animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-green-500 text-2xl">★</span>
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
                <p className="text-green-400 font-bold">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Stack Section */}
      <section className="min-h-screen flex items-center justify-center py-20 px-4 bg-black">
        <div className="max-w-6xl w-full">
          <h2 className="text-5xl md:text-6xl font-black text-center mb-16 bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
            What You Get
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-green-500/10 to-transparent border border-green-500/20 p-6 rounded-xl transition-all duration-500 hover:border-green-500 hover:bg-green-500/20 animate-fade-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-green-500 mb-4 transform transition-transform group-hover:scale-110 group-hover:rotate-12">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-green-400">{value.title}</h3>
                <p className="text-gray-400">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer & CTA Section */}
      <section className="min-h-screen flex items-center justify-center py-20 px-4 bg-gradient-to-b from-black to-green-950/30">
        <div className="max-w-4xl w-full text-center">
          <div className="bg-gradient-to-br from-green-500/20 to-black border-4 border-green-500 p-12 rounded-3xl animate-pulse-glow">
            <div className="inline-block bg-green-500 text-black px-6 py-2 rounded-full font-bold mb-6 animate-bounce-slow">
              LIMITED TIME OFFER
            </div>
            <h2 className="text-5xl md:text-7xl font-black mb-6 text-green-400">
              First Month 50% OFF
            </h2>
            <p className="text-2xl md:text-3xl mb-4 line-through text-gray-500">$99/month</p>
            <p className="text-5xl md:text-6xl font-black text-green-500 mb-8">
              $49.50/month
            </p>
            <p className="text-xl text-gray-300 mb-12">
              + FREE Personal Training Session ($150 value)<br/>
              + FREE Fitness Assessment<br/>
              + FREE Nutrition Consultation
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button className="bg-green-500 hover:bg-green-600 text-black font-bold px-10 py-5 rounded-full text-xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center gap-2">
                <Phone className="w-6 h-6" />
                Contact Now
              </button>
              <button className="bg-transparent border-2 border-green-500 hover:bg-green-500 text-green-500 hover:text-black font-bold px-10 py-5 rounded-full text-xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center gap-2">
                <MapPin className="w-6 h-6" />
                Visit the Gym
              </button>
            </div>
            
            <p className="text-gray-400 mt-8 text-sm">
              *Offer valid for new members only. Limited spots available.
            </p>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes scroll {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(20px);
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(34, 197, 94, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(34, 197, 94, 0.6);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animate-scroll {
          animation: scroll 1.5s ease-in-out infinite;
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}