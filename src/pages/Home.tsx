import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Hero from '../components/home/Hero';

const Home = () => {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = `${t('nav.home')} | ${t('home.name')} - ${t('home.title')}`;
  }, [t]);

  return (
    <div>
      <Hero />
    </div>
  );
};

export default Home;