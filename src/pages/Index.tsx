import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowRight, CheckCircle2, Car, Tractor, Heart,
  Target, CreditCard, BarChart3, Shield, Smartphone,
  Eye, Users, Globe, Lock, Sparkles, Play
} from 'lucide-react';
import { LanguageSelector } from '@/components/LanguageSelector';
import finmitraLogo from '@/assets/finmitra-logo.png';

const Index = () => {
  const navigate = useNavigate();
  const { isAuthenticated, needsQuestionnaire } = useAuth();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      if (needsQuestionnaire) {
        navigate('/questionnaire');
      } else {
        navigate('/dashboard');
      }
    } else {
      navigate('/auth');
    }
  };

  const audiences = [
    {
      icon: Car,
      title: "For Gig Workers & Daily Earners",
      description: "If you're a driver, delivery partner, daily-wage worker or freelance service provider — track what you earn, save for rainy days, and access small loans when you need a little extra.",
      gradient: "from-emerald-500 to-teal-600"
    },
    {
      icon: Tractor,
      title: "For Farmers & Rural Earners",
      description: "No formal salary, unstable income, seasonal work? FinMitra adapts — help with savings even in lean months, crop-cycle–friendly loans, and financial tools that speak your language and match your rhythm.",
      gradient: "from-amber-500 to-orange-600"
    },
    {
      icon: Heart,
      title: "For Retired Folks & Seniors",
      description: "Pension, savings, health needs — FinMitra helps you manage expenses, build a safety net for yourself and your family, and plan for unexpected times — without complexity or jargon.",
      gradient: "from-rose-500 to-pink-600"
    }
  ];

  const features = [
    {
      icon: Target,
      title: "Goal-based saving and micro-investments",
      description: "Even small contributions add up over time."
    },
    {
      icon: CreditCard,
      title: "Micro-loans & flexible credit",
      description: "Get support when you need it, without heavy paperwork."
    },
    {
      icon: BarChart3,
      title: "Expense & income tracking made simple",
      description: "See what's coming in and going out, so you stay in control."
    },
    {
      icon: Shield,
      title: "Family security & basic insurance options",
      description: "Peace of mind for you and those you care about."
    },
    {
      icon: Smartphone,
      title: "Mobile-first, easy interface",
      description: "Use your phone, no bank-branch visits, no complicated forms."
    }
  ];

  const reasons = [
    { icon: Users, text: "Built for everyday people — not just high-net-worth investors." },
    { icon: Sparkles, text: "No big money needed — start with what you can spare." },
    { icon: Globe, text: "Language-friendly & easy to use — even if you're new to digital finance." },
    { icon: Eye, text: "Transparent, honest and trustworthy — no hidden fees or fine print." },
    { icon: Lock, text: "Works around your life — for irregular incomes, seasonal earnings, or fixed pension." }
  ];

  const steps = [
    { number: "1", title: "Install the app & sign up", description: "Quick, digital and easy." },
    { number: "2", title: "Tell us what you earn and what you need", description: "Savings, loan, security or growth." },
    { number: "3", title: "Start saving, borrowing, tracking or investing", description: "Manage everything from one app." }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <img src={finmitraLogo} alt="FinMitra" className="h-10 sm:h-12 w-auto" />
            <div className="flex items-center gap-3 sm:gap-4">
              <LanguageSelector />
              <Button onClick={handleGetStarted} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-tight text-slate-900">
              Your money. Your life.{' '}
              <span className="text-emerald-600">Made simple.</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              No matter how you earn — on the road, on the farm, or after retirement — FinMitra is your friendly partner to manage money, grow savings, and stay secure.
            </p>
            <p className="text-base sm:text-lg text-slate-500 font-medium">
              Simple tools. Real choices. A secure tomorrow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button 
                onClick={handleGetStarted} 
                size="lg" 
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-lg h-14 px-8 shadow-lg shadow-emerald-200"
              >
                Get Started — It's Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg h-14 px-8 border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                <Play className="mr-2 h-5 w-5" />
                See How It Works
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mb-4">
              Who This Is For
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {audiences.map((audience, index) => (
              <Card key={index} className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <CardContent className="p-0">
                  <div className={`bg-gradient-to-br ${audience.gradient} p-6 text-white`}>
                    <audience.icon className="h-12 w-12 mb-4" />
                    <h3 className="font-display font-bold text-xl sm:text-2xl">{audience.title}</h3>
                  </div>
                  <div className="p-6">
                    <p className="text-slate-600 leading-relaxed">{audience.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mb-4">
              What You Get — Everyday Tools That Work
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-emerald-600" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">{feature.title}</h3>
                  <p className="text-slate-600 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose FinMitra */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mb-4">
                Why Choose FinMitra
              </h2>
            </div>
            <div className="space-y-4">
              {reasons.map((reason, index) => (
                <div key={index} className="flex items-start gap-4 p-5 bg-slate-50 rounded-xl hover:bg-emerald-50 transition-colors">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center">
                      <reason.icon className="h-5 w-5 text-white" />
                    </div>
                  </div>
                  <p className="text-slate-700 text-lg leading-relaxed pt-1">{reason.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-emerald-600 to-teal-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4">
              How It Works — In 3 Simple Steps
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="font-display font-bold text-3xl">{step.number}</span>
                </div>
                <h3 className="font-semibold text-xl mb-2">{step.title}</h3>
                <p className="text-emerald-100">{step.description}</p>
                {index < steps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 h-6 w-6 text-white/50" />
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-12 sm:mt-16">
            <p className="text-xl sm:text-2xl font-medium mb-8 text-emerald-100">
              "One app. Your money. Your future."
            </p>
            <Button 
              onClick={handleGetStarted} 
              size="lg" 
              className="bg-white text-emerald-700 hover:bg-emerald-50 text-lg h-14 px-10 shadow-xl"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mb-8">
              Our Promise
            </h2>
            <div className="bg-gradient-to-br from-slate-50 to-emerald-50 rounded-3xl p-8 sm:p-12 border border-emerald-100">
              <p className="text-lg sm:text-xl text-slate-700 leading-relaxed">
                At FinMitra, we believe financial tools should be for everyone — not just the rich.
                Whether you earn daily wages, harvest crops, or depend on a pension — we're here to help you build security, grow savings, and plan for tomorrow — with{' '}
                <span className="font-semibold text-emerald-700">clarity, honesty, and ease.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-20 bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white mb-6">
              Ready to take control of your finances?
            </h2>
            <Button 
              onClick={handleGetStarted} 
              size="lg" 
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-lg h-14 px-10"
            >
              Get Started — It's Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-950 text-slate-400">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <img src={finmitraLogo} alt="FinMitra" className="h-10 w-auto brightness-0 invert opacity-80" />
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <p className="text-sm">© 2024 FinMitra. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
