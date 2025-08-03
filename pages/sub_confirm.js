import { useState } from "react";

export default function Submission (stat) {

    const Mess = stat?"Form Submission Successfull!":"Form Error"
    return(
        <div>
            <h1 className="text-2xl mb-10">{Mess}</h1>
        </div>
    )
}