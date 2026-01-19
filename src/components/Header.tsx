import { Waves, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';
import { useNavigate } from 'react-router-dom';

export function Header() {
  const { profile, isAdmin, setIsAdmin } = useStore();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Waves className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold">Grant Ocean</span>
        </button>

        <div className="flex items-center gap-3">
          {profile && (
            <span className="text-sm text-muted-foreground">
              {profile.name}
            </span>
          )}
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => {
              setIsAdmin(!isAdmin);
              if (!isAdmin) navigate('/admin');
              else navigate('/');
            }}
            className="text-muted-foreground"
          >
            <Settings className="h-4 w-4 mr-1" />
            {isAdmin ? 'Exit Admin' : 'Admin'}
          </Button>
        </div>
      </div>
    </header>
  );
}
