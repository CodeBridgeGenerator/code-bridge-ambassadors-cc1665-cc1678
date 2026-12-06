const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("licenseEnrollments service", async () => {
  let thisService;
  let licenseEnrollmentCreated;
  let usersServiceResults;
  let users;

  const partnerOrganizationsCreated = await app.service("partnerOrganizations").Model.create({"learnerName":"new value","learnerEmail":"new value","organizationId":"parentObjectId","name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value"});
const ambassadorsCreated = await app.service("ambassadors").Model.create({"learnerName":"new value","learnerEmail":"new value","organizationId":"parentObjectId","name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value","ambassadorId":"parentObjectId","fullName":"new value","email":"new value","userId":"parentObjectId","trainingStatus":"new value","lmsUrl":"new value","activePillars":"new value"});

  beforeEach(async () => {
    thisService = await app.service("licenseEnrollments");

    // Create users here
    usersServiceResults = await app.service("users").Model.create(usersRefData);
    users = {
      createdBy: usersServiceResults[0]._id,
      updatedBy: usersServiceResults[0]._id,
    };
  });

  after(async () => {
    if (usersServiceResults) {
      await Promise.all(
        usersServiceResults.map((i) =>
          app.service("users").Model.findByIdAndDelete(i._id)
        )
      );
    }
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (licenseEnrollments)");
  });

  describe("#create", () => {
    const options = {"learnerName":"new value","learnerEmail":"new value","organizationId":"parentObjectId","name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value","ambassadorId":`${ambassadorsCreated._id}`,"fullName":"new value","email":"new value","userId":"parentObjectId","trainingStatus":"new value","lmsUrl":"new value","activePillars":"new value","licenseTier":"new value","discountEligible":true,"lmsCourseUrl":"new value"};

    beforeEach(async () => {
      licenseEnrollmentCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new licenseEnrollment", () => {
      assert.strictEqual(licenseEnrollmentCreated.learnerName, options.learnerName);
assert.strictEqual(licenseEnrollmentCreated.learnerEmail, options.learnerEmail);
assert.strictEqual(licenseEnrollmentCreated.organizationId.toString(), options.organizationId.toString());
assert.strictEqual(licenseEnrollmentCreated.ambassadorId.toString(), options.ambassadorId.toString());
assert.strictEqual(licenseEnrollmentCreated.licenseTier, options.licenseTier);
assert.strictEqual(licenseEnrollmentCreated.discountEligible, options.discountEligible);
assert.strictEqual(licenseEnrollmentCreated.discountEligible, options.discountEligible);
assert.strictEqual(licenseEnrollmentCreated.lmsCourseUrl, options.lmsCourseUrl);
    });
  });

  describe("#get", () => {
    it("should retrieve a licenseEnrollment by ID", async () => {
      const retrieved = await thisService.Model.findById(licenseEnrollmentCreated._id);
      assert.strictEqual(retrieved._id.toString(), licenseEnrollmentCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"learnerName":"updated value","learnerEmail":"updated value","organizationId":`${partnerOrganizationsCreated._id}`,"ambassadorId":`${ambassadorsCreated._id}`,"licenseTier":"updated value","discountEligible":false,"lmsCourseUrl":"updated value"};

    it("should update an existing licenseEnrollment ", async () => {
      const licenseEnrollmentUpdated = await thisService.Model.findByIdAndUpdate(
        licenseEnrollmentCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(licenseEnrollmentUpdated.learnerName, options.learnerName);
assert.strictEqual(licenseEnrollmentUpdated.learnerEmail, options.learnerEmail);
assert.strictEqual(licenseEnrollmentUpdated.organizationId.toString(), options.organizationId.toString());
assert.strictEqual(licenseEnrollmentUpdated.ambassadorId.toString(), options.ambassadorId.toString());
assert.strictEqual(licenseEnrollmentUpdated.licenseTier, options.licenseTier);
assert.strictEqual(licenseEnrollmentUpdated.discountEligible, options.discountEligible);
assert.strictEqual(licenseEnrollmentUpdated.discountEligible, options.discountEligible);
assert.strictEqual(licenseEnrollmentUpdated.lmsCourseUrl, options.lmsCourseUrl);
    });
  });

  describe("#delete", async () => {
    it("should delete a licenseEnrollment", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("partnerOrganizations").Model.findByIdAndDelete(partnerOrganizationsCreated._id);
await app.service("ambassadors").Model.findByIdAndDelete(ambassadorsCreated._id);;

      const licenseEnrollmentDeleted = await thisService.Model.findByIdAndDelete(licenseEnrollmentCreated._id);
      assert.strictEqual(licenseEnrollmentDeleted._id.toString(), licenseEnrollmentCreated._id.toString());
    });
  });
});