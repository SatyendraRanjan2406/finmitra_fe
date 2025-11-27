import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { getUHFSScore } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { BottomNav } from '@/components/BottomNav';
import { LanguageSelector } from '@/components/LanguageSelector';
import { Wallet, TrendingUp, Shield, BookOpen, Bike } from 'lucide-react';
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
  const [loading, setLoading] = useState(true);
  const { accessToken, logout } = useAuth();
  const { toast } = useToast();
  const { t } = useTranslation();

  useEffect(() => {
    const fetchData = async () => {
      if (!accessToken) return;
      try {
        const data = await getUHFSScore(accessToken);
        setUhfsData(data);
      } catch (error) {
        toast({ title: 'Error', description: 'Failed to load dashboard data', variant: 'destructive' });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [accessToken, toast]);

  const getRiskColor = (risk: string) => {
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
          <p className="text-lg text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="relative h-32 sm:h-40 md:h-48 overflow-hidden">
        <img 
          src={heroImage} 
          alt="Gig workers community" 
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
            <Button variant="outline" onClick={logout} className="h-9 sm:h-10">Logout</Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-4 sm:space-y-6 p-4 sm:p-6">
        {uhfsData && (
          <>
            <Card className="border-primary">
              <CardHeader className="pb-3 sm:pb-6">
                <CardTitle className="text-2xl sm:text-3xl md:text-4xl flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                  {t('dashboard.uhfsScore')}: {uhfsData.uhfs_score}
                </CardTitle>
                <CardDescription className="pt-2">
                  <Badge className={getRiskColor(uhfsData.overall_risk)}>
                    {uhfsData.overall_risk} Risk
                  </Badge>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
                  <div className="space-y-2">
                    <div className="text-xs sm:text-sm font-medium">Income (I)</div>
                    <Progress value={uhfsData.components.I * 100} className="h-2" />
                    <Badge variant="outline" className="text-xs w-full justify-center">
                      {uhfsData.domain_risk.income}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs sm:text-sm font-medium">Financial (F)</div>
                    <Progress value={uhfsData.components.F * 100} className="h-2" />
                    <Badge variant="outline" className="text-xs w-full justify-center">
                      {uhfsData.domain_risk.financial_behavior}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs sm:text-sm font-medium">Reliability (R)</div>
                    <Progress value={uhfsData.components.R * 100} className="h-2" />
                    <Badge variant="outline" className="text-xs w-full justify-center">
                      {uhfsData.domain_risk.reliability}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs sm:text-sm font-medium">Protection (P)</div>
                    <Progress value={uhfsData.components.P * 100} className="h-2" />
                    <Badge variant="outline" className="text-xs w-full justify-center">
                      {uhfsData.domain_risk.protection}
                    </Badge>
                  </div>
                  <div className="space-y-2 col-span-2 sm:col-span-1">
                    <div className="text-xs sm:text-sm font-medium">Literacy (L)</div>
                    <Progress value={uhfsData.components.L * 100} className="h-2" />
                    <Badge variant="outline" className="text-xs w-full justify-center">
                      {uhfsData.domain_risk.literacy}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div>
              <h2 className="mb-3 sm:mb-4 text-xl sm:text-2xl font-semibold flex items-center gap-2">
                <Wallet className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                Recommended Products
              </h2>
              <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg sm:text-xl flex items-center gap-2">
                      <Wallet className="h-5 w-5 text-primary" />
                      Micro Savings
                    </CardTitle>
                    <CardDescription className="text-sm">Build your emergency fund</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full h-11">Explore</Button>
                  </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg sm:text-xl flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      Micro Loan
                    </CardTitle>
                    <CardDescription className="text-sm">Quick access to credit</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full h-11">Apply Now</Button>
                  </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow sm:col-span-2 md:col-span-1">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg sm:text-xl flex items-center gap-2">
                      <Shield className="h-5 w-5 text-primary" />
                      Health Insurance
                    </CardTitle>
                    <CardDescription className="text-sm">Protect yourself and family</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full h-11">Get Covered</Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h2 className="mb-3 sm:mb-4 text-xl sm:text-2xl font-semibold flex items-center gap-2">
                <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                My Products
              </h2>
              <Card>
                <CardContent className="p-8 sm:p-12">
                  <p className="text-center text-sm sm:text-base text-muted-foreground">
                    No products purchased yet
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
