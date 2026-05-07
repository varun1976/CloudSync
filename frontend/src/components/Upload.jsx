import { useState } from "react";
import toast from "react-hot-toast";
import { LuCloudUpload, LuFileUp, LuCircleCheck } from "react-icons/lu";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadFile = async () => {
    if (!file) {
      toast.error("Please select a file");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Preparing upload...");

    try {
      const res = await fetch(
        `http://localhost:5000/upload-url?name=${encodeURIComponent(file.name)}`
      );

      if (!res.ok) throw new Error("Failed to get upload URL");

      const { url } = await res.json();
      toast.loading("Uploading to cloud...", { id: toastId });

      const uploadRes = await fetch(url, {
        method: "PUT",
        body: file,
      });

      if (!uploadRes.ok) throw new Error("Upload failed");

      toast.success("File synchronized successfully", { id: toastId });
      setFile(null);
    } catch (err) {
      console.error(err);
      toast.error("Upload failed. Please try again.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500">
      <div className="w-full text-center space-y-4">
        <div className="flex flex-col items-center">
          <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-2 border border-indigo-500/20 animate-float">
            <LuCloudUpload className="text-3xl text-indigo-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-1">Cloud Upload</h2>
          <p className="text-gray-400 text-sm max-w-sm mx-auto">
            Synchronize your assets with the cloud registry.
          </p>
        </div>

        <label className="group relative block w-full">
          <input
            type="file"
            hidden
            onChange={(e) => setFile(e.target.files[0])}
            disabled={loading}
          />
          
          <div className={`
            cursor-pointer border-2 border-dashed rounded-3xl p-5 sm:p-8 transition-all duration-300
            ${file 
              ? "border-indigo-500 bg-indigo-500/5" 
              : "border-white/10 bg-white/5 hover:border-indigo-500/50 hover:bg-white/[0.07]"}
          `}>
            <div className="space-y-3">
              {!file ? (
                <>
                  <div className="flex justify-center">
                    <LuFileUp className="text-3xl sm:text-4xl opacity-50 group-hover:opacity-100 transition-opacity text-indigo-400" />
                  </div>
                  <p className="text-gray-300 font-semibold text-base sm:text-lg">
                    <span className="text-indigo-400">Click to browse</span> or drag & drop
                  </p>
                  <p className="text-[10px] sm:text-xs text-gray-500">Up to 500MB</p>
                </>
              ) : (
                <div className="flex flex-col items-center animate-in slide-in-from-bottom-4 duration-300">
                  <div className="bg-indigo-500/20 text-indigo-400 p-2 sm:p-3 rounded-xl mb-2 sm:mb-3">
                    <LuCircleCheck className="text-xl sm:text-2xl" />
                  </div>
                  <p className="text-white font-bold text-lg sm:text-xl truncate max-w-[200px] sm:max-w-md">{file.name}</p>
                  <p className="text-indigo-400 font-mono text-xs sm:text-sm mt-1">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              )}
            </div>
          </div>
        </label>

        <button
          onClick={uploadFile}
          disabled={loading || !file}
          className={`
            w-full py-3 rounded-xl font-bold text-lg transition-all duration-300 transform
            ${loading || !file
              ? "bg-gray-800 text-gray-500 cursor-not-allowed"
              : "bg-indigo-600 text-white hover:bg-indigo-500 hover:scale-[1.01] active:scale-[0.99] cursor-pointer shadow-xl shadow-indigo-600/20"}
          `}
        >
          {loading ? (
            <div className="flex items-center justify-center gap-3">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processing...
            </div>
          ) : (
            "Start Upload"
          )}
        </button>
      </div>
    </div>
  );
}


