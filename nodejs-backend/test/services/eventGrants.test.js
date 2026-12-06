const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("eventGrants service", async () => {
  let thisService;
  let eventGrantCreated;
  let usersServiceResults;
  let users;

  const partnerOrganizationsCreated = await app.service("partnerOrganizations").Model.create({"grantCode":"new value","eventId":"parentObjectId","title":"new value","pillar":"new value","organizerId":"parentObjectId","name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value"});
const partnerOrganizationsCreated = await app.service("partnerOrganizations").Model.create({"grantCode":"new value","eventId":"parentObjectId","title":"new value","pillar":"new value","organizerId":`${partnerOrganizationsCreated._id}`,"name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value","leadAmbassadorId":"parentObjectId","fullName":"new value","email":"new value","organizationId":"parentObjectId"});
const ambassadorsCreated = await app.service("ambassadors").Model.create({"grantCode":"new value","eventId":"parentObjectId","title":"new value","pillar":"new value","organizerId":`${partnerOrganizationsCreated._id}`,"name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value","leadAmbassadorId":"parentObjectId","fullName":"new value","email":"new value","organizationId":`${partnerOrganizationsCreated._id}`,"userId":"parentObjectId","trainingStatus":"new value","lmsUrl":"new value","activePillars":"new value"});
const communityEventsCreated = await app.service("communityEvents").Model.create({"grantCode":"new value","eventId":"parentObjectId","title":"new value","pillar":"new value","organizerId":`${partnerOrganizationsCreated._id}`,"name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value","leadAmbassadorId":`${ambassadorsCreated._id}`,"fullName":"new value","email":"new value","organizationId":`${partnerOrganizationsCreated._id}`,"userId":"parentObjectId","trainingStatus":"new value","lmsUrl":"new value","activePillars":"new value","eventDate":"2026-12-06T00:14:53.291Z","expectedAttendance":23,"actualAttendance":23,"estimatedCostUsd":23,"socialImpactSummary":"new value"});

  beforeEach(async () => {
    thisService = await app.service("eventGrants");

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
    assert.ok(thisService, "Registered the service (eventGrants)");
  });

  describe("#create", () => {
    const options = {"grantCode":"new value","eventId":`${communityEventsCreated._id}`,"title":"new value","pillar":"new value","organizerId":`${partnerOrganizationsCreated._id}`,"name":"new value","organizationType":"new value","region":"new value","country":"new value","isFreeForAcademic":true,"portalAccessEnabled":true,"notes":"new value","leadAmbassadorId":`${ambassadorsCreated._id}`,"fullName":"new value","email":"new value","organizationId":"parentObjectId","userId":"parentObjectId","trainingStatus":"new value","lmsUrl":"new value","activePillars":"new value","eventDate":"2026-12-06T00:14:53.291Z","expectedAttendance":23,"actualAttendance":23,"estimatedCostUsd":23,"socialImpactSummary":"new value","requestedAmountUsd":23,"appliedDaysInAdvance":23,"status":"new value","participantEvidenceProvided":true,"claimableReceiptsProvided":true,"disbursementNotes":"new value"};

    beforeEach(async () => {
      eventGrantCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new eventGrant", () => {
      assert.strictEqual(eventGrantCreated.grantCode, options.grantCode);
assert.strictEqual(eventGrantCreated.eventId.toString(), options.eventId.toString());
assert.strictEqual(eventGrantCreated.organizationId.toString(), options.organizationId.toString());
assert.strictEqual(eventGrantCreated.requestedAmountUsd, options.requestedAmountUsd);
assert.strictEqual(eventGrantCreated.appliedDaysInAdvance, options.appliedDaysInAdvance);
assert.strictEqual(eventGrantCreated.status, options.status);
assert.strictEqual(eventGrantCreated.participantEvidenceProvided, options.participantEvidenceProvided);
assert.strictEqual(eventGrantCreated.participantEvidenceProvided, options.participantEvidenceProvided);
assert.strictEqual(eventGrantCreated.claimableReceiptsProvided, options.claimableReceiptsProvided);
assert.strictEqual(eventGrantCreated.claimableReceiptsProvided, options.claimableReceiptsProvided);
assert.strictEqual(eventGrantCreated.disbursementNotes, options.disbursementNotes);
    });
  });

  describe("#get", () => {
    it("should retrieve a eventGrant by ID", async () => {
      const retrieved = await thisService.Model.findById(eventGrantCreated._id);
      assert.strictEqual(retrieved._id.toString(), eventGrantCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"grantCode":"updated value","eventId":`${communityEventsCreated._id}`,"organizationId":`${partnerOrganizationsCreated._id}`,"requestedAmountUsd":100,"appliedDaysInAdvance":100,"status":"updated value","participantEvidenceProvided":false,"claimableReceiptsProvided":false,"disbursementNotes":"updated value"};

    it("should update an existing eventGrant ", async () => {
      const eventGrantUpdated = await thisService.Model.findByIdAndUpdate(
        eventGrantCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(eventGrantUpdated.grantCode, options.grantCode);
assert.strictEqual(eventGrantUpdated.eventId.toString(), options.eventId.toString());
assert.strictEqual(eventGrantUpdated.organizationId.toString(), options.organizationId.toString());
assert.strictEqual(eventGrantUpdated.requestedAmountUsd, options.requestedAmountUsd);
assert.strictEqual(eventGrantUpdated.appliedDaysInAdvance, options.appliedDaysInAdvance);
assert.strictEqual(eventGrantUpdated.status, options.status);
assert.strictEqual(eventGrantUpdated.participantEvidenceProvided, options.participantEvidenceProvided);
assert.strictEqual(eventGrantUpdated.participantEvidenceProvided, options.participantEvidenceProvided);
assert.strictEqual(eventGrantUpdated.claimableReceiptsProvided, options.claimableReceiptsProvided);
assert.strictEqual(eventGrantUpdated.claimableReceiptsProvided, options.claimableReceiptsProvided);
assert.strictEqual(eventGrantUpdated.disbursementNotes, options.disbursementNotes);
    });
  });

  describe("#delete", async () => {
    it("should delete a eventGrant", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("partnerOrganizations").Model.findByIdAndDelete(partnerOrganizationsCreated._id);
await app.service("ambassadors").Model.findByIdAndDelete(ambassadorsCreated._id);
await app.service("communityEvents").Model.findByIdAndDelete(communityEventsCreated._id);;

      const eventGrantDeleted = await thisService.Model.findByIdAndDelete(eventGrantCreated._id);
      assert.strictEqual(eventGrantDeleted._id.toString(), eventGrantCreated._id.toString());
    });
  });
});