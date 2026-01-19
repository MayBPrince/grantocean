import { useStore } from '@/store/useStore';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { LandingPage } from '@/components/LandingPage';

const Index = () => {
  const { hasCompletedOnboarding, profile } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (hasCompletedOnboarding && profile) {
      navigate('/dashboard');
    }
  }, [hasCompletedOnboarding, profile, navigate]);

  return <LandingPage />;
};

export default Index;
