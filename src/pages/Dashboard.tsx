import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { getUHFSScore, getSuggestedProducts, getUserPurchases, getRiskRecommendation } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useToast } from '@/hooks/use-toast';
import { BottomNav } from '@/components/BottomNav';
import { LanguageSelector } from '@/components/LanguageSelector';
import { Wallet, TrendingUp, Shield, BookOpen, Bike, ArrowRight, Loader2 } from 'lucide-react';
import heroImage from '@/assets/gig-workers-hero.jpg';

interface UHFSData {
  uhfs_score: number;
  overall_risk: string;
  domain_risk: {
    income: string;
    financial_behavior: string;
    reliability: string;
    protection: string;
    literacy: string;
  };
  components: {
    I: number;
    F: number;
    R: number;
    P: number;
    L: number;
  };
  user?: {
    id: string;
    phone_number: string;
    full_name: string;
    age: number;
    gender: string;
    state: string;
    city_district: string;
  };
}

interface RiskRecommendation {
  id: number;
  risk_category: string;
  risk_trigger: string;
  risk_level: string;
  recommended_instruments: string[];
  behavioral_tag: string;
  intro_section: string;
}

const RISK_CATEGORIES = [
  { name: 'Income Stability Risk', apiName: 'Income Stability', key: 'income' },
  { name: 'Financial Behavior Risk', apiName: 'Financial Behavior', key: 'financial_behavior' },
  { name: 'Reliability & Tenure Risk', apiName: 'Reliability & Tenure', key: 'reliability' },
  { name: 'Protection Readiness Risk', apiName: 'Protection Readiness', key: 'protection' },
] as const;

const Dashboard = () => {
  const [uhfsData, setUhfsData] = useState<UHFSData | null>(null);
  const [suggestedProducts, setSuggestedProducts] = useState<any[] | null>(null);
  const [userPurchases, setUserPurchases] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [productsLoading, setProductsLoading] = useState(false);
  const [purchasesLoading, setPurchasesLoading] = useState(false);
  const [activeCarouselIndex, setActiveCarouselIndex] = useState(0);
  const [activePurchasesIndex, setActivePurchasesIndex] = useState(0);
  const [riskRecommendations, setRiskRecommendations] = useState<Record<string, RiskRecommendation | null>>({});
  const [riskLoading, setRiskLoading] = useState<Record<string, boolean>>({});
  const { accessToken, logout } = useAuth();
  const { toast } = useToast();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const fetchRiskRecommendation = async (apiRiskName: string, riskLevel: string, displayName: string) => {
    if (!accessToken) return;
    // Skip if already loaded - use displayName as key
    if (riskRecommendations[displayName]) return;
    
    setRiskLoading(prev => ({ ...prev, [displayName]: true }));
    try {
      console.log('Fetching risk recommendation for:', apiRiskName, 'level:', riskLevel);
      const data = await getRiskRecommendation(accessToken, apiRiskName, riskLevel);
      console.log('Risk recommendation response:', data);
      setRiskRecommendations(prev => ({ ...prev, [displayName]: data }));
    } catch (error) {
      console.error('Failed to fetch risk recommendation:', error);
      // Set empty object so we don't keep retrying
      setRiskRecommendations(prev => ({ ...prev, [displayName]: { intro_section: 'Unable to load recommendations at this time.', behavioral_tag: '', risk_trigger: '', recommended_instruments: [] } as RiskRecommendation }));
      toast({ title: 'Error', description: 'Failed to load recommendations', variant: 'destructive' });
    } finally {
      setRiskLoading(prev => ({ ...prev, [displayName]: false }));
    }
  };

  const handleAccordionChange = (value: string) => {
    if (!value || !uhfsData) return;
    
    const category = RISK_CATEGORIES.find(c => c.name === value);
    if (category) {
      const riskLevel = uhfsData.domain_risk[category.key as keyof typeof uhfsData.domain_risk];
      if (riskLevel) {
        fetchRiskRecommendation(category.apiName, riskLevel, value);
      }
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!accessToken) return;
      try {
        const data = await getUHFSScore(accessToken);
        setUhfsData(data);
        // fetch suggested products when score available
        try {
          setProductsLoading(true);
          const productsResp = await getSuggestedProducts(accessToken, data?.uhfs_score ?? 0);
          // API returns { products: [...] }
          setSuggestedProducts(productsResp?.products ?? []);
        } catch (err) {
          // don't block the dashboard if suggested products fail
          console.error('suggested products error', err);
          setSuggestedProducts([]);
        } finally {
          setProductsLoading(false);
        }
        // fetch user purchases
        try {
          setPurchasesLoading(true);
          const purchasesResp = await getUserPurchases(accessToken);
          setUserPurchases(purchasesResp?.purchases ?? []);
        } catch (err) {
          console.error('user purchases error', err);
          setUserPurchases([]);
        } finally {
          setPurchasesLoading(false);
        }
      } catch (error) {
        toast({ title: t('dashboard.error'), description: t('dashboard.loadError'), variant: 'destructive' });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [accessToken, toast]);

  const getRiskColor = (risk?: string | null) => {
    if (!risk) return 'bg-muted';
    switch (risk.toLowerCase()) {
      case 'low': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-red-500';
      default: return 'bg-muted';
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">{t('dashboard.loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="relative h-32 sm:h-40 md:h-48 overflow-hidden">
        <img 
          src={heroImage} 
          alt={t('dashboard.heroAlt')} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-2">
            <Bike className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">{t('dashboard.welcome')}</h1>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSelector />
            <Button variant="outline" onClick={logout} className="h-9 sm:h-10">{t('common.logout')}</Button>
          </div>
        </div>
      </div>

      {/* User Profile Card */}
      {uhfsData?.user && (
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-4">
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <CardContent className="p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-bold text-primary mb-3">
                {t('dashboard.welcomeUser', { name: uhfsData.user.full_name || 'User' })}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {uhfsData.user.full_name && (
                  <div className="bg-background/60 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">{t('dashboard.fullName')}</p>
                    <p className="font-semibold text-sm">{uhfsData.user.full_name}</p>
                  </div>
                )}
                {uhfsData.user.age && (
                  <div className="bg-background/60 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">{t('dashboard.age')}</p>
                    <p className="font-semibold text-sm">{uhfsData.user.age}</p>
                  </div>
                )}
                {uhfsData.user.gender && (
                  <div className="bg-background/60 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">{t('dashboard.gender')}</p>
                    <p className="font-semibold text-sm">{uhfsData.user.gender}</p>
                  </div>
                )}
                {uhfsData.user.state && (
                  <div className="bg-background/60 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">{t('dashboard.state')}</p>
                    <p className="font-semibold text-sm">{uhfsData.user.state}</p>
                  </div>
                )}
                {uhfsData.user.city_district && (
                  <div className="bg-background/60 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">{t('dashboard.cityDistrict')}</p>
                    <p className="font-semibold text-sm">{uhfsData.user.city_district}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="mx-auto max-w-6xl space-y-4 sm:space-y-6 p-4 sm:p-6">
        {uhfsData && (
          <>
            <Card className="border-primary">
              <CardHeader className="pb-3 sm:pb-6">
                <CardTitle className="text-xl sm:text-2xl flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  {t('dashboard.uhfsScore')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-48 h-48 sm:w-56 sm:h-56">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
                      <circle
                        cx="100"
                        cy="100"
                        r="85"
                        fill="none"
                        stroke="hsl(var(--muted))"
                        strokeWidth="12"
                      />
                      <circle
                        cx="100"
                        cy="100"
                        r="85"
                        fill="none"
                        stroke="hsl(var(--primary))"
                        strokeWidth="12"
                        strokeDasharray={`${(((uhfsData?.uhfs_score ?? 0) - 300) / 550) * 534} 534`}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-4xl sm:text-5xl font-bold text-primary">
                        {uhfsData?.uhfs_score ?? 0}
                      </div>
                      <Badge className={`mt-2 ${getRiskColor(uhfsData?.overall_risk)}`}>
                        {(uhfsData?.overall_risk ?? '')} {t('dashboard.risk')}
                      </Badge>
                    </div>
                  </div>
                  <Button 
                    onClick={() => navigate('/financial-health')}
                    size="lg"
                    className="gap-2"
                  >
                    {t('dashboard.improveScore')}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>

              </CardContent>
            </Card>

            {/* Risk Level Accordions - Separate Section */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-muted/30">
              <CardHeader className="pb-3">
                <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <span>Your score indication of your financial health - Know how you can improve it</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible onValueChange={handleAccordionChange} className="space-y-3">
                  {RISK_CATEGORIES.map((category) => {
                    const riskLevel = uhfsData?.domain_risk?.[category.key as keyof typeof uhfsData.domain_risk] ?? 'Medium';
                    const recommendation = riskRecommendations[category.name];
                    const isLoading = riskLoading[category.name];

                    return (
                      <AccordionItem 
                        key={category.name} 
                        value={category.name}
                        className="border border-border/40 rounded-xl px-4 bg-background/60 backdrop-blur-sm shadow-sm data-[state=open]:shadow-md data-[state=open]:border-primary/30 transition-all duration-200"
                      >
                        <AccordionTrigger className="hover:no-underline py-4">
                          <div className="flex items-center gap-3">
                            <div className={`h-3 w-3 rounded-full ${getRiskColor(riskLevel)}`} />
                            <span className="font-semibold text-foreground">{category.name}</span>
                            <Badge className={`${getRiskColor(riskLevel)} text-white shadow-sm`}>
                              {riskLevel}
                            </Badge>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-4">
                          {isLoading ? (
                            <div className="flex items-center justify-center py-8 bg-muted/30 rounded-xl">
                              <Loader2 className="h-6 w-6 animate-spin text-primary" />
                              <span className="ml-2 text-muted-foreground">Loading recommendations...</span>
                            </div>
                          ) : recommendation ? (
                            <div className="space-y-4">
                              {recommendation.intro_section && (
                                <div className="bg-muted/40 rounded-xl p-4 border border-border/30">
                                  <p className="text-sm text-muted-foreground leading-relaxed">{recommendation.intro_section}</p>
                                </div>
                              )}
                              <div className="flex items-center gap-2 flex-wrap">
                                {recommendation.behavioral_tag && (
                                  <Badge variant="secondary" className="text-xs bg-secondary/20 text-secondary-foreground border border-secondary/30">
                                    {recommendation.behavioral_tag}
                                  </Badge>
                                )}
                                {recommendation.risk_trigger && (
                                  <span className="text-xs text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">
                                    {recommendation.risk_trigger}
                                  </span>
                                )}
                              </div>
                              
                              {/* Horizontal scrollable product cards */}
                              {recommendation.recommended_instruments && recommendation.recommended_instruments.length > 0 ? (
                                <div className="overflow-x-auto scrollbar-hide -mx-2 pt-2">
                                  <div className="flex gap-4 px-2 pb-2">
                                    {recommendation.recommended_instruments.map((instrument, idx) => (
                                      <Card 
                                        key={idx} 
                                        className="flex-shrink-0 w-72 border border-border/50 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer bg-gradient-to-br from-muted to-muted/80 hover:scale-[1.02] hover:-translate-y-1"
                                        onClick={() => navigate(`/product/${encodeURIComponent(instrument)}`)}
                                      >
                                        <CardContent className="p-5">
                                          <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 shadow-inner">
                                            <Shield className="h-7 w-7 text-primary" />
                                          </div>
                                          <h4 className="font-bold text-sm line-clamp-2 mb-3 text-foreground">{instrument}</h4>
                                          <Button size="sm" className="w-full bg-primary/10 hover:bg-primary hover:text-primary-foreground text-primary border-0 font-medium transition-colors">
                                            View Details
                                            <ArrowRight className="h-4 w-4 ml-1" />
                                          </Button>
                                        </CardContent>
                                      </Card>
                                    ))}
                                  </div>
                                </div>
                              ) : (
                                <div className="bg-muted/30 rounded-xl p-6 text-center">
                                  <p className="text-sm text-muted-foreground">No specific products recommended for this category.</p>
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="bg-muted/30 rounded-xl p-6 text-center">
                              <p className="text-sm text-muted-foreground">Click to load recommendations</p>
                            </div>
                          )}
                        </AccordionContent>
                      </AccordionItem>
                    );
                  })}
                </Accordion>
              </CardContent>
            </Card>

            <div>
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <h2 className="text-xl sm:text-2xl font-semibold flex items-center gap-2">
                  <Wallet className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  {t('dashboard.recommendedProducts')}
                </h2>
                {suggestedProducts && suggestedProducts.length > 3 && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => navigate('/recommendations')}
                    className="gap-2"
                  >
                    Show More
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
              {productsLoading ? (
                <p className="text-sm text-muted-foreground">{t('dashboard.loadingProducts') ?? 'Loading suggested products...'}</p>
              ) : (
                <div className="relative">
                  <div 
                    className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-4 sm:-mx-6"
                    onScroll={(e) => {
                      const scrollLeft = e.currentTarget.scrollLeft;
                      const cardWidth = e.currentTarget.scrollWidth / (suggestedProducts?.slice(0, 3).length || 1);
                      const index = Math.round(scrollLeft / cardWidth);
                      setActiveCarouselIndex(index);
                    }}
                  >
                    {(suggestedProducts && suggestedProducts.length > 0) ? (
                      <>
                        {suggestedProducts.slice(0, 3).map((p, idx) => {
                          const category = p.category || 'Other';

                          const CategoryIcon = ({ category }: { category: string }) => {
                            switch (category) {
                              case 'Savings & Liquidity':
                                return (
                                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 3v18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M5 7h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M7 11h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                );
                              case 'Credit & Income Smoothing':
                                return (
                                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3 12h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M12 3v18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                );
                              case 'Insurance & Protection':
                                return (
                                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 2l8 4v6c0 6-8 10-8 10s-8-4-8-10V6l8-4z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" />
                                  </svg>
                                );
                              case 'Wealth Building':
                                return (
                                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3 17l6-6 4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                );
                              case 'Welfare & Basic Support':
                                return (
                                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 2a7 7 0 017 7v6a7 7 0 11-14 0V9a7 7 0 017-7z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M8 14h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                );
                              default:
                                return (
                                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.2" />
                                  </svg>
                                );
                            }
                          };

                          return (
                            <Card 
                              key={p.id} 
                              className="group hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/50 overflow-hidden bg-gradient-to-br from-card to-card/80 w-screen sm:max-w-[600px] snap-start flex-shrink-0 h-[400px] flex flex-col mx-auto"
                            >
                              <CardHeader className="pb-4">
                                <div className="flex items-start gap-4">
                                  <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-primary flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                                    <CategoryIcon category={category} />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <CardTitle className="text-lg sm:text-xl font-bold leading-tight mb-2 line-clamp-2">
                                      {p.name}
                                    </CardTitle>
                                    <Badge variant="secondary" className="text-xs font-medium">
                                      {p.category}
                                    </Badge>
                                  </div>
                                </div>
                              </CardHeader>
                              
                              <CardContent className="space-y-4">
                                <CardDescription className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                                  {p.scheme_description}
                                </CardDescription>

                                <div className="flex flex-wrap items-center gap-2">
                                  <Badge variant="outline" className="bg-primary/5 border-primary/20 text-primary font-semibold">
                                    UHFS: {p.ufhs_tag ?? '—'}
                                  </Badge>
                                  <Badge variant="outline" className="bg-accent/5 border-accent/20 text-foreground font-semibold">
                                    {p.minimum_investment ?? '—'}
                                  </Badge>
                                </div>

                                <div className="pt-2">
                                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Purpose</p>
                                  <p className="text-sm font-medium">{p.purpose}</p>
                                </div>

                                <div className="pt-2 flex gap-2">
                                  <a href={p.official_url} target="_blank" rel="noreferrer" className="flex-1">
                                    <Button 
                                      size="sm"
                                      className="w-full font-semibold shadow-sm hover:shadow-md transition-shadow"
                                    >
                                      View
                                    </Button>
                                  </a>
                                  <Button 
                                    size="sm"
                                    variant="outline" 
                                    className="flex-1 font-semibold border-primary/30 hover:bg-primary/5 hover:border-primary transition-colors"
                                    onClick={() => navigate(`/product/${encodeURIComponent(p.name)}`)}
                                  >
                                    Details
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                        {suggestedProducts.length > 3 && (
                          <Card 
                            className="group hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/50 overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5 w-screen sm:max-w-[600px] snap-start flex-shrink-0 h-[400px] flex flex-col mx-auto cursor-pointer"
                            onClick={() => navigate('/recommendations')}
                          >
                            <CardContent className="flex flex-col items-center justify-center h-full space-y-6">
                              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                <ArrowRight className="h-12 w-12 text-primary" />
                              </div>
                              <div className="text-center space-y-2">
                                <h3 className="text-2xl font-bold text-foreground">View All Products</h3>
                                <p className="text-muted-foreground">
                                  {suggestedProducts.length} products available
                                </p>
                              </div>
                              <Button size="lg" className="gap-2">
                                Explore More
                                <ArrowRight className="h-4 w-4" />
                              </Button>
                            </CardContent>
                          </Card>
                        )}
                      </>
                    ) : (
                      <Card className="w-screen sm:max-w-[600px] mx-auto">
                        <CardContent className="p-8">
                          <p className="text-sm text-muted-foreground text-center">{t('dashboard.noSuggestedProducts') ?? 'No suggested products found.'}</p>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                  {suggestedProducts && suggestedProducts.length > 1 && (
                    <div className="flex justify-center gap-2 mt-4">
                      {[...Array(Math.min(suggestedProducts.length > 3 ? 4 : 3, suggestedProducts.length))].map((_, idx) => (
                        <div 
                          key={idx}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            idx === activeCarouselIndex 
                              ? 'w-8 bg-primary' 
                              : 'w-2 bg-muted-foreground/30'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <h2 className="text-xl sm:text-2xl font-semibold flex items-center gap-2">
                  <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  {t('dashboard.myProducts')}
                </h2>
                {userPurchases && userPurchases.length > 3 && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => navigate('/recommendations?tab=my-products')}
                    className="gap-2"
                  >
                    View More
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
              {purchasesLoading ? (
                <p className="text-sm text-muted-foreground">{t('dashboard.loadingProducts') ?? 'Loading your products...'}</p>
              ) : (
                <div className="relative">
                  <div 
                    className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-4 sm:-mx-6"
                    onScroll={(e) => {
                      const scrollLeft = e.currentTarget.scrollLeft;
                      const cardWidth = e.currentTarget.scrollWidth / (userPurchases?.slice(0, 3).length || 1);
                      const index = Math.round(scrollLeft / cardWidth);
                      setActivePurchasesIndex(index);
                    }}
                  >
                    {(userPurchases && userPurchases.length > 0) ? (
                      <>
                        {userPurchases.slice(0, 3).map((purchase) => (
                          <Card 
                            key={purchase.id} 
                            className="group hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/50 overflow-hidden bg-gradient-to-br from-card to-card/80 w-screen sm:max-w-[600px] snap-start flex-shrink-0 h-[400px] flex flex-col mx-auto"
                          >
                            <CardHeader className="pb-4 bg-muted/50">
                              <div className="flex items-start justify-between">
                                <div className="flex-1 min-w-0">
                                  <CardTitle className="text-lg sm:text-xl font-bold leading-tight mb-2 line-clamp-2">
                                    {purchase.product_details.name}
                                  </CardTitle>
                                  <Badge variant="secondary" className="text-xs font-medium">
                                    {purchase.product_details.category}
                                  </Badge>
                                </div>
                                <Badge className={`${purchase.status === 'ACTIVE' ? 'bg-green-500' : purchase.status === 'INITIATED' ? 'bg-blue-500' : 'bg-gray-500'} ml-2`}>
                                  {purchase.status}
                                </Badge>
                              </div>
                            </CardHeader>
                            
                            <CardContent className="space-y-4 flex-1">
                              <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                  <p className="text-xs text-muted-foreground font-medium">Policy No.</p>
                                  <p className="font-medium text-sm">{purchase.user_product.policy_number}</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-xs text-muted-foreground font-medium">Premium</p>
                                  <p className="font-medium text-sm">
                                    ₹{purchase.user_product.premium_amount}
                                    <span className="text-muted-foreground text-xs ml-1">
                                      /{purchase.user_product.premium_frequency.toLowerCase()}
                                    </span>
                                  </p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-xs text-muted-foreground font-medium">Next Due</p>
                                  <p className="font-medium text-sm">
                                    {new Date(purchase.user_product.next_premium_due).toLocaleDateString()}
                                  </p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-xs text-muted-foreground font-medium">Maturity Date</p>
                                  <p className="font-medium text-sm">
                                    {new Date(purchase.user_product.maturity_date).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>

                              <div className="pt-2">
                                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Purpose</p>
                                <p className="text-sm font-medium">{purchase.product_details.purpose}</p>
                              </div>

                              <div className="pt-2">
                                <Button 
                                  size="sm"
                                  variant="outline" 
                                  className="w-full font-semibold"
                                  onClick={() => navigate(`/product/${encodeURIComponent(purchase.product_details.name)}`)}
                                >
                                  View Details
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                        {userPurchases.length > 3 && (
                          <Card 
                            className="group hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/50 overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5 w-screen sm:max-w-[600px] snap-start flex-shrink-0 h-[400px] flex flex-col mx-auto cursor-pointer"
                            onClick={() => navigate('/recommendations?tab=my-products')}
                          >
                            <CardContent className="flex flex-col items-center justify-center h-full space-y-6">
                              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                <ArrowRight className="h-12 w-12 text-primary" />
                              </div>
                              <div className="text-center space-y-2">
                                <h3 className="text-2xl font-bold text-foreground">View All Products</h3>
                                <p className="text-muted-foreground">
                                  {userPurchases.length} products enrolled
                                </p>
                              </div>
                              <Button size="lg" className="gap-2">
                                View More
                                <ArrowRight className="h-4 w-4" />
                              </Button>
                            </CardContent>
                          </Card>
                        )}
                      </>
                    ) : (
                      <Card className="w-screen sm:max-w-[600px] mx-auto">
                        <CardContent className="p-8">
                          <p className="text-sm text-muted-foreground text-center">{t('dashboard.noProducts')}</p>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                  {userPurchases && userPurchases.length > 1 && (
                    <div className="flex justify-center gap-2 mt-4">
                      {[...Array(Math.min(userPurchases.length > 3 ? 4 : 3, userPurchases.length))].map((_, idx) => (
                        <div 
                          key={idx}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            idx === activePurchasesIndex 
                              ? 'w-8 bg-primary' 
                              : 'w-2 bg-muted-foreground/30'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Dashboard;
