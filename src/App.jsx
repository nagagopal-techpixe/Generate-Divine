import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Upload, 
  ChevronDown, 
  Download, 
  RefreshCw, 
  Maximize2, 
  Minimize2,
  X, 
  Image as ImageIcon,
  Aperture,
  Sun,
  Moon,
  Star
} from 'lucide-react';

// --- Data & Constants ---

const GOD_CATEGORIES = {
  "Trimurti": ["Brahma", "Vishnu", "Shiva"],
  "Devi Forms": ["Durga", "Lakshmi", "Saraswati", "Kali", "Parvati"],
  "Vishnu Avatars": ["Rama", "Krishna", "Narasimha", "Vamana", "Kalki", "Matsya"],
  "Shaiva Forms": ["Nataraja", "Bhairava", "Dakshinamurthy", "Lingam"],
  "Vedic Deities": ["Indra", "Agni", "Varuna", "Surya"],
  "Planetary Gods (Navagraha)": ["Surya (Sun)", "Chandra (Moon)", "Mangala (Mars)", "Budha (Mercury)", "Brihaspati (Jupiter)", "Shukra (Venus)", "Shani (Saturn)"]
};

const STYLES = [
  "Spherical Cosmic Form",
  "Chakra Energy Form",
  "Celestial Galaxy Form",
  "Golden Temple Aura",
  "Meditation / Yogic Pose",
  "Abstract Sacred Geometry"
];

const COUNTS = [1, 2, 3, 4, 6, 8, 10];

// const WEBHOOK_URL = "https://primary-production-429b.up.railway.app/webhook/a8009401-e46a-46d3-8b47-8978a14f6022";

// Placeholder images to simulate the "Cosmic/Divine" generation result
// In a real app, these would be the output from the AI model
const PLACEHOLDER_RESULTS = [
  "https://images.unsplash.com/photo-1531315630201-bb15dbbe16fb?q=80&w=800&auto=format&fit=crop", // Cosmic/Galaxy
  "https://images.unsplash.com/photo-1614730341194-75c60740a070?q=80&w=800&auto=format&fit=crop", // Golden Texture
  "https://images.unsplash.com/photo-1596700876793-9c8695368a5c?q=80&w=800&auto=format&fit=crop", // Abstract Swirl
  "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=800&auto=format&fit=crop", // Nebula
  "https://images.unsplash.com/photo-1506318137071-a8bcbf6755dd?q=80&w=800&auto=format&fit=crop", // Space
  "https://images.unsplash.com/photo-1580137197581-91f26f7d7925?q=80&w=800&auto=format&fit=crop", // Mandala-ish
];

// --- Components ---

const MandalaSpinner = () => (
  <div className="flex flex-col items-center justify-center space-y-4">
    <div className="relative w-24 h-24 animate-spin-slow">
      <div className="absolute inset-0 border-4 border-t-amber-500 border-r-transparent border-b-amber-300 border-l-transparent rounded-full shadow-[0_0_15px_rgba(251,191,36,0.5)]"></div>
      <div className="absolute inset-2 border-4 border-t-purple-500 border-r-transparent border-b-purple-300 border-l-transparent rounded-full opacity-70 rotate-45"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <Aperture className="w-10 h-10 text-amber-100 animate-pulse" />
      </div>
    </div>
    <p className="text-amber-200 font-serif tracking-widest text-sm animate-pulse">MANIFESTING DIVINITY...</p>
  </div>
);

const HeroBackground = () => (
  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
    {/* Deep Cosmic Background */}
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900 via-[#0f0c29] to-black"></div>
    
    {/* Animated Stars/Orbs */}
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] animate-pulse"></div>
    <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-amber-600/10 rounded-full blur-[80px] animate-pulse delay-1000"></div>
    
    {/* Grid Pattern Overlay */}
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
  </div>
);

const ImageCard = ({ src, alt, onExpand }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="group relative aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-lg bg-black/40 transition-all hover:scale-[1.02] hover:shadow-amber-500/20 hover:border-amber-500/50">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity z-10"></div>
      
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 animate-pulse">
          <Star className="w-8 h-8 text-white/20" />
        </div>
      )}
      
      <img 
        src={src} 
        alt={alt} 
        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setLoaded(true)}
      />

      {/* Actions Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 flex justify-between items-center bg-black/60 backdrop-blur-sm">
        <button className="text-white hover:text-amber-400 transition-colors" title="Regenerate">
          <RefreshCw size={18} />
        </button>
        <div className="flex gap-3">
          <button 
            onClick={() => onExpand(src)}
            className="text-white hover:text-amber-400 transition-colors" 
            title="Full Screen"
          >
            <Maximize2 size={18} />
          </button>
          <button className="text-white hover:text-amber-400 transition-colors" title="Download">
            <Download size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  // State
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [style, setStyle] = useState("");
  const [count, setCount] = useState(1);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [rawFile, setRawFile] = useState(null); // Store actual file object
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState([]);
  const [expandedImage, setExpandedImage] = useState(null);

  const formRef = useRef(null);
  const resultsRef = useRef(null);

  // Logic
  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setSubCategory(""); // Reset sub-cat
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(URL.createObjectURL(file));
      setRawFile(file);
    }
  };

 const handleGenerate = () => {
  if (!category || !subCategory) return;

  setIsGenerating(true);
  setGeneratedImages([]);

  try {
    const formData = new FormData();
    formData.append("category", category);
    formData.append("subCategory", subCategory);
    formData.append("style", style || "Not Specified");
    formData.append("count", count.toString());
    formData.append("timestamp", new Date().toISOString());

    if (rawFile) {
      formData.append("referenceImage", rawFile);
    }

    // ✅ PROPER DEBUGGING (IMPORTANT)
    console.log("Sending webhook data:");
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }

    fetch("http://webhook.bteam11.com/api/generate", {
      method: "POST",
      body: formData
    })
      .then(res => console.log("Backend response:", res.status))
      .catch(err => console.error("Fetch error:", err));

  } catch (err) {
    console.error("FormData error:", err);
  }

  setTimeout(() => {
    resultsRef.current?.scrollIntoView({ behavior: "smooth" });
  }, 100);

  setTimeout(() => {
    const newImages = Array.from({ length: count }).map((_, i) => ({
      id: Date.now() + i,
      src: PLACEHOLDER_RESULTS[i % PLACEHOLDER_RESULTS.length] + `?r=${Math.random()}`,
      alt: `${subCategory} in ${style}`
    }));
    setGeneratedImages(newImages);
    setIsGenerating(false);
  }, 3500);
};


  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-amber-500/30">
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center px-4 text-center overflow-hidden">
        <HeroBackground />
        
        {/* Floating Orb Effect behind text */}
        <div className="absolute z-10 w-[500px] h-[500px] rounded-full border border-white/5 shadow-[0_0_100px_rgba(255,255,255,0.1)] animate-spin-slow"></div>
        <div className="absolute z-10 w-[300px] h-[300px] rounded-full border border-amber-500/20 shadow-[0_0_50px_rgba(245,158,11,0.2)] animate-pulse"></div>

        <div className="relative z-20 space-y-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4">
            <Sparkles size={14} className="text-amber-400" />
            <span className="text-xs uppercase tracking-widest text-gray-300">Next Gen Spiritual AI</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-amber-200 drop-shadow-2xl pb-2">
            Generate Divine <br/> Indian Gods with AI
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Create sacred, spherical, cosmic avatars of Indian deities. 
            Visualize the divine in a dimension of light, mandalas, and futuristic spirituality.
          </p>

          <div className="pt-8">
            <button 
              onClick={scrollToForm}
              className="group relative px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-700 rounded-full text-white font-semibold tracking-wide shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:shadow-[0_0_40px_rgba(245,158,11,0.6)] transition-all transform hover:-translate-y-1"
            >
              <span className="flex items-center gap-2">
                Create Divine Images
                <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
              </span>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 animate-bounce opacity-50 z-20">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Main Interface Section */}
      <section ref={formRef} className="relative z-20 py-20 px-4 md:px-8 max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl">
              <h2 className="text-2xl font-serif text-amber-100 mb-6 flex items-center gap-2">
                <Sun size={24} className="text-amber-500" />
                Configure Divinity
              </h2>

              <div className="space-y-6">
                
                {/* 1. Reference Upload */}
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-medium ml-1">Reference Image (Optional)</label>
                  <div className="relative group">
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="border-2 border-dashed border-gray-700 bg-black/20 rounded-xl p-4 flex items-center gap-4 transition-colors group-hover:border-amber-500/50 group-hover:bg-amber-900/10">
                      {uploadedFile ? (
                        <>
                           <img src={uploadedFile} alt="Ref" className="w-12 h-12 rounded-lg object-cover border border-white/20" />
                           <span className="text-sm text-amber-200">Image loaded</span>
                           <button onClick={(e) => { e.preventDefault(); setUploadedFile(null); setRawFile(null); }} className="ml-auto z-20 p-1 hover:bg-white/10 rounded">
                             <X size={16} />
                           </button>
                        </>
                      ) : (
                        <>
                          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400">
                            <Upload size={20} />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-300">Upload idol or sketch</p>
                            <p className="text-xs text-gray-500">JPG, PNG supported</p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* 2. God Category */}
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-medium ml-1">God Category</label>
                  <div className="relative">
                    <select 
                      value={category}
                      onChange={handleCategoryChange}
                      className="w-full bg-black/40 border border-gray-700 text-white rounded-xl px-4 py-3 appearance-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
                    >
                      <option value="" disabled>Select a Pantheon</option>
                      {Object.keys(GOD_CATEGORIES).map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
                  </div>
                </div>

                {/* 3. Sub Category */}
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-medium ml-1">Deity Form</label>
                  <div className="relative">
                    <select 
                      value={subCategory}
                      onChange={(e) => setSubCategory(e.target.value)}
                      disabled={!category}
                      className="w-full bg-black/40 border border-gray-700 text-white rounded-xl px-4 py-3 appearance-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <option value="" disabled>Select Deity</option>
                      {category && GOD_CATEGORIES[category].map(god => (
                        <option key={god} value={god}>{god}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
                  </div>
                </div>

                {/* 4. Divine Style */}
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-medium ml-1">Cosmic Style</label>
                  <div className="relative">
                    <select 
                      value={style}
                      onChange={(e) => setStyle(e.target.value)}
                      className="w-full bg-black/40 border border-gray-700 text-white rounded-xl px-4 py-3 appearance-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
                    >
                      <option value="" disabled>Select Visual Style</option>
                      {STYLES.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
                  </div>
                </div>

                {/* 5. Count */}
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-medium ml-1">Generations</label>
                  <div className="grid grid-cols-7 gap-2">
                    {COUNTS.map(num => (
                      <button
                        key={num}
                        onClick={() => setCount(num)}
                        className={`py-2 rounded-lg text-sm font-medium transition-all ${
                          count === num 
                          ? 'bg-amber-600 text-white shadow-lg shadow-amber-900/50' 
                          : 'bg-white/5 text-gray-400 hover:bg-white/10'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 6. Generate Button */}
                <div className="pt-4">
                  <button
                    onClick={handleGenerate}
                    disabled={isGenerating || !category || !subCategory}
                    className={`w-full relative overflow-hidden rounded-xl py-4 font-bold tracking-wide transition-all ${
                      isGenerating || !category || !subCategory
                      ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-[0_0_25px_rgba(245,158,11,0.3)] hover:shadow-[0_0_40px_rgba(245,158,11,0.5)] transform hover:scale-[1.02]'
                    }`}
                  >
                    {isGenerating ? (
                      <span className="flex items-center justify-center gap-2">
                         <span className="animate-pulse">Chanting...</span>
                      </span>
                    ) : (
                      "GENERATE DIVINE IMAGES"
                    )}
                  </button>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Results & Preview */}
          <div className="lg:col-span-7 flex flex-col h-full min-h-[600px]" ref={resultsRef}>
             <div className="bg-slate-900/30 backdrop-blur-md border border-white/5 rounded-3xl p-6 md:p-8 flex-1 relative flex items-center justify-center">
                
                {/* Empty State */}
                {!isGenerating && generatedImages.length === 0 && (
                  <div className="text-center space-y-4 opacity-50">
                     <div className="w-32 h-32 mx-auto rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                        <Moon size={48} className="text-gray-600" />
                     </div>
                     <p className="text-gray-400 font-serif text-lg">The cosmos awaits your command</p>
                  </div>
                )}

                {/* Loading State */}
                {isGenerating && (
                  <div className="z-20">
                    <MandalaSpinner />
                  </div>
                )}

                {/* Results Grid */}
                {!isGenerating && generatedImages.length > 0 && (
                  <div className="w-full h-full flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-serif text-white">Divine Manifestations</h3>
                      <button 
                         onClick={handleGenerate} 
                         className="text-xs flex items-center gap-1 text-amber-400 hover:text-amber-300 transition-colors"
                      >
                        <RefreshCw size={12} /> Regenerate All
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 auto-rows-fr animate-in fade-in duration-700 slide-in-from-bottom-4">
                      {generatedImages.map((img) => (
                        <ImageCard 
                          key={img.id} 
                          src={img.src} 
                          alt={img.alt} 
                          onExpand={setExpandedImage}
                        />
                      ))}
                    </div>
                  </div>
                )}
             </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-black/80 backdrop-blur-lg py-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
           <Aperture className="text-amber-500" />
           <span className="font-serif text-lg tracking-widest text-white">INDIAN SPHERICAL GODS</span>
        </div>
        <p className="text-gray-500 text-sm">© 2024 Divine AI Labs. Generated images are for spiritual and artistic use.</p>
      </footer>

      {/* Lightbox Modal */}
      {expandedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 animate-in fade-in duration-200">
           <button 
             onClick={() => setExpandedImage(null)}
             className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
           >
             <X size={32} />
           </button>
           <div className="relative max-w-5xl w-full h-full max-h-[90vh] flex flex-col items-center justify-center">
             <img 
               src={expandedImage} 
               alt="Full view" 
               className="max-h-[80vh] max-w-full object-contain rounded-lg shadow-[0_0_50px_rgba(251,191,36,0.2)]"
             />
             <div className="mt-6 flex gap-4">
                <button className="px-6 py-2 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-colors flex items-center gap-2">
                  <Download size={18} /> Download 4K
                </button>
                <button 
                  onClick={() => setExpandedImage(null)}
                  className="px-6 py-2 border border-white/20 text-white rounded-full font-medium hover:bg-white/10 transition-colors"
                >
                  Close View
                </button>
             </div>
           </div>
        </div>
      )}
    </div>
  );
}