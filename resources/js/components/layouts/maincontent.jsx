// resources/js/components/MainContent.jsx
import React from 'react';

export default function MainContent({ messages }) {
  return (
    <div className="flex-1 pl-64 flex flex-col items-center justify-start bg-[#E3F2FD] pt-72 p-8 overflow-y-auto min-h-screen relative">
      {/* Layer Background Radial sesuai foto */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Layer Dasar: Biru Langit Berawan */}
        <div className="absolute inset-0 bg-[#BBDEFB]"></div>
        
        {/* Layer Cahaya: Radial Putih di tengah agar terlihat seperti gumpalan awan cerah */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,1)_0%,_rgba(255,255,255,0)_70%)]"></div>
        
        {/* Layer Tekstur: Gradasi tambahan untuk efek kedalaman warna biru */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/40 via-transparent to-blue-200/50"></div>
      </div>

      {/* Container Konten dengan z-10 agar di atas background */}
      <div className="relative z-10 w-full flex flex-col items-center">
        {messages.length === 0 ? (
          <div className="text-center max-w-3xl">
            <h1 className="text-8xl font-bold font-poppins bg-gradient-to-l from-[#000814] via-blue-700 to-blue-500 bg-clip-text text-transparent p-8">
              Nowledge AI
            </h1>
            <p className="text-slate-500 text-lg font-poppins font-medium">
              Start a conversation by typing a message below
            </p>
          </div>
        ) : (
          <div className="w-full max-w-4xl space-y-6">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-2xl px-6 py-4 rounded-2xl shadow-md ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white/80 backdrop-blur-sm text-gray-800 border border-blue-100'
                  }`}
                >
                  <p className="text-sm leading-relaxed font-poppins">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}