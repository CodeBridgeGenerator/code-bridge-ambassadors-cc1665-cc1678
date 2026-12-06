
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
sponsorName: faker.lorem.sentence(""),
sponsorCategory: faker.lorem.sentence(""),
tier: faker.lorem.sentence(""),
commitmentAmountUsd: faker.number.int(""),
regionFocus: faker.lorem.sentence(""),
status: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
