// resources/js/components/layouts/chatbar.jsx
import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Mic, Plus, ChevronDown, Image, 
  Paperclip, Database, Search, ChevronRight, X 
} from 'lucide-react';

export default function ChatBar({ onSendMessage }) {
  const [message, setMessage] = useState('');
  const [showPlusMenu, setShowPlusMenu] = useState(false);
  const [openFilter, setOpenFilter] = useState(null); 
  const [indexingStep, setIndexingStep] = useState(null);
  
  // State untuk menyimpan filter yang dipilih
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

  // Fungsi menambah filter
  const addFilter = (category, value) => {
    const filterId = `${category}: ${value}`;
    if (!selectedFilters.includes(filterId)) {
      setSelectedFilters([...selectedFilters, filterId]);
    }
    setOpenFilter(null); // Tutup menu setelah memilih
  };

  // Fungsi menghapus filter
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
      onSendMessage(message, selectedFilters); // Kirim pesan beserta filternya
      setMessage('');
    }
  };

  return (
    <div className="fixed bottom-0 left-58 right-0 p-58 flex flex-col items-center bg-transparent pointer-events-none z-30 font-poppins">
      <div className="w-full max-w-4xl pointer-events-auto relative">
        
        {/* --- DISPLAY SELECTED FILTERS (CHIPS) --- */}
        {selectedFilters.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-3 animate-in fade-in slide-in-from-bottom-1">
            {selectedFilters.map((filter) => (
              <div 
                key={filter}
                className="flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold border border-blue-200 shadow-sm"
              >
                {filter}
                <button 
                  onClick={() => removeFilter(filter)}
                  className="hover:bg-blue-200 rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            <button 
              onClick={() => setSelectedFilters([])}
              className="text-xs text-gray-500 hover:text-red-500 font-medium px-2"
            >
              Clear All
            </button>
          </div>
        )}
        
        {/* --- FILTER BUTTONS AREA --- */}
        <div className="flex flex-wrap justify-center gap-2 mb-4 relative" ref={filterRef}>
          {Object.keys(filterOptions).map((category) => (
            <div key={category} className="relative">
              <button
                onClick={() => setOpenFilter(openFilter === category ? null : category)}
                className={`px-4 py-1.5 rounded-xl border border-gray-300 text-sm font-medium transition-all flex items-center gap-1 ${
                  openFilter === category 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                    : 'bg-white text-gray-600 hover:bg-gray-50 shadow-sm'
                }`}
              >
                {category}
                <ChevronDown className={`w-4 h-4 transition-transform ${openFilter === category ? 'rotate-180' : 'opacity-60'}`} />
              </button>

              {/* Pop-out Menus */}
              {openFilter === category && (
                <div className={`absolute bottom-full mb-3 bg-white border border-gray-100 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-200 z-40 ${category === 'Field' ? 'w-72' : 'w-60'}`}>
                  
                  {category === 'Field' && (
                    <div className="p-2">
                      <div className="relative mb-2 px-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input type="text" placeholder="Search field..." className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-lg text-sm focus:outline-none border border-transparent focus:border-blue-200" />
                      </div>
                      <div className="max-h-60 overflow-y-auto p-1">
                        {filterOptions.Field.map(item => (
                          <button 
                            key={item} 
                            onClick={() => addFilter('Field', item)}
                            className="w-full text-left px-4 py-2.5 text-sm hover:bg-blue-50 rounded-xl text-gray-700 transition-colors"
                          >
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
                          <button className={`w-full flex items-center justify-between px-4 py-3 text-sm rounded-xl transition-colors ${indexingStep === level ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-slate-50'}`}>
                            {level}
                            <ChevronRight className={`w-4 h-4 ${indexingStep === level ? 'text-blue-500' : 'text-gray-300'}`} />
                          </button>

                          {indexingStep === level && (
                            <div className="absolute left-full top-0 ml-2 bg-white border border-gray-100 rounded-2xl shadow-2xl p-1 w-48 animate-in fade-in slide-in-from-left-2">
                              <div className="p-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50 mb-1">Database</div>
                              {filterOptions.Indexing.sources.map((src) => (
                                <button 
                                  key={src} 
                                  onClick={() => addFilter('Indexing', `${level} - ${src}`)}
                                  className="w-full text-left px-4 py-2.5 text-sm hover:bg-blue-50 rounded-lg text-gray-700"
                                >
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
                    <div className="p-1 max-h-64 overflow-y-auto">
                       {filterOptions[category].map(item => (
                         <button 
                           key={item} 
                           onClick={() => addFilter(category, item)}
                           className="w-full text-left px-4 py-3 text-sm hover:bg-blue-50 rounded-xl text-gray-700"
                          >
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

        {/* --- MAIN INPUT AREA --- */}
        <div className="relative bg-white border border-gray-200 rounded-3xl shadow-2xl p-2 transition-all focus-within:ring-4 focus-within:ring-blue-100/50">
          {/* Pop-out Plus Menu */}
          {showPlusMenu && (
            <div ref={menuRef} className="absolute bottom-full right-0 mb-4 bg-white border border-gray-100 rounded-2xl shadow-2xl p-2 w-52 flex flex-col gap-1 animate-in fade-in slide-in-from-bottom-2 duration-200">
              <button className="flex items-center gap-3 px-3 py-3 hover:bg-slate-50 rounded-xl text-slate-700 text-sm group transition-colors">
                <Image className="w-5 h-5 text-slate-400 group-hover:text-blue-500" />
                <span>Upload image</span>
              </button>
              <button className="flex items-center gap-3 px-3 py-3 hover:bg-slate-50 rounded-xl text-slate-700 text-sm group transition-colors">
                <Paperclip className="w-5 h-5 text-slate-400 group-hover:text-blue-500" />
                <span>Upload file</span>
              </button>
              <button className="flex items-center gap-3 px-3 py-3 hover:bg-slate-50 rounded-xl text-slate-700 text-sm group transition-colors">
                <Database className="w-5 h-5 text-slate-400 group-hover:text-blue-500" />
                <span>Add from Drive</span>
              </button>
            </div>
          )}

          <input 
            type="text" 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Enter a prompt for Nowledge" 
            className="w-full px-5 py-4 pr-36 rounded-2xl focus:outline-none text-gray-700 bg-transparent font-poppins" 
          />
          
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <button 
              onClick={() => setShowPlusMenu(!showPlusMenu)} 
              className={`p-2 rounded-full transition-all ${showPlusMenu ? 'bg-blue-50 text-blue-600' : 'text-gray-400 hover:bg-gray-100'}`}
            >
              <Plus className={`w-5 h-5 transition-transform duration-200 ${showPlusMenu ? 'rotate-45' : ''}`} />
            </button>
            <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors">
              <Mic className="w-5 h-5" />
            </button>
            <button 
              onClick={handleSend}
              className="p-2 text-gray-400 hover:text-blue-600 transition-all active:scale-90"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}