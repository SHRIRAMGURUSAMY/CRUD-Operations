const Schema = {
  type: "object",
  properties: {
    name: { type: "string" },
    mobileNo: { type: "string" },
    age: { type: "integer" }
  },
  required: ["name", "mobileNo", "age"], // optional but recommended
  additionalProperties: false           // prevents extra fields
};

module.exports = Schema;
