const request = require("supertest");
const app = require("../tests/test-server");

describe("PATCH /shoppingLists/:id", () => {
	test("happy day – přejmenuje list", async () => {
		const res = await request(app)
			.patch("/shoppingLists/rename-test-1")
			.send({ name: "New name" })
			.expect(200);

		expect(res.body.id).toBe("rename-test-1");
		expect(res.body.name).toBe("New name");
	});
});
