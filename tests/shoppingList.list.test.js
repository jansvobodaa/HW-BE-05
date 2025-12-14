const request = require("supertest");
const app = require("../tests/test-server");

describe("GET /shoppingLists/shoppingLists", () => {
	test("happy day – vrátí aktivní listy", async () => {
		const res = await request(app)
			.get("/shoppingLists")
			.expect(200);

		expect(Array.isArray(res.body)).toBe(true);
		expect(res.body.length).toBe(4);  // 4 active listy
		expect(res.body.find(l => l.id === "list-only-active")).toBeDefined();
	});
});
