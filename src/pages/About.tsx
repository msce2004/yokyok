import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Bio from '../components/about/Bio';
import Experience from '../components/about/Experience';

const About = () => {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = `${t('nav.about')} | ${t('home.name')} - ${t('home.title')}`;
  }, [t]);

  return (
    <div className="container-custom py-16">
      <Bio />
      <div className="mt-16">
        <Experience />
      </div>
    </div>
  );
};

export default About;