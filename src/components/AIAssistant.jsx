import { Bot } from "lucide-react";

function AIAssistant(){

return(

<div className="glass glow rounded-3xl p-6">

<div className="flex items-center gap-3">

<Bot size={40} className="text-cyan-400"/>

<div>

<h2 className="text-white text-xl font-bold">
AI Mentor
</h2>

<p className="text-gray-300">
Today's Suggestions
</p>

</div>

</div>

<ul className="mt-5 space-y-3 text-white">

<li>✔ Learn Docker</li>

<li>✔ Apply Google Internship</li>

<li>✔ Improve Resume</li>

<li>✔ Join SIH</li>

</ul>

</div>

)

}

export default AIAssistant;