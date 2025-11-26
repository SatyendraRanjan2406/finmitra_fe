import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getUHFSScore } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';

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
    <div className="min-h-screen bg-background p-4">
      <div className="mx-auto max-w-6xl space-y-6 py-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <Button variant="outline" onClick={logout}>Logout</Button>
        </div>

        {uhfsData && (
          <>
            <Card className="border-primary">
              <CardHeader>
                <CardTitle className="text-4xl">UHFS Score: {uhfsData.uhfs_score}</CardTitle>
                <CardDescription>
                  <Badge className={getRiskColor(uhfsData.overall_risk)}>
                    {uhfsData.overall_risk} Risk
                  </Badge>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-5">
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Income (I)</div>
                    <Progress value={uhfsData.components.I * 100} />
                    <Badge variant="outline" className="text-xs">{uhfsData.domain_risk.income}</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Financial (F)</div>
                    <Progress value={uhfsData.components.F * 100} />
                    <Badge variant="outline" className="text-xs">{uhfsData.domain_risk.financial_behavior}</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Reliability (R)</div>
                    <Progress value={uhfsData.components.R * 100} />
                    <Badge variant="outline" className="text-xs">{uhfsData.domain_risk.reliability}</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Protection (P)</div>
                    <Progress value={uhfsData.components.P * 100} />
                    <Badge variant="outline" className="text-xs">{uhfsData.domain_risk.protection}</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Literacy (L)</div>
                    <Progress value={uhfsData.components.L * 100} />
                    <Badge variant="outline" className="text-xs">{uhfsData.domain_risk.literacy}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div>
              <h2 className="mb-4 text-2xl font-semibold">Recommended Products</h2>
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle>Micro Savings</CardTitle>
                    <CardDescription>Build your emergency fund</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full">Explore</Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Micro Loan</CardTitle>
                    <CardDescription>Quick access to credit</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full">Apply Now</Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Health Insurance</CardTitle>
                    <CardDescription>Protect yourself and family</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full">Get Covered</Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h2 className="mb-4 text-2xl font-semibold">My Products</h2>
              <Card>
                <CardContent className="p-6">
                  <p className="text-center text-muted-foreground">No products purchased yet</p>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
