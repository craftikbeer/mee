function Reviews() {
  try {
    const { t } = React.useContext(LanguageContext);
    const [selectedProfile, setSelectedProfile] = React.useState(null);

    const reviews = [
      {
        id: 1,
        name: t('review1Name'),
        text: t('review1Text'),
        avatar: "A",
        distance: "2.3 км",
        color: "bg-gradient-to-br from-purple-500 to-pink-500"
      },
      {
        id: 2,
        name: t('review2Name'),
        text: t('review2Text'),
        avatar: "M",
        distance: "4.7 км",
        color: "bg-gradient-to-br from-emerald-400 to-cyan-400"
      },
      {
        id: 3,
        name: t('review3Name'),
        text: t('review3Text'),
        avatar: "S",
        distance: "1.8 км",
        color: "bg-gradient-to-br from-rose-400 to-orange-400"
      }
    ];

    return (
      <section className="section-padding" data-name="reviews" data-file="components/Reviews.js">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              {t('reviewsTitle')}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="card cursor-pointer transform hover:scale-105 transition-all duration-300"
                onClick={() => setSelectedProfile(review)}
              >
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 ${review.color} rounded-full flex items-center justify-center text-white font-bold text-lg`}>
                    {review.avatar}
                  </div>
                  <div className="ml-3">
                    <h3 className="text-white font-semibold">{review.name}</h3>
                    <p className="text-gray-300 text-sm">{review.distance}</p>
                  </div>
                </div>
                <p className="text-gray-200 leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>

          {/* Modal for profile details */}
          {selectedProfile && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg p-6 max-w-md w-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-800">Профиль пользователя</h3>
                  <button
                    onClick={() => setSelectedProfile(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <div className="icon-x text-xl"></div>
                  </button>
                </div>
                <div className="text-center">
                  <div className={`w-20 h-20 ${selectedProfile.color} rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4`}>
                    {selectedProfile.avatar}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">{selectedProfile.name}</h4>
                  <p className="text-gray-600 mb-4">{selectedProfile.distance}</p>
                  <p className="text-gray-700 mb-6">"{selectedProfile.text}"</p>
                  <button className="btn-primary w-full">
                    Пригласить на встречу
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  } catch (error) {
    console.error('Reviews component error:', error);
    return null;
  }
}
