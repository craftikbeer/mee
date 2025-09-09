function HowItWorks() {
  try {
    const { t } = React.useContext(LanguageContext);
    const [activeStep, setActiveStep] = React.useState(null);

    const steps = [
      {
        id: 1,
        icon: 'smartphone',
        title: t('step1Title'),
        desc: t('step1Desc'),
        tooltip: 'Доступно в App Store и Google Play'
      },
      {
        id: 2, 
        icon: 'map-pin',
        title: t('step2Title'),
        desc: t('step2Desc'),
        tooltip: 'Мы используем GPS для точного определения'
      },
      {
        id: 3,
        icon: 'users',
        title: t('step3Title'), 
        desc: t('step3Desc'),
        tooltip: 'Безопасные встречи в общественных местах'
      }
    ];

    return (
      <section className="section-padding bg-black bg-opacity-20" data-name="how-it-works" data-file="components/HowItWorks.js">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              {t('howItWorksTitle')}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className="relative cursor-pointer"
                onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                onMouseEnter={() => setActiveStep(step.id)}
                onMouseLeave={() => setActiveStep(null)}
              >
                <div className={`card text-center relative transition-all duration-500 ${
                  activeStep === step.id ? 'transform scale-105 bg-opacity-30' : ''
                }`}>
                  {/* Step number */}
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-[var(--secondary-color)] rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {step.id}
                  </div>

                  {/* Icon */}
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] rounded-2xl flex items-center justify-center shadow-lg">
                    <div className={`icon-${step.icon} text-3xl text-white`}></div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                  <p className="text-gray-200 leading-relaxed">{step.desc}</p>

                  {/* Tooltip */}
                  {activeStep === step.id && (
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap z-10 animate-pulse">
                      {step.tooltip}
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900"></div>
                    </div>
                  )}
                </div>

                {/* Connection line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-[var(--primary-color)] to-[var(--accent-color)]"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('HowItWorks component error:', error);
    return null;
  }
}