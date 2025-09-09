function Hero() {
  try {
    const { t } = React.useContext(LanguageContext);

    return (
      <section className="section-padding pt-24 min-h-screen flex items-center" data-name="hero" data-file="components/Hero.js">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                {t('heroTitle')}
              </h1>
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                {t('heroSubtitle')}
              </p>

              {/* Download buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <a href="#" className="btn-primary flex items-center justify-center space-x-3 min-w-[200px]">
                  <div className="icon-smartphone text-xl"></div>
                  <span>{t('downloadIOS')}</span>
                </a>
                <a href="#" className="btn-secondary flex items-center justify-center space-x-3 min-w-[200px]">
                  <div className="icon-smartphone text-xl"></div>
                  <span>{t('downloadAndroid')}</span>
                </a>
              </div>

              <a href="#" className="inline-flex items-center space-x-2 text-white hover:text-[var(--secondary-color)] transition-colors">
                <div className="icon-globe text-lg"></div>
                <span className="text-lg font-medium">{t('openOnline')}</span>
              </a>
            </div>

            {/* Right side - Website mockup */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* AI Generated Website Screenshot */}
                <div className="relative animate-float">
                  <img 
                    src="https://app.trickle.so/storage/tasks/storage/generated_images/1757430374314.png"
                    alt="MeetKa Website Interface"
                    className="w-96 h-auto rounded-2xl shadow-2xl animate-pulse-glow border border-white border-opacity-20"
                  />
                  
                  {/* Floating interaction elements */}
                  <div className="absolute top-6 -left-4 bg-[var(--secondary-color)] text-white px-3 py-1 rounded-full text-xs font-medium animate-bounce">
                    Live Site
                  </div>
                  <div className="absolute bottom-12 -right-4 bg-[var(--accent-color)] text-white px-3 py-1 rounded-full text-xs font-medium animate-pulse">
                    Responsive
                  </div>
                </div>
                
                {/* Decorative floating elements */}
                <div className="absolute -top-8 -right-8 w-12 h-12 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute -bottom-4 -left-6 w-8 h-8 bg-[var(--secondary-color)] rounded-full opacity-30 animate-bounce"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}