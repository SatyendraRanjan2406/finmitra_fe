import { BottomNav } from '@/components/BottomNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, TrendingUp, Shield } from 'lucide-react';

const recommendations = [
  {
    id: 1,
    title: 'Micro Savings Plan',
    description: 'Start building your emergency fund with small daily contributions',
    match: 95,
    icon: Star,
    color: 'text-yellow-500',
  },
  {
    id: 2,
    title: 'Income Protection',
    description: 'Protect your income with our affordable insurance plan',
    match: 87,
    icon: Shield,
    color: 'text-blue-500',
  },
  {
    id: 3,
    title: 'Growth Investment',
    description: 'Grow your savings with low-risk investment options',
    match: 78,
    icon: TrendingUp,
    color: 'text-green-500',
  },
];

const Recommendations = () => {
  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Recommendations</h1>
          <Badge variant="secondary">3 New</Badge>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-4 sm:space-y-6 p-4 sm:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Personalized for You</CardTitle>
            <CardDescription>Based on your UHFS score and financial profile</CardDescription>
          </CardHeader>
        </Card>

        <div className="space-y-4">
          {recommendations.map((rec) => (
            <Card key={rec.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex gap-3">
                    <div className={`flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-muted ${rec.color}`}>
                      <rec.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-lg sm:text-xl">{rec.title}</CardTitle>
                      <CardDescription className="mt-1 text-sm">{rec.description}</CardDescription>
                    </div>
                  </div>
                  <Badge variant="outline" className="ml-2">{rec.match}% Match</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Button className="flex-1 h-11">Learn More</Button>
                  <Button variant="outline" className="flex-1 h-11">Save for Later</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Recommendations;
