import fs from "fs";
import path from "path";
import { parse } from "cookie";
import { useRouter } from "next/router";

export default function Admin({ submissions }) {
  const tableStyle = "border p-2"
  const router = useRouter()
  const TableMaker = () =>{
  return(
    <table class = "border-seperate  border-spacing-x-8 border-spacing-y-4">
          <thead>
            <tr>
              <th class = {tableStyle}>Name</th>
              <th class = {tableStyle}>Email</th>
              <th class = {tableStyle}>Submitted At</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map((entry, idx) => (
              <tr key={idx}>
                <td class = {tableStyle}>{entry.name}</td>
                <td class = {tableStyle}>{entry.email}</td>
                <td class = {tableStyle}>{(entry.submittedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
  )
}
const handleLogout = async (e) => {
    e.preventDefault()

    const res = await fetch("/api/logout", {
      method: "POST"
    });
    if(res.ok){
      router.push("/login")
    }

  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-4">Submissions</h1>
      {submissions.length === 0 ? 
        <p>No submissions yet.</p>:TableMaker()}
      <button type="submit" className="bg-blue-600 text-white py-2 px-2 rounded-lg mt-4" onClick={handleLogout}  >
        Logout
      </button>
    </div>
  );
}


export async function getServerSideProps({ req }) {
  const { parse } = await import("cookie");
  const cookies = parse(req.headers.cookie || "");

  if (cookies.adminAuth !== "true") {
    return {
      redirect: { destination: "/login", permanent: false },
    };
  }

  const filePath = path.join(process.cwd(), "data", "submissions.json");
  let submissions = [];

  if (fs.existsSync(filePath)) {
    const fileContents = fs.readFileSync(filePath, "utf8");
    submissions = JSON.parse(fileContents);
  }

  return { props: { submissions } };
}
