// resources/js/components/layouts/chatbar.jsx
import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Mic, Plus, ChevronDown, Image, 
  Paperclip, Database, Search, ChevronRight, X, Trash2 
} from 'lucide-react';

export default function ChatBar({ onSendMessage, isNewChat }) {
  const [message, setMessage] = useState('');
  const [showPlusMenu, setShowPlusMenu] = useState(false);
  const [openFilter, setOpenFilter] = useState(null); 
  const [indexingStep, setIndexingStep] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState([]);

  const menuRef = useRef(null);
  const filterRef = useRef(null);

  const filterOptions = {
    Field: ['Agriculture & Forestry', 'Applied Sciences & Professions', 'Arts, Design & Architecture', 'Business & Management', 'Computer Science & IT', 'Education & Training', 'Engineering & Technology'],
    Indexing: {
      levels: ['Level 1', 'Level 2', 'Level 3', 'Level 4'],
      sources: ['Scopus', 'non-Scopus']
    },
    Methodology: ['Quantitative', 'Qualitative', 'Mix methods'],
    Language: ['English (UK)', 'English (US)', 'French', 'Indonesian', 'Japanese']
  };

  const addFilter = (category, value) => {
    const filterId = `${category}: ${value}`;
    if (!selectedFilters.includes(filterId)) {
      setSelectedFilters([...selectedFilters, filterId]);
    }
    setOpenFilter(null);
  };

  const removeFilter = (filterToRemove) => {
    setSelectedFilters(selectedFilters.filter(f => f !== filterToRemove));
  };

  useEffect(() => {
    if (openFilter !== 'Indexing') setIndexingStep(null);
  }, [openFilter]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) setShowPlusMenu(false);
      if (filterRef.current && !filterRef.current.contains(event.target)) setOpenFilter(null);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message, selectedFilters);
      setMessage('');
    }
  };

  return (
    <div 
      className={`fixed left-64 right-0 flex flex-col items-center bg-transparent pointer-events-none z-30 font-poppins transition-all duration-1000 ease-in-out ${
        isNewChat 
          ? 'bottom-1/3 translate-y-1/3 p-4' 
          : 'bottom-0 p-8 translate-y-0'
      }`}
    >
      <div className="w-full max-w-4xl pointer-events-auto relative">

        {/* --- SATU SHAPE: SELECTED CHIPS (ATAS) + FILTER BUTTONS (BAWAH) --- */}
        <div className="mb-4 rounded-3xl bg-white/30 backdrop-blur-md border border-white/20 shadow-xl overflow-visible p-3">
          
          {/* 1. Area Selected Chips (Sekarang di paling atas) */}
          {selectedFilters.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 pb-3 mb-2 border-b border-white/20 animate-in fade-in slide-in-from-top-2">
              {selectedFilters.map((filter) => (
                <div 
                  key={filter}
                  className="flex items-center gap-1.5 px-3 py-1 bg-blue-600 text-white rounded-full text-[13px] font-bold shadow-sm border border-blue-500"
                >
                  {filter}
                  <button onClick={() => removeFilter(filter)} className="hover:bg-blue-700 rounded-full p-0.5 transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button onClick={() => setSelectedFilters([])} className="text-[30px] text-gray-600 hover:text-red-600 font-bold px-2 uppercase tracking-tight">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* 2. Area Tombol Filter Utama (Di bawah chips) */}
          <div className="flex flex-wrap justify-center gap-2 relative" ref={filterRef}>
            {Object.keys(filterOptions).map((category) => (
              <div key={category} className="relative">
                <button
                  onClick={() => setOpenFilter(openFilter === category ? null : category)}
                  className={`px-4 py-1.5 rounded-xl border text-sm font-semibold transition-all flex items-center gap-1 ${
                    openFilter === category 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md scale-105' 
                      : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:bg-blue-50 shadow-sm'
                  }`}
                >
                  {category}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${openFilter === category ? 'rotate-180' : 'opacity-60'}`} />
                </button>

                {/* Dropdown Menu (Muncul ke atas agar tidak tertutup input bar) */}
                {openFilter === category && (
                  <div className={`absolute bottom-full mb-4 bg-white border border-gray-100 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-200 z-50 ${category === 'Field' ? 'w-72' : 'w-60'}`}>
                    
                    {category === 'Field' && (
                      <div className="p-2">
                        <div className="max-h-60 overflow-y-auto p-1 custom-scrollbar">
                          {filterOptions.Field.map(item => (
                            <button key={item} onClick={() => addFilter('Field', item)} className="w-full text-left px-4 py-2.5 text-sm hover:bg-blue-50 rounded-xl text-gray-700 transition-colors font-medium">
                              {item}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {category === 'Indexing' && (
                      <div className="flex flex-col p-1 relative">
                        <div className="p-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Select Level</div>
                        {filterOptions.Indexing.levels.map((level) => (
                          <div key={level} className="relative" onMouseEnter={() => setIndexingStep(level)}>
                            <button className={`w-full flex items-center justify-between px-4 py-3 text-sm rounded-xl transition-colors font-medium ${indexingStep === level ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-slate-50'}`}>
                              {level}
                              <ChevronRight className={`w-4 h-4 ${indexingStep === level ? 'text-blue-500' : 'text-gray-300'}`} />
                            </button>
                            {indexingStep === level && (
                              <div className="absolute left-full top-0 ml-2 bg-white border border-gray-100 rounded-2xl shadow-2xl p-1 w-48 animate-in fade-in slide-in-from-left-2">
                                <div className="p-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50 mb-1">Database</div>
                                {filterOptions.Indexing.sources.map((src) => (
                                  <button key={src} onClick={() => addFilter('Indexing', `${level} - ${src}`)} className="w-full text-left px-4 py-2.5 text-sm hover:bg-blue-50 rounded-lg text-gray-700 font-medium">
                                    {src}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {(category === 'Methodology' || category === 'Language') && (
                      <div className="p-1 max-h-64 overflow-y-auto custom-scrollbar">
                         {filterOptions[category].map(item => (
                           <button key={item} onClick={() => addFilter(category, item)} className="w-full text-left px-4 py-3 text-sm hover:bg-blue-50 rounded-xl text-gray-700 font-medium">
                             {item}
                           </button>
                         ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* --- MAIN INPUT AREA --- */}
        <div className="relative bg-white/90 backdrop-blur-md border border-gray-200 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-2 transition-all focus-within:ring-4 focus-within:ring-blue-200/50 focus-within:bg-white">
          <input 
            type="text" 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask Nowledge anything..." 
            className="w-full px-6 py-4 pr-36 rounded-2xl focus:outline-none text-gray-700 bg-transparent font-medium placeholder:text-gray-400" 
          />
          
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <button 
              onClick={() => setShowPlusMenu(!showPlusMenu)} 
              className={`p-2 rounded-full transition-all ${showPlusMenu ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:bg-gray-100'}`}
            >
              <Plus className={`w-5 h-5 transition-transform duration-300 ${showPlusMenu ? 'rotate-45' : ''}`} />
            </button>
            <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors">
              <Mic className="w-5 h-5" />
            </button>
            <button 
              onClick={handleSend}
              className={`p-2.5 rounded-xl transition-all active:scale-90 ${message.trim() ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-300'}`}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}