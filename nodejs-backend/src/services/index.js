const partnerOrganizations = require("./partnerOrganizations/partnerOrganizations.service.js");
const ambassadors = require("./ambassadors/ambassadors.service.js");
const communityEvents = require("./communityEvents/communityEvents.service.js");
const eventGrants = require("./eventGrants/eventGrants.service.js");
const licenseEnrollments = require("./licenseEnrollments/licenseEnrollments.service.js");
const sponsorships = require("./sponsorships/sponsorships.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(partnerOrganizations);
  app.configure(ambassadors);
  app.configure(communityEvents);
  app.configure(eventGrants);
  app.configure(licenseEnrollments);
  app.configure(sponsorships);
    // ~cb-add-configure-service-name~
};
