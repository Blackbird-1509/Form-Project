import fs from "fs";
import path from "path";

export default function handler(req, res) {
  if (req.method === "POST") {
    const filePath = path.join(process.cwd(), "data", "submissions.json");

    // Ensure data folder exists
    if (!fs.existsSync(path.dirname(filePath))) {
      fs.mkdirSync(path.dirname(filePath));
    }

    const newEntry = { ...req.body, submittedAt: new Date().toISOString() };

    // Read existing data or create empty array
    let data = [];
    if (fs.existsSync(filePath)) {
      const fileContents = fs.readFileSync(filePath, "utf-8");
      data = JSON.parse(fileContents);
    }

    // Add new entry
    data.push(newEntry);

    // Save back to file
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    return res.status(200).json({ message: "Data saved successfully" });
  }

  // If method is not POST
  return res.status(405).json({ message: "Method not allowed" });
}
