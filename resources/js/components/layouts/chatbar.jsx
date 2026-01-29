// resources/js/components/layouts/chatbar.jsx
import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Mic, Plus, ChevronDown, ChevronRight, X, Trash2 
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
      className={`fixed left-80 right-0 flex flex-col items-center bg-transparent pointer-events-none z-50 font-poppins transition-all duration-1000 cubic-bezier(0.4, 0, 0.2, 1) ${
        isNewChat ? 'bottom-[20%]' : 'bottom-8'
      }`}
    >
      <div className="w-full max-w-4xl pointer-events-auto relative px-8 flex flex-col items-center">

        {/* --- SELECTED CHIPS (Floating di atas) --- */}
        {selectedFilters.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-3 animate-in fade-in slide-in-from-bottom-2">
            {selectedFilters.map((filter) => (
              <div key={filter} className="flex items-center gap-1.5 px-3 py-1 bg-blue-600 text-white rounded-full text-[10px] font-bold shadow-sm border border-blue-500">
                {filter}
                <button onClick={() => removeFilter(filter)} className="hover:bg-blue-700 rounded-full p-0.5"><X className="w-3 h-3" /></button>
              </div>
            ))}
            <button onClick={() => setSelectedFilters([])} className="text-gray-400 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
          </div>
        )}

        {/* --- THE MAIN SINGLE SHAPE --- */}
        <div className="w-full bg-white/90 backdrop-blur-xl border border-gray-200 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-visible transition-all focus-within:ring-4 focus-within:ring-blue-500/10">
          
          {/* 1. TOP SECTION: FILTERS (Rounded Kapsul) */}
          <div className="flex items-center px-6 py-3 gap-2 border-b border-gray-100/80 bg-gray-50/30 rounded-t-[2.5rem]" ref={filterRef}>
            {Object.keys(filterOptions).map((category) => (
              <div key={category} className="relative">
                <button
                  onClick={() => setOpenFilter(openFilter === category ? null : category)}
                  className={`px-4 py-1.5 rounded-2xl text-[12px] font-bold transition-all flex items-center gap-1.5 border
                    ${openFilter === category 
                      ? 'text-blue-600 bg-white border-blue-200 shadow-sm' 
                      : 'text-gray-500 bg-white/50 border-gray-200/60 hover:border-blue-300 hover:bg-white hover:text-blue-500'}
                  `}
                >
                  {category}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${openFilter === category ? 'rotate-180' : 'opacity-40'}`} />
                </button>

                {/* Dropdown Menu */}
                {openFilter === category && (
                  <div className={`absolute bottom-full mb-3 bg-white border border-gray-100 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-200 z-[60] ${category === 'Field' ? 'w-72' : 'w-56'}`}>
                    <div className="p-1.5">
                      {category === 'Field' ? (
                        <div className="max-h-60 overflow-y-auto custom-scrollbar p-1">
                          {filterOptions.Field.map(item => (
                            <button key={item} onClick={() => addFilter('Field', item)} className="w-full text-left px-4 py-2 text-sm hover:bg-blue-50 rounded-xl text-gray-700 font-medium">{item}</button>
                          ))}
                        </div>
                      ) : category === 'Indexing' ? (
                        <div className="flex flex-col p-1">
                          {filterOptions.Indexing.levels.map((level) => (
                            <div key={level} className="relative" onMouseEnter={() => setIndexingStep(level)}>
                              <button className={`w-full flex items-center justify-between px-4 py-2.5 text-sm rounded-xl ${indexingStep === level ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}`}>
                                {level} <ChevronRight className="w-4 h-4" />
                              </button>
                              {indexingStep === level && (
                                <div className="absolute left-full top-0 ml-1 bg-white border border-gray-100 rounded-2xl shadow-2xl p-1 w-44 animate-in fade-in slide-in-from-left-2">
                                  {filterOptions.Indexing.sources.map((src) => (
                                    <button key={src} onClick={() => addFilter('Indexing', `${level} - ${src}`)} className="w-full text-left px-4 py-2 text-sm hover:bg-blue-50 rounded-lg text-gray-700">{src}</button>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="max-h-64 overflow-y-auto custom-scrollbar p-1">
                           {filterOptions[category].map(item => (
                             <button key={item} onClick={() => addFilter(category, item)} className="w-full text-left px-4 py-2 text-sm hover:bg-blue-50 rounded-xl text-gray-700 font-medium">{item}</button>
                           ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* 2. BOTTOM SECTION: TEXT INPUT */}
          <div className="relative flex items-center p-2">
            <input 
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask Nowledge anything..." 
              className="w-full px-6 py-4 pr-36 focus:outline-none text-gray-700 bg-transparent font-medium placeholder:text-gray-400 text-[15px]" 
            />
            
            <div className="absolute right-4 flex items-center gap-2">
              <button onClick={() => setShowPlusMenu(!showPlusMenu)} className={`p-2 rounded-full transition-all ${showPlusMenu ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:bg-gray-100'}`}>
                <Plus className={`w-5 h-5 transition-transform ${showPlusMenu ? 'rotate-45' : ''}`} />
              </button>
              <Mic className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600 mx-1" />
              <button 
                onClick={handleSend} 
                className={`p-2.5 rounded-2xl transition-all active:scale-90 ${message.trim() ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-300'}`}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}