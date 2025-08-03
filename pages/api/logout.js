import { serialize } from "cookie";

export default function handler(req, res) {
  if (req.method === "POST") {
    res.setHeader(
      "Set-Cookie",
      serialize("adminAuth", "", {
        httpOnly: true,
        path: "/",
        expires: new Date(0), // Expire immediately
      })
    );
    return res.status(200).json({ message: "Logged out successfully" });
  }
  res.status(405).json({ message: "Method not allowed" });
}
