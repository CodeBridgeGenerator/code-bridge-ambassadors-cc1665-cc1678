const { Service } = require("feathers-mongoose");
const FindService = require("../../utils/abstracts/FindService");
const MixedService = FindService(Service);

exports.LicenseEnrollments = class LicenseEnrollments extends MixedService {
  
};