import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getSuggestedProducts, getUHFSScore } from '@/lib/api';
import { BottomNav } from '@/components/BottomNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Wallet } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Recommendations = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { accessToken } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const fetchProducts = async () => {
      if (!accessToken) return;
      try {
        const scoreData = await getUHFSScore(accessToken);
        const productsResp = await getSuggestedProducts(accessToken, scoreData?.uhfs_score ?? 0);
        setProducts(productsResp?.products ?? []);
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to load products',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [accessToken, toast]);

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
    <div className="min-h-screen bg-background pb-20">
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center gap-4 p-4">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate('/dashboard')}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2 flex-1">
            <Wallet className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">All Recommended Products</h1>
          </div>
          {products.length > 0 && (
            <Badge variant="secondary">{products.length} Products</Badge>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-4 sm:space-y-6 p-4 sm:p-6">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading products...</p>
          </div>
        ) : products.length > 0 ? (
          <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => {
              const category = p.category || 'Other';
              
              return (
                <Card 
                  key={p.id} 
                  className="group hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border-border/50 hover:border-primary/50 overflow-hidden bg-gradient-to-br from-card to-card/80"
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
                      <Badge variant="outline" className="bg-accent/5 border-accent/20 text-accent-foreground font-semibold">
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
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">No products found</p>
            </CardContent>
          </Card>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Recommendations;
