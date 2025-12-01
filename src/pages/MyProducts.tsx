import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getUserPurchases } from '@/lib/api';
import { BottomNav } from '@/components/BottomNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from 'react-i18next';
import { Calendar, IndianRupee, FileText, Clock } from 'lucide-react';

interface Purchase {
  id: number;
  product_name: string;
  product_details: {
    name: string;
    category: string;
    scheme_description: string;
    minimum_investment: string;
    eligibility: string;
    official_url: string;
  };
  user_product: {
    policy_number: string;
    premium_amount: string;
    premium_frequency: string;
    next_premium_due: string;
    maturity_date: string;
    status: string;
  };
  status: string;
}

const MyProducts = () => {
  const { t } = useTranslation();
  const { accessToken } = useAuth();
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPurchases = async () => {
      if (!accessToken) return;
      
      try {
        setLoading(true);
        const data = await getUserPurchases(accessToken);
        setPurchases(data.purchases || []);
      } catch (err) {
        setError('Failed to load your products');
        console.error('Error fetching purchases:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPurchases();
  }, [accessToken]);

  const getStatusColor = (status: string) => {
    switch (status.toUpperCase()) {
      case 'ACTIVE':
        return 'bg-green-500';
      case 'INITIATED':
        return 'bg-blue-500';
      case 'PENDING':
        return 'bg-yellow-500';
      case 'EXPIRED':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 pb-24 pt-20">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-6">{t('common.myProducts')}</h1>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2 mt-2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-20 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <BottomNav />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 pb-24 pt-20">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-6">{t('common.myProducts')}</h1>
          <Card className="border-destructive">
            <CardContent className="pt-6">
              <p className="text-destructive text-center">{error}</p>
            </CardContent>
          </Card>
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 pb-24 pt-20">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">{t('common.myProducts')}</h1>
          <p className="text-muted-foreground mt-2">
            {purchases.length} {purchases.length === 1 ? 'product' : 'products'} enrolled
          </p>
        </div>

        {purchases.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center">
              <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No products enrolled yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {purchases.map((purchase) => (
              <Card key={purchase.id} className="overflow-hidden">
                <CardHeader className="bg-muted/50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg line-clamp-2">
                        {purchase.product_details.name}
                      </CardTitle>
                      <CardDescription className="mt-1">
                        {purchase.product_details.category}
                      </CardDescription>
                    </div>
                    <Badge className={getStatusColor(purchase.status)}>
                      {purchase.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-4 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-start gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="text-sm">
                        <p className="text-muted-foreground">Policy No.</p>
                        <p className="font-medium">{purchase.user_product.policy_number}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <IndianRupee className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="text-sm">
                        <p className="text-muted-foreground">Premium</p>
                        <p className="font-medium">
                          ₹{purchase.user_product.premium_amount}
                          <span className="text-muted-foreground text-xs ml-1">
                            /{purchase.user_product.premium_frequency.toLowerCase()}
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="text-sm">
                        <p className="text-muted-foreground">Next Due</p>
                        <p className="font-medium">
                          {new Date(purchase.user_product.next_premium_due).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="text-sm">
                        <p className="text-muted-foreground">Maturity</p>
                        <p className="font-medium">
                          {new Date(purchase.user_product.maturity_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
};

export default MyProducts;
