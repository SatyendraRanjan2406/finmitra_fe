import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { getUHFSScore, getSuggestedProducts } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { BottomNav } from '@/components/BottomNav';
import { LanguageSelector } from '@/components/LanguageSelector';
import { Wallet, TrendingUp, Shield, BookOpen, Bike, ArrowRight } from 'lucide-react';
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
}

const Dashboard = () => {
  const [uhfsData, setUhfsData] = useState<UHFSData | null>(null);
  const [suggestedProducts, setSuggestedProducts] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [productsLoading, setProductsLoading] = useState(false);
  const { accessToken, logout } = useAuth();
  const { toast } = useToast();
  const { t } = useTranslation();
  const navigate = useNavigate();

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
                
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
                  <div className="space-y-2">
                    <div className="text-xs sm:text-sm font-medium">{t('dashboard.income')} (I)</div>
                    <Progress value={(uhfsData?.components?.I ?? 0) * 100} className="h-2" />
                    <Badge variant="outline" className="text-xs w-full justify-center">
                      {uhfsData?.domain_risk?.income ?? ''}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs sm:text-sm font-medium">{t('dashboard.financial')} (F)</div>
                    <Progress value={(uhfsData?.components?.F ?? 0) * 100} className="h-2" />
                    <Badge variant="outline" className="text-xs w-full justify-center">
                      {uhfsData?.domain_risk?.financial_behavior ?? ''}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs sm:text-sm font-medium">{t('dashboard.reliability')} (R)</div>
                    <Progress value={(uhfsData?.components?.R ?? 0) * 100} className="h-2" />
                    <Badge variant="outline" className="text-xs w-full justify-center">
                      {uhfsData?.domain_risk?.reliability ?? ''}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs sm:text-sm font-medium">{t('dashboard.protection')} (P)</div>
                    <Progress value={(uhfsData?.components?.P ?? 0) * 100} className="h-2" />
                    <Badge variant="outline" className="text-xs w-full justify-center">
                      {uhfsData?.domain_risk?.protection ?? ''}
                    </Badge>
                  </div>
                  <div className="space-y-2 col-span-2 sm:col-span-1">
                    <div className="text-xs sm:text-sm font-medium">{t('dashboard.literacy')} (L)</div>
                    <Progress value={(uhfsData?.components?.L ?? 0) * 100} className="h-2" />
                    <Badge variant="outline" className="text-xs w-full justify-center">
                      {uhfsData?.domain_risk?.literacy ?? ''}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div>
              <h2 className="mb-3 sm:mb-4 text-xl sm:text-2xl font-semibold flex items-center gap-2">
                <Wallet className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                {t('dashboard.recommendedProducts')}
              </h2>
              {productsLoading ? (
                <p className="text-sm text-muted-foreground">{t('dashboard.loadingProducts') ?? 'Loading suggested products...'}</p>
              ) : (
                <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                  {(suggestedProducts && suggestedProducts.length > 0) ? (
                      suggestedProducts.map((p) => {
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
                          <Card key={p.id} className="hover:shadow-lg transition-shadow">
                            <CardHeader className="flex items-start gap-4 pb-3">
                              <div className="flex-shrink-0">
                                <div className="h-12 w-12 rounded-lg bg-sky-50 flex items-center justify-center text-sky-600">
                                  <CategoryIcon category={category} />
                                </div>
                              </div>
                              <div className="flex-1">
                                <CardTitle className="text-lg sm:text-2xl font-display font-bold leading-snug">{p.name}</CardTitle>
                                <div className="text-sm text-muted-foreground mt-1">{p.category}</div>
                                <CardDescription className="text-sm text-muted-foreground mt-3">{p.scheme_description}</CardDescription>

                                <div className="mt-4 flex flex-col items-start gap-3">
                                  <div className="flex flex-col items-start gap-2">
                                    <div className="flex items-center gap-3">
                                      <span className="mx-auto inline-flex items-center justify-center rounded-full bg-muted/10 text-muted-foreground px-3 py-1 text-sm font-medium">{p.ufhs_tag ?? ''}</span>
                                    </div>
                                    <div className="mx-auto">
                                      <span className="inline-flex items-center justify-center rounded-full bg-amber-50 border border-amber-100 px-4 py-2 text-sm font-medium text-amber-700">{p.minimum_investment ?? '—'}</span>
                                    </div>
                                  </div>
                                  <div className="text-sm text-muted-foreground">{p.purpose}</div>
                                </div>
                              </div>
                              <div className="ml-4 hidden sm:flex flex-col items-end gap-2">
                                {/* Small right-side badge (kept for large screens) */}
                                <span className="rounded-full bg-muted/60 px-3 py-1 text-sm font-medium">{p.ufhs_tag ?? ''}</span>
                                <span className="rounded-full bg-secondary/5 text-secondary border border-border px-3 py-1 text-sm">{p.minimum_investment ?? '—'}</span>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <div className="mt-2 flex gap-3 items-center">
                                <a href={p.official_url} target="_blank" rel="noreferrer">
                                  <Button className="h-10 rounded-full bg-primary text-primary-foreground px-5 hover:brightness-95">View</Button>
                                </a>
                                <Button 
                                  variant="outline" 
                                  className="h-10 rounded-full border-primary text-foreground px-5"
                                  onClick={() => navigate(`/product/${encodeURIComponent(p.name)}`)}
                                >
                                  Details
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })
                    ) : (
                    <Card>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{t('dashboard.noSuggestedProducts') ?? 'No suggested products found.'}</p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}
            </div>

            <div>
              <h2 className="mb-3 sm:mb-4 text-xl sm:text-2xl font-semibold flex items-center gap-2">
                <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                {t('dashboard.myProducts')}
              </h2>
              <Card>
                <CardContent className="p-8 sm:p-12">
                  <p className="text-center text-sm sm:text-base text-muted-foreground">
                    {t('dashboard.noProducts')}
                  </p>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Dashboard;
