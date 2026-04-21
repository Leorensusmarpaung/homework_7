import fetch from "node-fetch"; 
import { expect } from "chai"; 
import Ajv from "ajv"; 

// inisialisasi AJV
const ajv = new Ajv();

// Test suite
describe("POST /posts - Create Post", function () {

  // base URL API
  const baseURL = "https://jsonplaceholder.typicode.com";

  it("CREATE - Create New Post", async function () {

    const newPost = {
      title: "Belajar API Automation",
      body: "Ini contoh body",
      userId: 1
    };

    const response = await fetch(`${baseURL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPost),
    });

    const data = await response.json();

    expect(response.status).to.equal(201);

  // scema validasi
    const schema = {
      type: "object",
      properties: {
        title: { type: "string" },
        body: { type: "string" },
        userId: { type: "number" },
        id: { type: "number" }
      },
      required: ["title", "body", "userId", "id"]
    };

    
    const validate = ajv.compile(schema);

    const valid = validate(data);

    expect(valid).to.be.true;

  });
});