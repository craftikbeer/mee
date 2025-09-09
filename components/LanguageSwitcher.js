function LanguageSwitcher() {
  try {
    const { currentLanguage, changeLanguage } = React.useContext(LanguageContext);
    const [isOpen, setIsOpen] = React.useState(false);

    const languages = [
      { code: 'ru', flag: '🇷🇺', name: 'Русский' },
      { code: 'de', flag: '🇩🇪', name: 'Deutsch' },
      { code: 'en', flag: '🇺🇸', name: 'English' }
    ];

    const currentLang = languages.find(lang => lang.code === currentLanguage);

    return (
      <div className="relative" data-name="language-switcher" data-file="components/LanguageSwitcher.js">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 glass-effect px-3 py-2 rounded-lg hover:bg-opacity-20 transition-all duration-300"
        >
          <span className="text-lg">{currentLang?.flag}</span>
          <span className="text-white font-medium text-sm uppercase">{currentLanguage}</span>
          <div className={`icon-chevron-down text-white transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}></div>
        </button>

        {isOpen && (
          <div className="absolute top-full right-0 mt-2 glass-effect border border-white border-opacity-20 rounded-lg overflow-hidden z-50">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  changeLanguage(lang.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-white hover:bg-opacity-10 transition-colors ${
                  currentLanguage === lang.code ? 'bg-white bg-opacity-5' : ''
                }`}
              >
                <span className="text-lg">{lang.flag}</span>
                <span className="text-white font-medium text-sm">{lang.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error('LanguageSwitcher component error:', error);
    return null;
  }
}