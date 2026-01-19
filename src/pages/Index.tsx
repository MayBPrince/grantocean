import { useStore } from '@/store/useStore';
import { OnboardingFlow } from '@/components/OnboardingFlow';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const Index = () => {
  const { hasCompletedOnboarding, profile } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (hasCompletedOnboarding && profile) {
      navigate('/dashboard');
    }
  }, [hasCompletedOnboarding, profile, navigate]);

  return <OnboardingFlow />;
};

export default Index;
