
import { faker } from "@faker-js/faker";
export default (user,count,organizationIdIds,ambassadorIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
learnerName: faker.lorem.sentence(""),
learnerEmail: faker.lorem.sentence(""),
organizationId: organizationIdIds[i % organizationIdIds.length],
ambassadorId: ambassadorIdIds[i % ambassadorIdIds.length],
licenseTier: faker.lorem.sentence(""),
discountEligible: faker.datatype.boolean(""),
lmsCourseUrl: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
