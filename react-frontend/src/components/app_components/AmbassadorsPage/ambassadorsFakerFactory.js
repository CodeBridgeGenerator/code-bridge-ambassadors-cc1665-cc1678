
import { faker } from "@faker-js/faker";
export default (user,count,organizationIdIds,userIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
fullName: faker.lorem.sentence(""),
email: faker.lorem.sentence(""),
organizationId: organizationIdIds[i % organizationIdIds.length],
userId: userIdIds[i % userIdIds.length],
trainingStatus: faker.lorem.sentence(""),
lmsUrl: faker.lorem.sentence(""),
activePillars: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
