import { useState } from "react";
import Upload from "./components/Upload.jsx";
import Download from "./components/download.jsx";
import { Toaster } from 'react-hot-toast';
import { HiOutlineCloudUpload, HiOutlineFolder, HiOutlineShieldCheck } from "react-icons/hi";
import { RiCloudLine } from "react-icons/ri";

function App() {
  const [activeTab, setActiveTab] = useState("upload");

  return (
    <div className="relative min-h-screen w-full bg-[#030712] overflow-hidden flex items-center justify-center p-4">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full animate-pulse" />
      
      <div className="relative z-10 w-full max-w-3xl">
        {/* Header Section */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 via-white to-purple-400 bg-clip-text text-transparent mb-2 flex items-center justify-center gap-3">
            <RiCloudLine className="text-indigo-400" /> CloudSync
          </h1>
          <p className="text-gray-400 text-sm font-medium">
            Professional Cloud File Management
          </p>
        </div>

        {/* Main Interface */}
        <div className="glass rounded-[2rem] shadow-2xl overflow-hidden h-[580px] flex flex-col">

          {/* Navigation Tabs */}
          <div className="flex p-3 gap-2 bg-white/5 border-b border-white/10">
            <button
              onClick={() => setActiveTab("upload")}
              className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-xl text-base font-semibold transition-all duration-500 cursor-pointer
              ${activeTab === "upload"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                  : "text-gray-400 hover:text-white hover:bg-white/5"}
            `}
            >
              <HiOutlineCloudUpload className="text-xl" /> Upload
            </button>

            <button
              onClick={() => setActiveTab("download")}
              className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-xl text-base font-semibold transition-all duration-500 cursor-pointer
              ${activeTab === "download"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                  : "text-gray-400 hover:text-white hover:bg-white/5"}
            `}
            >
              <HiOutlineFolder className="text-xl" /> Browse
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-1 p-4 md:p-6 flex flex-col justify-center">

            <div className="w-full max-w-full mx-auto h-full">
              {activeTab === "upload" ? <Upload /> : <Download />}
            </div>
          </div>

        </div>

        {/* Footer Info */}
        <div className="mt-6 flex justify-center gap-6 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            S3 Connected
          </div>
          <div className="flex items-center gap-2">
            <HiOutlineShieldCheck className="text-blue-500 text-xs" />
            AES-256 Encrypted
          </div>
        </div>
      </div>
      
      <Toaster position="bottom-right" toastOptions={{
        style: {
          background: '#1e293b',
          color: '#fff',
          border: '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)'
        }
      }} />
    </div>
  );
}

export default App;


