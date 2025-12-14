const request = require("supertest");
const app = require("../tests/test-server");

describe("GET /shoppingLists/:id", () => {
	test("happy day – vrátí detail listu", async () => {
		const res = await request(app)
			.get("/shoppingLists/get-test-1")
			.expect(200);

		expect(res.body.id).toBe("get-test-1");
		expect(res.body.name).toBe("Test detail");
	});
});
