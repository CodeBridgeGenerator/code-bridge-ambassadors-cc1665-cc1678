
import { faker } from "@faker-js/faker";
export default (user,count,eventIdIds,organizationIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
grantCode: faker.lorem.sentence(""),
eventId: eventIdIds[i % eventIdIds.length],
organizationId: organizationIdIds[i % organizationIdIds.length],
requestedAmountUsd: faker.number.int(""),
appliedDaysInAdvance: faker.number.int(""),
status: faker.lorem.sentence(""),
participantEvidenceProvided: faker.datatype.boolean(""),
claimableReceiptsProvided: faker.datatype.boolean(""),
disbursementNotes: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
