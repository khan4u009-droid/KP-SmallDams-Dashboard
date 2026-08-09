const fs = require("fs");
const Papa = require("papaparse");

const csv = fs.readFileSync("Dams.csv", "utf8");

const result = Papa.parse(csv, {
  header: true,
  skipEmptyLines: true,
});

fs.writeFileSync(
  "dams.json",
  JSON.stringify(result.data, null, 2)
);

console.log("✅ dams.json created successfully!");