import { expect } from "chai";
import { UserClient } from "../../src/clients/UserClient";
import {
  createUserPayload,
  updateUserPayload
} from "../../src/utils/testData";

describe("EDTS reqres API testing", function() {
  this.timeout(10000);
  const client = new UserClient();

  it("should complete user lifecycle", async () => {

    console.log(" CREATE USER");
    // STEP 1 - CREATE USER
    const createResponse =
      await client.createUser(createUserPayload);

    expect(createResponse.status).to.equal(201);
    expect(createResponse.data).to.have.property("id");
    expect(createResponse.data).to.have.property("createdAt");
    expect(createResponse.data.first_name)
      .to.equal(createUserPayload.first_name)
    expect(createResponse.data.last_name)
      .to.equal(createUserPayload.last_name)
    expect(createResponse.data.job)
      .to.equal(createUserPayload.job)
    expect(createResponse.data.email)
      .to.equal(createUserPayload.email)
    

    // STEP 2 - GET USER LIST
    console.log("LIST USER");
    const listResponse =
      await client.getUsers(2);

    expect(listResponse.status).to.equal(200);
    expect(listResponse.data.page).to.equal(2);
    expect(listResponse.data.data.length)
      .to.be.greaterThan(0);

    // STEP 3 - UPDATE USER
    console.log(" UPDATE USER");
    const updateResponse =
      await client.updateUser(2, updateUserPayload);

    expect(updateResponse.status).to.equal(200);
    expect(updateResponse.data)
      .to.have.property("updatedAt");
    expect(updateResponse.data.first_name)
      .to.equal(updateUserPayload.first_name);
    expect(updateResponse.data.last_name)
      .to.equal(updateUserPayload.last_name);
    expect(updateResponse.data.job)
      .to.equal(updateUserPayload.job);
    expect(updateResponse.data.email)
      .to.equal(updateUserPayload.email);

    // STEP 4 - GET USER DETAIL
    console.log(" DETAIL USER");
    const detailResponse =
      await client.getUser(2);

    expect(detailResponse.status).to.equal(200);
    expect(detailResponse.data.data.id)
      .to.equal(2);

    // STEP 5 - DELETE USER
    console.log("DERLETE USER");
    const deleteResponse =
      await client.deleteUser(2);

    expect(deleteResponse.status).to.equal(204);

  });

});