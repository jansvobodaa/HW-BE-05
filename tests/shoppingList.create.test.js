const request = require("supertest");
const app = require("../tests/test-server");
const ShoppingList = require("../models/shoppingList");

describe("POST /shoppingLists/create", () => {
beforeEach(async () => {
    await ShoppingList.deleteMany({});
});

test("happy day – vytvoří nový list", async () => {
    const res = await request(app)
        .post("/shoppingLists/create")
        .send({ name: "My list" })
        .expect(201);

    expect(res.body).toHaveProperty("id");
    expect(res.body.name).toBe("My list");
    expect(res.body.state).toBe("active");
    expect(res.body.ownerUuIdentity).toBe("test-user-123");
});

test("alternative – chybí name", async () => {
    const res = await request(app)
        .post("/shoppingLists/create")
        .send({})
        .expect(400);

    expect(res.body).toHaveProperty("error");
});

test("alternative – name není string", async () => {
    const res = await request(app)
        .post("/shoppingLists/create")
        .send({ name: 123 })
        .expect(400);

    expect(res.body).toHaveProperty("error");
});
});
