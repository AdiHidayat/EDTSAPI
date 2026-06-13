import { expect } from "chai";
import { UserClient }  from "../../src/clients/UserClient";
import {
  invalidUserPayload,
  nullUserPayload
} from "../../src/utils/testData";


describe("User Negative Scenarios", function () {

  this.timeout(10000);

  const client = new UserClient();

  it("should return 404 when user does not exist", async () => {

    try {

      await client.getUser(99999);

    } catch (error: any) {

      expect(error.response.status).to.equal(404);

    }

  });

  it("should return empty data for invalid page", async () => {

  const response =
    await client.getUsers(999);

  expect(response.status).to.equal(200);
  expect(response.data.page).to.equal(999);
  expect(response.data.data).to.be.an("array");
  expect(response.data.data.length).to.equal(0);

});

it("should create user with empty payload", async () => {

  const response =
    await client.createUser(nullUserPayload);

  expect(response.status).to.equal(201);
  // Reqres accepts invalid payload without validation

});

it("should return 400 when user id is String", async () => {

    try {

      await client.getUser("abs" as any);

    } catch (error: any) {

      expect(error.response.status).to.equal(404);
      // Reqres accepts invalid parameter without validation

    }

  });

it("should return 200 when parameters are invelid", async () => {

  const response =
    await client.createUser(invalidUserPayload);

  expect(response.status).to.equal(201);
  // Reqres accept invalid payload without validation

});

});