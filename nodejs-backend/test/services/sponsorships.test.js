const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("sponsorships service", async () => {
  let thisService;
  let sponsorshipCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("sponsorships");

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
    assert.ok(thisService, "Registered the service (sponsorships)");
  });

  describe("#create", () => {
    const options = {"sponsorName":"new value","sponsorCategory":"new value","tier":"new value","commitmentAmountUsd":23,"regionFocus":"new value","status":"new value"};

    beforeEach(async () => {
      sponsorshipCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new sponsorship", () => {
      assert.strictEqual(sponsorshipCreated.sponsorName, options.sponsorName);
assert.strictEqual(sponsorshipCreated.sponsorCategory, options.sponsorCategory);
assert.strictEqual(sponsorshipCreated.tier, options.tier);
assert.strictEqual(sponsorshipCreated.commitmentAmountUsd, options.commitmentAmountUsd);
assert.strictEqual(sponsorshipCreated.regionFocus, options.regionFocus);
assert.strictEqual(sponsorshipCreated.status, options.status);
    });
  });

  describe("#get", () => {
    it("should retrieve a sponsorship by ID", async () => {
      const retrieved = await thisService.Model.findById(sponsorshipCreated._id);
      assert.strictEqual(retrieved._id.toString(), sponsorshipCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"sponsorName":"updated value","sponsorCategory":"updated value","tier":"updated value","commitmentAmountUsd":100,"regionFocus":"updated value","status":"updated value"};

    it("should update an existing sponsorship ", async () => {
      const sponsorshipUpdated = await thisService.Model.findByIdAndUpdate(
        sponsorshipCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(sponsorshipUpdated.sponsorName, options.sponsorName);
assert.strictEqual(sponsorshipUpdated.sponsorCategory, options.sponsorCategory);
assert.strictEqual(sponsorshipUpdated.tier, options.tier);
assert.strictEqual(sponsorshipUpdated.commitmentAmountUsd, options.commitmentAmountUsd);
assert.strictEqual(sponsorshipUpdated.regionFocus, options.regionFocus);
assert.strictEqual(sponsorshipUpdated.status, options.status);
    });
  });

  describe("#delete", async () => {
    it("should delete a sponsorship", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const sponsorshipDeleted = await thisService.Model.findByIdAndDelete(sponsorshipCreated._id);
      assert.strictEqual(sponsorshipDeleted._id.toString(), sponsorshipCreated._id.toString());
    });
  });
});