import { faker } from "@faker-js/faker"
import fs from "fs"

const data = Array.from({ length: 50 }).map(() => ({
  id: faker.string.uuid(),
  title: faker.company.catchPhrase(),
  description: faker.lorem.sentence(),
  categories: [faker.helpers.arrayElement(["Verwaltung", "Wirtschaft", "Wissenschaft", "Zivilgesellschaft"])],
  data_types: [faker.helpers.arrayElement(["Pressemitteilungen", "Bilanzen", "Job Openings", "Events"])],
  institution: faker.company.name(),
  tags: faker.lorem.words(3).split(" ")
}))

fs.writeFileSync("public/data/data.json", JSON.stringify(data, null, 2))