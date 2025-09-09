function Header() {
  try {
    const { t } = React.useContext(LanguageContext);

    return (
      <header className="fixed top-0 w-full z-40 glass-effect border-b border-white border-opacity-10" data-name="header" data-file="components/Header.js">
        <div className="container-max">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] flex items-center justify-center">
                <div className="icon-heart text-xl text-white"></div>
              </div>
              <h1 className="text-2xl font-bold text-white">MeetKa</h1>
            </div>

            <div className="flex items-center space-x-4">
              <button className="btn-primary hidden sm:block">
                {t('download')}
              </button>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}