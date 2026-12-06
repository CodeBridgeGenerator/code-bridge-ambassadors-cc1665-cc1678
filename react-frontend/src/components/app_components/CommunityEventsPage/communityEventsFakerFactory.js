
import { faker } from "@faker-js/faker";
export default (user,count,organizerIdIds,leadAmbassadorIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
title: faker.lorem.sentence(""),
pillar: faker.lorem.sentence(""),
organizerId: organizerIdIds[i % organizerIdIds.length],
leadAmbassadorId: leadAmbassadorIdIds[i % leadAmbassadorIdIds.length],
region: faker.lorem.sentence(""),
eventDate: faker.date.recent(""),
expectedAttendance: faker.number.int(""),
actualAttendance: faker.number.int(""),
estimatedCostUsd: faker.number.int(""),
socialImpactSummary: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
