import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, Wallet, Shield, BookOpen, ArrowRight, 
  CheckCircle2, Users, Globe, PiggyBank, CreditCard,
  FileText, Award, Star, Quote, Sparkles, ChevronRight,
  Target, BarChart3, Lock, Zap
} from 'lucide-react';
import { LanguageSelector } from '@/components/LanguageSelector';
import deliveryWorker from '@/assets/delivery-worker.jpg';
import autoDriver from '@/assets/auto-driver.jpg';
import gigWorkersHero from '@/assets/gig-workers-hero.jpg';

const Index = () => {
  const navigate = useNavigate();
  const { isAuthenticated, needsQuestionnaire } = useAuth();
  const { t } = useTranslation();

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

  const features = [
    {
      icon: TrendingUp,
      title: t('landing.features.healthScore'),
      description: t('landing.features.healthScoreDesc'),
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Wallet,
      title: t('landing.features.products'),
      description: t('landing.features.productsDesc'),
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: Shield,
      title: t('landing.features.protection'),
      description: t('landing.features.protectionDesc'),
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: BookOpen,
      title: t('landing.features.literacy'),
      description: t('landing.features.literacyDesc'),
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const benefits = [
    { icon: Target, text: t('landing.benefits.personalized') },
    { icon: Lock, text: t('landing.benefits.secure') },
    { icon: Zap, text: t('landing.benefits.instant') },
    { icon: Award, text: t('landing.benefits.trusted') }
  ];

  const howItWorks = [
    { step: '1', title: t('landing.howItWorks.step1Title'), description: t('landing.howItWorks.step1Desc') },
    { step: '2', title: t('landing.howItWorks.step2Title'), description: t('landing.howItWorks.step2Desc') },
    { step: '3', title: t('landing.howItWorks.step3Title'), description: t('landing.howItWorks.step3Desc') },
    { step: '4', title: t('landing.howItWorks.step4Title'), description: t('landing.howItWorks.step4Desc') }
  ];

  const testimonials = [
    {
      name: t('landing.testimonials.testimonial1Name'),
      role: t('landing.testimonials.testimonial1Role'),
      content: t('landing.testimonials.testimonial1Content'),
      rating: 5,
      image: deliveryWorker
    },
    {
      name: t('landing.testimonials.testimonial2Name'),
      role: t('landing.testimonials.testimonial2Role'),
      content: t('landing.testimonials.testimonial2Content'),
      rating: 5,
      image: autoDriver
    },
    {
      name: t('landing.testimonials.testimonial3Name'),
      role: t('landing.testimonials.testimonial3Role'),
      content: t('landing.testimonials.testimonial3Content'),
      rating: 5,
      image: deliveryWorker
    }
  ];

  const stats = [
    { value: '50K+', label: t('landing.stats.users') },
    { value: '₹100Cr+', label: t('landing.stats.disbursed') },
    { value: '98%', label: t('landing.stats.satisfaction') },
    { value: '24/7', label: t('landing.stats.support') }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Wallet className="h-8 w-8 text-primary" />
              <span className="font-display font-bold text-xl sm:text-2xl">FinGig</span>
            </div>
            <div className="flex items-center gap-3">
              <LanguageSelector />
              <Button onClick={handleGetStarted} size="sm">
                {isAuthenticated ? t('common.continue') : t('common.getStarted')}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 sm:space-y-8">
              <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0">
                <Sparkles className="h-3 w-3 mr-1" />
                {t('landing.hero.badge')}
              </Badge>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-foreground">
                {t('landing.hero.title')}
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                {t('landing.hero.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={handleGetStarted} size="lg" className="text-base sm:text-lg h-12 sm:h-14">
                  {t('common.getStarted')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" className="text-base sm:text-lg h-12 sm:h-14">
                  <Globe className="mr-2 h-5 w-5" />
                  {t('landing.hero.learnMore')}
                </Button>
              </div>
              <div className="flex items-center gap-6 pt-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <benefit.icon className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img src={gigWorkersHero} alt="Gig Workers" className="w-full h-auto" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-xl border border-border">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-3 rounded-full">
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold">{t('landing.hero.verifiedUsers')}</p>
                    <p className="text-sm text-muted-foreground">{t('landing.hero.trustedPlatform')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="font-display font-bold text-3xl sm:text-4xl text-primary mb-2">{stat.value}</p>
                <p className="text-sm sm:text-base text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <Badge className="mb-4 bg-secondary/10 text-secondary hover:bg-secondary/20 border-0">
              {t('landing.features.badge')}
            </Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4">
              {t('landing.features.title')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('landing.features.description')}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20">
                <CardContent className="p-6 space-y-4">
                  <div className={`${feature.bgColor} w-14 h-14 rounded-xl flex items-center justify-center`}>
                    <feature.icon className={`h-7 w-7 ${feature.color}`} />
                  </div>
                  <h3 className="font-display font-semibold text-xl">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                  <Button variant="ghost" size="sm" className="group-hover:translate-x-1 transition-transform">
                    {t('landing.features.explore')}
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <Badge className="mb-4 bg-accent/10 text-accent hover:bg-accent/20 border-0">
              {t('landing.howItWorks.badge')}
            </Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4">
              {t('landing.howItWorks.title')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('landing.howItWorks.description')}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-card border-2 border-border rounded-2xl p-6 space-y-4 h-full">
                  <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
                    {item.step}
                  </div>
                  <h3 className="font-display font-semibold text-xl">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
                {index < howItWorks.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schemes Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-0">
              {t('landing.schemes.badge')}
            </Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4">
              {t('landing.schemes.title')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('landing.schemes.description')}
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {/* India Schemes */}
            <Card className="border-2">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-orange-100 p-3 rounded-full">
                    <Globe className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="font-display font-bold text-2xl">{t('landing.schemes.india.title')}</h3>
                </div>
                <ul className="space-y-4">
                  {[1, 2, 3, 4].map((num) => (
                    <li key={num} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">{t(`landing.schemes.india.scheme${num}Title`)}</p>
                        <p className="text-sm text-muted-foreground">{t(`landing.schemes.india.scheme${num}Desc`)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* UK Schemes */}
            <Card className="border-2">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Globe className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-display font-bold text-2xl">{t('landing.schemes.uk.title')}</h3>
                </div>
                <ul className="space-y-4">
                  {[1, 2, 3, 4].map((num) => (
                    <li key={num} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">{t(`landing.schemes.uk.scheme${num}Title`)}</p>
                        <p className="text-sm text-muted-foreground">{t(`landing.schemes.uk.scheme${num}Desc`)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <Badge className="mb-4 bg-secondary/10 text-secondary hover:bg-secondary/20 border-0">
              {t('landing.testimonials.badge')}
            </Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4">
              {t('landing.testimonials.title')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('landing.testimonials.description')}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="relative overflow-hidden">
                <CardContent className="p-6 space-y-4">
                  <Quote className="h-10 w-10 text-primary/20" />
                  <p className="text-muted-foreground italic">{testimonial.content}</p>
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t">
                    <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-primary to-accent text-primary-foreground border-0 overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAyLTR2LTRjMC0yLTItMi0yLTJoLTRjLTIgMC0yIDItMiAydjRjMCAyIDIgNCAyIDRoNHptMCAwIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
            <CardContent className="p-8 sm:p-12 relative">
              <div className="max-w-3xl mx-auto text-center space-y-6">
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
                  {t('landing.cta.title')}
                </h2>
                <p className="text-lg sm:text-xl opacity-90">
                  {t('landing.cta.description')}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button onClick={handleGetStarted} size="lg" variant="secondary" className="text-base sm:text-lg h-12 sm:h-14">
                    {t('common.getStarted')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button size="lg" variant="outline" className="text-base sm:text-lg h-12 sm:h-14 bg-white/10 hover:bg-white/20 text-white border-white/30">
                    <Users className="mr-2 h-5 w-5" />
                    {t('landing.cta.contactUs')}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Wallet className="h-8 w-8 text-primary" />
                <span className="font-display font-bold text-xl">FinGig</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {t('landing.footer.tagline')}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('landing.footer.product')}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">{t('landing.footer.features')}</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">{t('landing.footer.pricing')}</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">{t('landing.footer.security')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('landing.footer.company')}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">{t('landing.footer.about')}</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">{t('landing.footer.careers')}</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">{t('landing.footer.contact')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('landing.footer.legal')}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">{t('landing.footer.privacy')}</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">{t('landing.footer.terms')}</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>{t('landing.footer.copyright')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
