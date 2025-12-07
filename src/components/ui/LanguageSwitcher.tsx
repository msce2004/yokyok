import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface LanguageSwitcherProps {
  onClose: () => void;
  mobile?: boolean;
}

const LanguageSwitcher = ({ onClose, mobile = false }: LanguageSwitcherProps) => {
  const { i18n } = useTranslation();

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'km', name: 'ភាសាខ្មែរ' },
    { code: 'zh', name: '中文' },
  ];

  const changeLanguage = (langCode: string) => {
    i18n.changeLanguage(langCode);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.2 }}
      className={`backdrop-blur-lg bg-white/30 dark:bg-neutral-800/30 rounded-lg shadow-lg overflow-hidden border border-white/20 dark:border-neutral-700/20 ${
        mobile ? 'mx-2' : ''
      }`}
    >
      <ul>
        {languages.map((lang) => (
          <li key={lang.code}>
            <button
              onClick={() => changeLanguage(lang.code)}
              className={`w-full text-left px-4 py-3 flex items-center justify-between hover:bg-white/10 dark:hover:bg-neutral-700/30 transition-colors duration-300 ${
                i18n.language === lang.code ? 'bg-primary-500/20 dark:bg-primary-500/20' : ''
              }`}
            >
              <span
                className={`${
                  lang.code === 'km' ? 'khmer' : ''
                } text-neutral-800 dark:text-neutral-200`}
              >
                {lang.name}
              </span>
              {i18n.language === lang.code && (
                <Check size={18} className="text-primary-600 dark:text-primary-400" />
              )}
            </button>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export default LanguageSwitcher;