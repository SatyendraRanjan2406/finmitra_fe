import { Home, BarChart3, MessageSquare, CreditCard } from 'lucide-react';
import { NavLink } from '@/components/NavLink';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

export const BottomNav = () => {
  const { t } = useTranslation();
  
  const navItems = [
    { path: '/dashboard', label: t('common.home'), icon: Home },
    { path: '/financial-health', label: t('common.financialHealth'), icon: BarChart3, badge: '65' },
    { path: '/ai-companion', label: t('common.aiCompanion'), icon: MessageSquare, badge: 'New' },
    { path: '/recommendations', label: t('common.recommendations'), icon: CreditCard, badge: '3' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="grid grid-cols-4 h-16 sm:h-20">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className="flex flex-col items-center justify-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
            activeClassName="text-primary font-medium"
          >
            <div className="relative">
              <item.icon className="h-5 w-5 sm:h-6 sm:w-6" />
              {item.badge && (
                <span className={cn(
                  "absolute -top-1 -right-1 min-w-[16px] h-4 px-1 flex items-center justify-center text-[10px] font-medium rounded-full",
                  item.badge === 'New' 
                    ? "bg-blue-500 text-white" 
                    : "bg-primary text-primary-foreground"
                )}>
                  {item.badge}
                </span>
              )}
            </div>
            <span className="text-[10px] sm:text-xs">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
