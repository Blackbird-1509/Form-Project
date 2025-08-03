import { useState } from "react";
import { useRouter } from "next/router";

export default function Home() {
  const [formData, setFormData] = useState({ name: "", email: "", age: "", phoneno: ""});
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      router.push("/sub_confirm", true)
    } else {
      router.push("/sub_confirm", false)
    }
  };

  const LabelMaker = (type, inputname, placeholder, value, extra= () =>{}) => {
    return(
      <input
        type ={type}
        name = {inputname}
        placeholder ={placeholder}
        value = {value}
        onChange ={handleChange}
        className = {inputStyle}
        required
        {...extra}
      />
    )
  }
  const inputStyle = "border-2 p-3 w-100 block rounded-lg placeholder-white "
  return (
    <div className="bg-[url('/resources/bgi.jpg')] bg-cover grid place-items-center bg-black-200 min-h-screen">
      <form onSubmit={handleSubmit} className="flex flex-col items-center space-y-20 ">      
        <h1 className="text-4xl">Form </h1>
        {LabelMaker("text", "name", "Name", formData.name)}
        {LabelMaker("email", "email", "Email ID", formData.email)}
        {LabelMaker("text", "phoneno", "Phone No.", formData.phoneno)}
        {LabelMaker("number", "age", "Age", formData.age, {maxLength:2})}
        <button type="submit" className="border-2 rounded-lg p-2 bg-blue-600 text-white w-100">
          Submit
        </button>
        <a href="/login" className = "text-white hover:text-blue-300">Are you an Admin? Login</a>
      </form>
      {message && <p className="mt-4">{message}</p>}
    </div>
  );
}
