import { Upload, FileText } from "lucide-react";
import { useRef, useState } from "react";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const inputRef = useRef(null);

  const handleChange = (e) => {
    if (e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="glass glow rounded-3xl p-6">

      <h2 className="text-white text-2xl font-bold mb-6">
        Resume Upload
      </h2>

      <div
        onClick={() => inputRef.current.click()}
        className="border-2 border-dashed border-cyan-400 rounded-2xl p-10 text-center cursor-pointer hover:bg-white/5 transition"
      >
        <Upload
          size={50}
          className="mx-auto text-cyan-400 mb-4"
        />

        <p className="text-white text-lg">
          Click to upload your Resume
        </p>

        <p className="text-gray-400 mt-2">
          PDF only
        </p>

        <input
          type="file"
          accept=".pdf"
          ref={inputRef}
          hidden
          onChange={handleChange}
        />
      </div>

      {file && (
        <div className="mt-6 flex items-center gap-3 text-green-400">
          <FileText />
          <span>{file.name}</span>
        </div>
      )}

    </div>
  );
}

export default ResumeUpload;