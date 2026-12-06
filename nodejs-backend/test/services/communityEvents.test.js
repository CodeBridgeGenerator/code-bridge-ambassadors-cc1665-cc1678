const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("communityEvents service", async () => {
  let thisService;
  let communityEventCreated;
  let usersServiceResults;
  let users;

  const partnerOrganizationsCreated = await app.service("partnerOrganizations").Model.create({"title":"new value","pillar":"new value","organizerId":"parentObjectId","name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value"});
const partnerOrganizationsCreated = await app.service("partnerOrganizations").Model.create({"title":"new value","pillar":"new value","organizerId":`${partnerOrganizationsCreated._id}`,"name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value","leadAmbassadorId":"parentObjectId","fullName":"new value","email":"new value","organizationId":"parentObjectId"});
const ambassadorsCreated = await app.service("ambassadors").Model.create({"title":"new value","pillar":"new value","organizerId":`${partnerOrganizationsCreated._id}`,"name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value","leadAmbassadorId":"parentObjectId","fullName":"new value","email":"new value","organizationId":`${partnerOrganizationsCreated._id}`,"userId":"parentObjectId","trainingStatus":"new value","lmsUrl":"new value","activePillars":"new value"});

  beforeEach(async () => {
    thisService = await app.service("communityEvents");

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
    assert.ok(thisService, "Registered the service (communityEvents)");
  });

  describe("#create", () => {
    const options = {"title":"new value","pillar":"new value","organizerId":`${partnerOrganizationsCreated._id}`,"name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value","leadAmbassadorId":`${ambassadorsCreated._id}`,"fullName":"new value","email":"new value","organizationId":`${partnerOrganizationsCreated._id}`,"userId":"parentObjectId","trainingStatus":"new value","lmsUrl":"new value","activePillars":"new value","eventDate":"2026-12-06T00:14:53.277Z","expectedAttendance":23,"actualAttendance":23,"estimatedCostUsd":23,"socialImpactSummary":"new value"};

    beforeEach(async () => {
      communityEventCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new communityEvent", () => {
      assert.strictEqual(communityEventCreated.title, options.title);
assert.strictEqual(communityEventCreated.pillar, options.pillar);
assert.strictEqual(communityEventCreated.organizerId.toString(), options.organizerId.toString());
assert.strictEqual(communityEventCreated.leadAmbassadorId.toString(), options.leadAmbassadorId.toString());
assert.strictEqual(communityEventCreated.region, options.region);
assert.strictEqual(communityEventCreated.eventDate.toISOString(), options.eventDate);
assert.strictEqual(communityEventCreated.expectedAttendance, options.expectedAttendance);
assert.strictEqual(communityEventCreated.actualAttendance, options.actualAttendance);
assert.strictEqual(communityEventCreated.estimatedCostUsd, options.estimatedCostUsd);
assert.strictEqual(communityEventCreated.socialImpactSummary, options.socialImpactSummary);
    });
  });

  describe("#get", () => {
    it("should retrieve a communityEvent by ID", async () => {
      const retrieved = await thisService.Model.findById(communityEventCreated._id);
      assert.strictEqual(retrieved._id.toString(), communityEventCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"title":"updated value","pillar":"updated value","organizerId":`${partnerOrganizationsCreated._id}`,"leadAmbassadorId":`${ambassadorsCreated._id}`,"region":"updated value","eventDate":"2026-12-06T00:14:53.277Z","expectedAttendance":100,"actualAttendance":100,"estimatedCostUsd":100,"socialImpactSummary":"updated value"};

    it("should update an existing communityEvent ", async () => {
      const communityEventUpdated = await thisService.Model.findByIdAndUpdate(
        communityEventCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(communityEventUpdated.title, options.title);
assert.strictEqual(communityEventUpdated.pillar, options.pillar);
assert.strictEqual(communityEventUpdated.organizerId.toString(), options.organizerId.toString());
assert.strictEqual(communityEventUpdated.leadAmbassadorId.toString(), options.leadAmbassadorId.toString());
assert.strictEqual(communityEventUpdated.region, options.region);
assert.strictEqual(communityEventUpdated.eventDate.toISOString(), options.eventDate);
assert.strictEqual(communityEventUpdated.expectedAttendance, options.expectedAttendance);
assert.strictEqual(communityEventUpdated.actualAttendance, options.actualAttendance);
assert.strictEqual(communityEventUpdated.estimatedCostUsd, options.estimatedCostUsd);
assert.strictEqual(communityEventUpdated.socialImpactSummary, options.socialImpactSummary);
    });
  });

  describe("#delete", async () => {
    it("should delete a communityEvent", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("partnerOrganizations").Model.findByIdAndDelete(partnerOrganizationsCreated._id);
await app.service("ambassadors").Model.findByIdAndDelete(ambassadorsCreated._id);;

      const communityEventDeleted = await thisService.Model.findByIdAndDelete(communityEventCreated._id);
      assert.strictEqual(communityEventDeleted._id.toString(), communityEventCreated._id.toString());
    });
  });
});