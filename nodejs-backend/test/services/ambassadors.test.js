const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("ambassadors service", async () => {
  let thisService;
  let ambassadorCreated;
  let usersServiceResults;
  let users;

  const partnerOrganizationsCreated = await app.service("partnerOrganizations").Model.create({"fullName":"new value","email":"new value","organizationId":"parentObjectId","name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value"});

  beforeEach(async () => {
    thisService = await app.service("ambassadors");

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
    assert.ok(thisService, "Registered the service (ambassadors)");
  });

  describe("#create", () => {
    const options = {"fullName":"new value","email":"new value","organizationId":`${partnerOrganizationsCreated._id}`,"name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value","userId":"parentObjectId","trainingStatus":"new value","lmsUrl":"new value","activePillars":"new value"};

    beforeEach(async () => {
      ambassadorCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new ambassador", () => {
      assert.strictEqual(ambassadorCreated.fullName, options.fullName);
assert.strictEqual(ambassadorCreated.email, options.email);
assert.strictEqual(ambassadorCreated.organizationId.toString(), options.organizationId.toString());
assert.strictEqual(ambassadorCreated.userId.toString(), options.userId.toString());
assert.strictEqual(ambassadorCreated.trainingStatus, options.trainingStatus);
assert.strictEqual(ambassadorCreated.lmsUrl, options.lmsUrl);
assert.strictEqual(ambassadorCreated.activePillars, options.activePillars);
    });
  });

  describe("#get", () => {
    it("should retrieve a ambassador by ID", async () => {
      const retrieved = await thisService.Model.findById(ambassadorCreated._id);
      assert.strictEqual(retrieved._id.toString(), ambassadorCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"fullName":"updated value","email":"updated value","organizationId":`${partnerOrganizationsCreated._id}`,"userId":`${usersCreated._id}`,"trainingStatus":"updated value","lmsUrl":"updated value","activePillars":"updated value"};

    it("should update an existing ambassador ", async () => {
      const ambassadorUpdated = await thisService.Model.findByIdAndUpdate(
        ambassadorCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(ambassadorUpdated.fullName, options.fullName);
assert.strictEqual(ambassadorUpdated.email, options.email);
assert.strictEqual(ambassadorUpdated.organizationId.toString(), options.organizationId.toString());
assert.strictEqual(ambassadorUpdated.userId.toString(), options.userId.toString());
assert.strictEqual(ambassadorUpdated.trainingStatus, options.trainingStatus);
assert.strictEqual(ambassadorUpdated.lmsUrl, options.lmsUrl);
assert.strictEqual(ambassadorUpdated.activePillars, options.activePillars);
    });
  });

  describe("#delete", async () => {
    it("should delete a ambassador", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("partnerOrganizations").Model.findByIdAndDelete(partnerOrganizationsCreated._id);;

      const ambassadorDeleted = await thisService.Model.findByIdAndDelete(ambassadorCreated._id);
      assert.strictEqual(ambassadorDeleted._id.toString(), ambassadorCreated._id.toString());
    });
  });
});