import { useState } from "react";

export default function Submission (stat) {

    const Mess = stat?"Form Submission Successfull!":"Form Error"
    return(
        <div className="bg-[url('/resources/bgi.jpg')] bg-cover flex items-center justify-center min-h-screen">
            <h1 className="text-2xl mb-10">{Mess}</h1>
        </div>
    )
}