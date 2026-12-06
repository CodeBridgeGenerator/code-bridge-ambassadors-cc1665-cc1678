const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("partnerOrganizations service", async () => {
  let thisService;
  let partnerOrganizationCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("partnerOrganizations");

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
    assert.ok(thisService, "Registered the service (partnerOrganizations)");
  });

  describe("#create", () => {
    const options = {"name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value"};

    beforeEach(async () => {
      partnerOrganizationCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new partnerOrganization", () => {
      assert.strictEqual(partnerOrganizationCreated.name, options.name);
assert.strictEqual(partnerOrganizationCreated.organizationType, options.organizationType);
assert.strictEqual(partnerOrganizationCreated.region, options.region);
assert.strictEqual(partnerOrganizationCreated.country, options.country);
assert.strictEqual(partnerOrganizationCreated.isFreeForAcademic, options.isFreeForAcademic);
assert.strictEqual(partnerOrganizationCreated.isFreeForAcademic, options.isFreeForAcademic);
assert.strictEqual(partnerOrganizationCreated.portalAccessEnabled, options.portalAccessEnabled);
assert.strictEqual(partnerOrganizationCreated.portalAccessEnabled, options.portalAccessEnabled);
assert.strictEqual(partnerOrganizationCreated.notes, options.notes);
    });
  });

  describe("#get", () => {
    it("should retrieve a partnerOrganization by ID", async () => {
      const retrieved = await thisService.Model.findById(partnerOrganizationCreated._id);
      assert.strictEqual(retrieved._id.toString(), partnerOrganizationCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"name":"updated value","organizationType":"updated value","region":"updated value","country":"updated value","isFreeForAcademic":false,"portalAccessEnabled":false,"notes":"updated value"};

    it("should update an existing partnerOrganization ", async () => {
      const partnerOrganizationUpdated = await thisService.Model.findByIdAndUpdate(
        partnerOrganizationCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(partnerOrganizationUpdated.name, options.name);
assert.strictEqual(partnerOrganizationUpdated.organizationType, options.organizationType);
assert.strictEqual(partnerOrganizationUpdated.region, options.region);
assert.strictEqual(partnerOrganizationUpdated.country, options.country);
assert.strictEqual(partnerOrganizationUpdated.isFreeForAcademic, options.isFreeForAcademic);
assert.strictEqual(partnerOrganizationUpdated.isFreeForAcademic, options.isFreeForAcademic);
assert.strictEqual(partnerOrganizationUpdated.portalAccessEnabled, options.portalAccessEnabled);
assert.strictEqual(partnerOrganizationUpdated.portalAccessEnabled, options.portalAccessEnabled);
assert.strictEqual(partnerOrganizationUpdated.notes, options.notes);
    });
  });

  describe("#delete", async () => {
    it("should delete a partnerOrganization", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const partnerOrganizationDeleted = await thisService.Model.findByIdAndDelete(partnerOrganizationCreated._id);
      assert.strictEqual(partnerOrganizationDeleted._id.toString(), partnerOrganizationCreated._id.toString());
    });
  });
});