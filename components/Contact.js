function Contact() {
  try {
    const { t } = React.useContext(LanguageContext);
    const [formData, setFormData] = React.useState({
      name: '',
      email: '',
      message: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      // Handle form submission
      alert('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.');
      setFormData({ name: '', email: '', message: '' });
    };

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    };

    return (
      <section className="section-padding" data-name="contact" data-file="components/Contact.js">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              {t('contactTitle')}
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Contact Form */}
            <div className="card">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder={t('contactName')}
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder={t('contactEmail')}
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    placeholder={t('contactMessage')}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full px-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] resize-none"
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary w-full">
                  {t('contactSubmit')}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="card">
                <a
                  href="https://t.me/meetka_support"
                  className="flex items-center space-x-4 text-white hover:text-[var(--secondary-color)] transition-colors"
                >
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <div className="icon-message-circle text-xl text-white"></div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{t('contactTelegram')}</h3>
                    <p className="text-gray-300">@meetka_support</p>
                  </div>
                </a>
              </div>

              {/* Social Icons */}
              <div className="card">
                <h3 className="text-white font-semibold mb-4">Социальные сети</h3>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white hover:bg-opacity-80 transition-colors">
                    <div className="icon-message-circle text-lg"></div>
                  </a>
                  <a href="#" className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white hover:bg-opacity-80 transition-colors">
                    <div className="icon-instagram text-lg"></div>
                  </a>
                  <a href="#" className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white hover:bg-opacity-80 transition-colors">
                    <div className="icon-music text-lg"></div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Contact component error:', error);
    return null;
  }
}