const WebSite = require('./creators/WebSite');
const MobileApp = require('./creators/MobileApp');
const ManagerCall = require('./creators/ManagerCall');

const webSite = new WebSite();
const mobileApp = new MobileApp();
const managerCall = new ManagerCall();

const subscriptions = [
  { source: 'WebSite', subscription: webSite.createSubscription('domestic') },
  { source: 'WebSite', subscription: webSite.createSubscription('premium') },
  { source: 'MobileApp', subscription: mobileApp.createSubscription('educational') },
  { source: 'MobileApp', subscription: mobileApp.createSubscription('premium') },
  { source: 'ManagerCall', subscription: managerCall.createSubscription('domestic') },
  { source: 'ManagerCall', subscription: managerCall.createSubscription('educational') },
];

subscriptions.forEach((item, index) => {
  console.log(`\n${index + 1}. Created through: ${item.source}`);
  console.log(item.subscription.getInfo());
});
