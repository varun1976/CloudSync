import { useState, useEffect } from "react";
import Upload from "./components/Upload.jsx";
import Download from "./components/download.jsx";
import { Toaster } from 'react-hot-toast';
import { HiOutlineCloudUpload, HiOutlineFolder, HiOutlineShieldCheck } from "react-icons/hi";
import { RiCloudLine } from "react-icons/ri";

function App() {
  const [activeTab, setActiveTab] = useState("upload");
  const [isS3Connected, setIsS3Connected] = useState(false);

  useEffect(() => {
    const checkS3Status = async () => {
      try {
        const res = await fetch("http://localhost:5000/status");
        const data = await res.json();
        setIsS3Connected(data.connected);
      } catch (err) {
        setIsS3Connected(false);
      }
    };

    checkS3Status();
    // Re-check every 30 seconds
    const interval = setInterval(checkS3Status, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#030712] overflow-hidden flex items-center justify-center p-4">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full animate-pulse" />
      
      <div className="relative z-10 w-full max-w-3xl">
        {/* Header Section */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 via-white to-purple-400 bg-clip-text text-transparent mb-2 flex items-center justify-center gap-3">
            <RiCloudLine className="text-indigo-400" /> CloudSync
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm font-medium">
            Professional Cloud File Management
          </p>
        </div>

        {/* Main Interface */}
        <div className="glass rounded-[2.5rem] shadow-2xl overflow-hidden min-h-[500px] sm:min-h-[540px] flex flex-col transition-all duration-300">

          {/* Navigation Tabs */}
          <div className="flex p-2 sm:p-3 gap-2 bg-white/5 border-b border-white/10">
            <button
              onClick={() => setActiveTab("upload")}
              className={`flex-1 flex items-center justify-center gap-2 sm:gap-3 py-2.5 sm:py-3 rounded-2xl text-sm sm:text-base font-semibold transition-all duration-500 cursor-pointer
              ${activeTab === "upload"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                  : "text-gray-400 hover:text-white hover:bg-white/5"}
            `}
            >
              <HiOutlineCloudUpload className="text-lg sm:text-xl" /> Upload
            </button>

            <button
              onClick={() => setActiveTab("download")}
              className={`flex-1 flex items-center justify-center gap-2 sm:gap-3 py-2.5 sm:py-3 rounded-2xl text-sm sm:text-base font-semibold transition-all duration-500 cursor-pointer
              ${activeTab === "download"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                  : "text-gray-400 hover:text-white hover:bg-white/5"}
            `}
            >
              <HiOutlineFolder className="text-lg sm:text-xl" /> Browse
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
        <div className="mt-4 flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 text-[9px] sm:text-[10px] text-gray-500 uppercase tracking-widest font-bold">
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-colors duration-500 ${isS3Connected ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-red-500 shadow-[0_0_10px_rgba(239,44,44,0.5)]'}`} />
            {isS3Connected ? 'S3 Connected' : 'S3 Not Connected'}
          </div>
          <div className={`flex items-center gap-2 transition-all duration-500 ${isS3Connected ? 'opacity-100' : 'opacity-65 line-through decoration-red-500/100'}`}>
            <HiOutlineShieldCheck className={`${isS3Connected ? 'text-blue-500' : 'text-gray-500'} text-base sm:text-lg`} />
            AES-256 Encrypted
          </div>
        </div>
      </div>
      
      <Toaster position="bottom-center" toastOptions={{
        style: {
          background: '#1e293b',
          color: '#fff',
          border: '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          fontSize: '14px'
        }
      }} />
    </div>
  );
}

export default App;


