import { useState } from "react";
import { LabelTechnical } from "./LabelTechnical";

export const FileUpload = () => {
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  return (
    <div className="file-upload-container p-6 border border-faint-line bg-void/30 backdrop-blur-sm">
      <LabelTechnical>Upload Schema</LabelTechnical>

      <div className="upload-area border-2 border-dashed border-starlight/30 rounded p-8 text-center hover:border-starlight/60 transition-colors cursor-pointer">
        <input
          type="file"
          onChange={handleFileChange}
          className="hidden"
          id="file-upload"
          accept=".sql,.csv,.json"
        />
        <label htmlFor="file-upload" className="cursor-pointer">
          {fileName ? (
            <div className="text-nebula-teal font-mono text-sm">{fileName}</div>
          ) : (
            <>
              <div className="text-4xl mb-4 opacity-50">↑</div>
              <div className="text-xs tracking-wider text-starlight/70">
                DROP FILE OR CLICK TO BROWSE
              </div>
              <div className="text-[10px] text-starlight/40 mt-2">
                Supports: .sql, .csv, .json
              </div>
            </>
          )}
        </label>
      </div>
    </div>
  );
};
