import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { LuSearch, LuRefreshCw, LuFile, LuDownload, LuTrash2, LuTextCursorInput, LuCalendarDays, LuDatabase } from "react-icons/lu";

export default function Download() {
  const [files, setFiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");

  const fetchFiles = (showToast = false) => {
    fetch("http://localhost:5000/files")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setFiles(data);
          if (showToast) toast.success("Registry synchronized");
        } else {
          setFiles([]);
          if (showToast) toast.error("Cloud registry unavailable");
        }
      })
      .catch((err) => {
        console.error("Error fetching files:", err);
        if (showToast) toast.error("Synchronization failed");
      });
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const downloadFile = async (fileName) => {
    try {
      const res = await fetch(
        `http://localhost:5000/download-url?name=${encodeURIComponent(fileName)}`
      );
      const { url } = await res.json();
      window.open(url, "_blank");
      toast.success("Download started");
    } catch (err) {
      toast.error("Failed to download file");
    }
  };

  const deleteFile = async (fileName) => {
    if (!confirm(`Are you sure you want to delete ${fileName}?`)) return;

    try {
      const res = await fetch(
        `http://localhost:5000/delete-file?name=${encodeURIComponent(fileName)}`,
        { method: "DELETE" }
      );

      if (res.ok) {
        toast.success("File deleted successfully");
        fetchFiles();
      } else {
        throw new Error("Failed to delete");
      }
    } catch (err) {
      toast.error("Error deleting file");
    }
  };

  const filteredFiles = files
    .filter((file) =>
      file.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let comparison = 0;
      if (sortBy === "name") comparison = a.name.localeCompare(b.name);
      else if (sortBy === "date") comparison = new Date(a.lastModified) - new Date(b.lastModified);
      else if (sortBy === "size") comparison = a.size - b.size;
      return sortOrder === "asc" ? comparison : -comparison;
    });

  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-8 duration-500">
      {/* Search and Sort Bar */}
      <div className="space-y-4 mb-4">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <LuSearch className="text-gray-500 group-focus-within:text-indigo-400 transition-colors text-base" />
          </div>
          <input
            type="text"
            placeholder="Search assets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 
            focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-base sm:text-sm placeholder-gray-500"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2 bg-white/5 p-1 rounded-xl border border-white/10 w-full sm:w-auto">
            {[
              { id: 'name', icon: <LuTextCursorInput />, label: 'Name' },
              { id: 'date', icon: <LuCalendarDays />, label: 'Date' },
              { id: 'size', icon: <LuDatabase />, label: 'Size' }
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => setSortBy(option.id)}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-[10px] sm:text-xs font-bold transition-all duration-300 cursor-pointer
                  ${sortBy === option.id 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" 
                    : "text-gray-400 hover:text-white hover:bg-white/5"}`}
              >
                {option.icon}
                <span>{option.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between w-full sm:w-auto gap-3">
            <button
              onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              className="flex-1 sm:flex-none bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs font-bold hover:bg-white/10 transition cursor-pointer text-indigo-400"
            >
              {sortOrder === "asc" ? "ASC ↑" : "DESC ↓"}
            </button>

            <div className="hidden sm:block w-px h-6 bg-white/10 mx-1" />

            <button 
              onClick={() => fetchFiles(true)}
              className="p-2 hover:bg-white/10 rounded-lg transition text-indigo-400"
              title="Refresh Registry"
            >
              <LuRefreshCw className="text-xl hover:rotate-180 transition-transform duration-500 cursor-pointer" />
            </button>
          </div>
        </div>
      </div>

      {/* File Registry List */}
      <div className="flex-1 flex flex-col min-h-0">
        {filteredFiles.length === 0 ? (
          <div className="flex-1 min-h-[300px] flex flex-col items-center justify-center text-gray-500 space-y-4 animate-in fade-in duration-700">
            <div className="text-6xl opacity-10">
              <LuFile className="mx-auto" />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-widest opacity-40">
                {searchTerm ? "No matches found" : "Registry Empty"}
              </p>
              <p className="text-[10px] mt-1 opacity-30">
                {searchTerm ? "Try a different search term" : "No assets discovered in cloud storage"}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 space-y-3 overflow-y-auto pr-2 custom-scrollbar">

            {filteredFiles.map((file) => (
              <div
                key={file.name}
                className="group flex items-center justify-between bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-white/10 rounded-2xl p-2 sm:p-3 transition-all duration-300 gap-3"
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                  <div className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 bg-white/5 rounded-xl sm:rounded-2xl flex items-center justify-center text-lg group-hover:scale-105 transition-transform">
                    <LuFile className="text-indigo-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-white font-medium truncate text-xs sm:text-sm" title={file.name}>
                      {file.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-1">
                      <span className="text-[10px] sm:text-xs text-gray-500 font-mono">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </span>
                      <span className="hidden sm:block w-1 h-1 rounded-full bg-gray-800" />
                      <span className="text-[10px] sm:text-xs text-gray-500">
                        {new Date(file.lastModified).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all transform translate-x-0 md:translate-x-2 md:group-hover:translate-x-0">
                  <button
                    onClick={() => downloadFile(file.name)}
                    className="p-2.5 sm:p-3 bg-indigo-500 hover:bg-indigo-400 rounded-xl shadow-lg shadow-indigo-500/10 transition cursor-pointer flex items-center justify-center"
                    title="Download"
                  >
                    <LuDownload className="text-xs sm:text-sm text-white" />
                  </button>
                  <button
                    onClick={() => deleteFile(file.name)}
                    className="p-2.5 sm:p-3 bg-red-500/80 hover:bg-red-500 rounded-xl shadow-lg shadow-red-500/10 transition cursor-pointer flex items-center justify-center"
                    title="Delete"
                  >
                    <LuTrash2 className="text-xs sm:text-sm text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}




