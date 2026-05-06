const Subscription = require('./Subscription');

class EducationalSubscription extends Subscription {
  constructor() {
    super(
      'Educational Subscription',
      90,
      3,
      ['Science', 'History', 'Documentaries', 'Language Courses'],
      ['Learning playlists', 'No ads in educational videos']
    );
  }
}

module.exports = EducationalSubscription;
