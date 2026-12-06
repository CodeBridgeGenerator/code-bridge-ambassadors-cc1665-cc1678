
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
name: faker.lorem.sentence(""),
organizationType: faker.lorem.sentence(""),
region: faker.lorem.sentence(""),
country: faker.lorem.sentence(""),
isFreeForAcademic: faker.datatype.boolean(""),
portalAccessEnabled: faker.datatype.boolean(""),
notes: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
