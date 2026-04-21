import fetch from "node-fetch"; // untuk request API
import { expect } from "chai"; // assertion
import Ajv from "ajv"; // schema validation

// inisialisasi AJV
const ajv = new Ajv();

// get test suite
describe("GET /posts - Get Posts", function () {

  const baseURL = "https://jsonplaceholder.typicode.com";

 
  it("GET - List Posts", async function () {

    
    const response = await fetch(`${baseURL}/posts`);

    
    const data = await response.json();

    // validasi status code (200 = sukses)
    expect(response.status).to.equal(200);

    // json scema validasi

    const schema = {
      type: "array",
      items: {
        type: "object",
        properties: {
          userId: { type: "number" },
          id: { type: "number" },
          title: { type: "string" },
          body: { type: "string" }
        },
        required: ["userId", "id", "title", "body"]
      }
    };

    const validate = ajv.compile(schema);

    const valid = validate(data);

    expect(valid).to.be.true;

  });
});