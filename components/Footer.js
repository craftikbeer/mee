function Footer() {
  try {
    const { t } = React.useContext(LanguageContext);

    return (
      <footer className="bg-black bg-opacity-40 border-t border-white border-opacity-10" data-name="footer" data-file="components/Footer.js">
        <div className="container-max py-12">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] flex items-center justify-center">
                <div className="icon-heart text-xl text-white"></div>
              </div>
              <h1 className="text-2xl font-bold text-white">MeetKa</h1>
            </div>

            {/* Links */}
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6 justify-center">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                {t('privacy')}
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                {t('terms')}
              </a>
            </div>

            {/* Language Switcher */}
            <div className="flex justify-end">
              <LanguageSwitcher />
            </div>
          </div>

          <div className="border-t border-white border-opacity-10 mt-8 pt-8 text-center">
            <p className="text-gray-300">
              {t('copyright')}
            </p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}