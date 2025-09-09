function FAQ() {
  try {
    const { t } = React.useContext(LanguageContext);
    const [openQuestion, setOpenQuestion] = React.useState(null);

    const faqs = [
      {
        id: 1,
        question: t('faq1Q'),
        answer: t('faq1A')
      },
      {
        id: 2,
        question: t('faq2Q'),
        answer: t('faq2A')
      },
      {
        id: 3,
        question: t('faq3Q'),
        answer: t('faq3A')
      },
      {
        id: 4,
        question: t('faq4Q'),
        answer: t('faq4A')
      }
    ];

    const toggleQuestion = (id) => {
      setOpenQuestion(openQuestion === id ? null : id);
    };

    return (
      <section className="section-padding bg-black bg-opacity-20" data-name="faq" data-file="components/FAQ.js">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              {t('faqTitle')}
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <div key={faq.id} className="card">
                <button
                  className="w-full text-left flex items-center justify-between"
                  onClick={() => toggleQuestion(faq.id)}
                >
                  <h3 className="text-lg font-semibold text-white pr-4">
                    {faq.question}
                  </h3>
                  <div className={`icon-chevron-down text-white transition-transform duration-300 ${
                    openQuestion === faq.id ? 'rotate-180' : ''
                  }`}></div>
                </button>

                {openQuestion === faq.id && (
                  <div className="mt-4 pt-4 border-t border-white border-opacity-20">
                    <p className="text-gray-200 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('FAQ component error:', error);
    return null;
  }
}