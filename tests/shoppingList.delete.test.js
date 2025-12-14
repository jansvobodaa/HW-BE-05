const request = require("supertest");
const app = require("../tests/test-server");

describe("DELETE /shoppingLists/:id", () => {
	test("happy day – smaže list", async () => {
		const res = await request(app)
			.delete("/shoppingLists/delete-test-1")
			.expect(200);

		expect(res.body.id).toBe("delete-test-1");
		expect(res.body.state).toBe("deleted");
	});
});
