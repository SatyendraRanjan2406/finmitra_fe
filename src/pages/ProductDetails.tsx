import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { getProductByName } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { BottomNav } from '@/components/BottomNav';
import { PurchaseForm } from '@/components/PurchaseForm';
import { ArrowLeft, ExternalLink, Wallet, Shield, TrendingUp, Users } from 'lucide-react';

interface Product {
  id: number;
  category: string;
  name: string;
  scheme_description: string;
  purpose: string;
  behavioral_purpose_tag: string;
  minimum_investment: string;
  eligibility: string;
  integration_type: string;
  digital_verification_availability: string;
  official_url: string;
  ufhs_tag: number;
  created_at: string;
  updated_at: string;
}

const ProductDetails = () => {
  const { productName } = useParams<{ productName: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [purchaseFormOpen, setPurchaseFormOpen] = useState(false);
  const { accessToken } = useAuth();
  const { toast } = useToast();
  const { t } = useTranslation();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!accessToken || !productName) return;
      
      try {
        setLoading(true);
        const data = await getProductByName(accessToken, productName);
        // API returns { count, results: [...] }
        if (data.results && data.results.length > 0) {
          setProduct(data.results[0]);
        } else {
          toast({ 
            title: 'Product not found', 
            description: 'The requested product could not be found.',
            variant: 'destructive' 
          });
          navigate('/dashboard');
        }
      } catch (error) {
        toast({ 
          title: 'Error', 
          description: 'Failed to load product details',
          variant: 'destructive' 
        });
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [accessToken, productName, toast, navigate]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Savings & Liquidity':
        return <Wallet className="h-6 w-6" />;
      case 'Insurance & Protection':
        return <Shield className="h-6 w-6" />;
      case 'Wealth Building':
        return <TrendingUp className="h-6 w-6" />;
      default:
        return <Wallet className="h-6 w-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center gap-4 p-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl sm:text-2xl font-bold">Product Details</h1>
        </div>
      </div>

      <div className="mx-auto max-w-4xl space-y-6 p-4 sm:p-6">
        <Card className="border-primary">
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                {getCategoryIcon(product.category)}
              </div>
              <div className="flex-1">
                <CardTitle className="text-2xl sm:text-3xl font-bold mb-2">{product.name}</CardTitle>
                <Badge variant="secondary" className="text-sm">{product.category}</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground">{product.scheme_description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  Purpose
                </h4>
                <p className="text-muted-foreground">{product.purpose}</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold flex items-center gap-2">
                  <Wallet className="h-4 w-4 text-primary" />
                  Minimum Investment
                </h4>
                <Badge variant="outline" className="text-base">{product.minimum_investment}</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Eligibility
              </h4>
              <p className="text-muted-foreground">{product.eligibility}</p>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">Behavioral Purpose</h4>
              <Badge variant="outline">{product.behavioral_purpose_tag}</Badge>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">UFHS Score Tag</h4>
              <Badge className="text-base">{product.ufhs_tag}</Badge>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">Integration & Verification</h4>
              <p className="text-sm text-muted-foreground mb-2">{product.integration_type}</p>
              <div className="flex items-center gap-2">
                <span className="text-sm">{product.digital_verification_availability}</span>
              </div>
            </div>

            <div className="pt-4 border-t space-y-3">
              <Button 
                size="lg" 
                className="w-full gap-2 font-semibold shadow-lg hover:shadow-xl transition-all"
                onClick={() => setPurchaseFormOpen(true)}
              >
                <Wallet className="h-5 w-5" />
                Buy Now
              </Button>
              
              <a 
                href={product.official_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block"
              >
                <Button 
                  size="lg" 
                  variant="outline"
                  className="w-full gap-2 border-primary/30 hover:bg-primary/5"
                >
                  Visit Official Website
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>

      {product && accessToken && (
        <PurchaseForm
          open={purchaseFormOpen}
          onClose={() => setPurchaseFormOpen(false)}
          productId={product.id}
          productName={product.name}
          accessToken={accessToken}
        />
      )}

      <BottomNav />
    </div>
  );
};

export default ProductDetails;
