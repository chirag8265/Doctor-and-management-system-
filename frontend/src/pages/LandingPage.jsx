import { Link } from 'react-router-dom';
import { CalendarCheck, Shield, Activity, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-16 md:py-24 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-6 animate-fade-in-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
          </span>
          Modern Healthcare At Your Fingertips
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 max-w-4xl leading-tight">
          Seamlessly connect with top <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">medical experts</span>
        </h1>
        
        <p className="text-xl text-slate-500 mb-10 max-w-2xl leading-relaxed">
          Book appointments, manage prescriptions, and access your medical history all in one secure, unified platform engineered for the modern patient.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md mx-auto">
          <Link to="/register" className="btn btn-primary text-lg px-8 py-3 flex items-center justify-center gap-2 w-full sm:w-auto">
            Book an Appointment <ArrowRight className="w-5 h-5" />
          </Link>
          <Link to="/login" className="btn btn-secondary text-lg px-8 py-3 w-full sm:w-auto">
            Doctor Login
          </Link>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="w-full py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: <CalendarCheck className="w-8 h-8 text-primary-500" />, title: 'Easy Booking', desc: 'Find doctors and book appointments instantly with real-time availability.' },
          { icon: <Shield className="w-8 h-8 text-blue-500" />, title: 'Secure Records', desc: 'Your health data is protected with enterprise-grade encryption and access controls.' },
          { icon: <Activity className="w-8 h-8 text-rose-500" />, title: 'Digital Prescriptions', desc: 'Access your prescriptions instantly and track your medical history easily.' }
        ].map((feature, idx) => (
          <div key={idx} className="card flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
            <div className="p-3 bg-slate-50 rounded-xl mb-4 border border-slate-100">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">{feature.title}</h3>
            <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default LandingPage;
