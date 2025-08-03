import { serialize } from "cookie";

export default function handler(req, res) {
  if (req.method === "POST") {
    const { password } = req.body;

    if (password === process.env.ADMIN_PASSWORD) {
      res.setHeader(
        "Set-Cookie",
        serialize("adminAuth", "true", {
          httpOnly: true,
          path: "/",
          maxAge: 60 * 60, // 1 hour
        })
      );
      return res.status(200).json({ message: "Login successful" });
    } else {
      return res.status(401).json({ message: "Invalid password" });
    }
  }

  res.status(405).json({ message: "Method not allowed" });
}
