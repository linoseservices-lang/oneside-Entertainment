import React, { useState, useRef } from "react";
import { Upload, Sparkles, Plus, Trash2, ArrowRight, ArrowLeft, Heart, ImageIcon, RefreshCw } from "lucide-react";

interface CatalogItem {
  name: string;
  description: string;
  price: number;
  category: string;
  current_stock: number;
}

interface Step6Props {
  onNext: (data: { catalog_items: CatalogItem[] }) => void;
  onBack: () => void;
  initialCatalogItems?: CatalogItem[];
}

export function Step6Catalog({ onNext, onBack, initialCatalogItems }: Step6Props) {
  const [catalogItems, setCatalogItems] = useState<CatalogItem[]>(
    initialCatalogItems && initialCatalogItems.length > 0
      ? initialCatalogItems
      : [
          {
            name: "Lagos Fisherman Soup",
            description: "Fresh catch catfish, prawns, periwinkles, simmered in traditional local spices.",
            price: 7500,
            category: "Traditional",
            current_stock: 12,
          },
          {
            name: "Don Julio 1942 (Anejo)",
            description: "Super-premium golden tequila aged in oak, imported, high-margin bottle service.",
            price: 450000,
            category: "Drinks",
            current_stock: 6,
          },
        ]
  );

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsActivated] = useState(false);
  const [analysisLogs, setAnalysisLogs] = useState<string[]>([]);
  const [error, setError] = useState("");

  const [newItemName, setNewItemName] = useState("");
  const [newItemDesc, setNewItemDesc] = useState("");
  const [newItemPrice, setNewItemPrice] = useState(4500);
  const [newItemCategory, setNewItemCategory] = useState("Traditional");
  const [newItemStock, setNewItemStock] = useState(15);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  // Sample pre-loaded assets to test AI image understanding quickly
  const sampleLogos = [
    {
       name: "1Side Signature Restobar Graphic",
       url: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=600&auto=format&fit=crop&q=60",
       concept: "A chic, dark moody restaurant bar serving luxury cocktails and traditional wood-fired grills",
    },
    {
       name: "Executive Luxury Hotel Lobby Menu",
       url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=60",
       concept: "A majestic high-class hotel catering executive suites with seafood soup and premium Hennessy",
    }
  ];

  // Manual Add Item
  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim() || !newItemDesc.trim()) return;
    setCatalogItems([
      ...catalogItems,
      {
        name: newItemName,
        description: newItemDesc,
        price: Number(newItemPrice),
        category: newItemCategory,
        current_stock: Number(newItemStock),
      },
    ]);
    setNewItemName("");
    setNewItemDesc("");
  };

  const removeItem = (index: number) => {
    setCatalogItems(catalogItems.filter((_, i) => i !== index));
  };

  // Convert File to Base64 String
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        // Strip data:image/*;base64, prefix
        const base64 = result.split(",")[1];
        resolve(base64);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  // Drag and Drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    setError("");
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setError("Please drop a valid image file (.png, .jpeg, .jpg)");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  // Trigger Gemini API model (via local full-stack server proxy)
  const handleAIAnalysis = async (customUrl?: string, customConcept?: string) => {
    setIsActivated(true);
    setError("");
    setAnalysisLogs(["Contacting backend server secure gateway...", "Initiating Gemini 3.1 Pro framework..."]);

    try {
      let base64String = "";
      let mType = "image/png";

      if (customUrl) {
        // Since we are simulating an image context from Unsplash sample, let's fetch its base64 or pass its proxy concept to help Gemini formulate authentic results.
        setAnalysisLogs(prev => [...prev, "Proxying Unsplash template context...", "Analyzing visual archetype: " + customConcept]);
        const response = await fetch(customUrl);
        const blob = await response.blob();
        mType = blob.type;
        const reader = new FileReader();
        base64String = await new Promise((resolve) => {
          reader.readAsDataURL(blob);
          reader.onloadend = () => {
            const result = reader.result as string;
            resolve(result.split(",")[1]);
          };
        });
      } else if (imageFile) {
        setAnalysisLogs(prev => [...prev, "Uploading and parsing image buffers..."]);
        base64String = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(imageFile);
          reader.onload = () => resolve((reader.result as string).split(",")[1]);
          reader.onerror = (err) => reject(err);
        });
        mType = imageFile.type;
      } else {
        throw new Error("No brand image uploaded or sample preset trigger selected.");
      }

      setAnalysisLogs(prev => [...prev, "Transmitting Base64 payload data to /api/carss/analyze-logo...", "Invoking gemini-3.1-pro-preview reasoning pipeline..."]);

      const response = await fetch("/api/carss/analyze-logo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ base64Data: base64String, mimeType: mType }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server returned error: ${errorText}`);
      }

      const rawResult = await response.json();

      function pParsedAesthetic(aesthetic: string) {
        const cleaned = aesthetic ? aesthetic.toString() : "";
        if (cleaned.length > 120) return cleaned.substring(0, 120) + "...";
        return cleaned;
      }

      setAnalysisLogs((prev) => [
        ...prev,
        `Successful response decoded!`,
        `Brand Suggestion: ${rawResult.brandName}`,
        `Aesthetic Tone: ${pParsedAesthetic(rawResult.visualAesthetic)}`,
      ]);

      setAnalysisLogs((prev) => [
        ...prev,
        `Extracted brand suggestion: ${rawResult.brandName || "Premium"}`,
        `Suggested theme pattern: ${rawResult.recommendedTheme || "Luxury"}`,
        `Importing ${rawResult.starterCatalogList?.length || 0} smart inventory records...`,
      ]);

      if (rawResult.starterCatalogList && Array.isArray(rawResult.starterCatalogList)) {
        const formatted: CatalogItem[] = rawResult.starterCatalogList.map((item: any) => ({
          name: item.name || "Chef Special",
          description: item.description || "Artisan premium recipe",
          price: Number(item.price) || 8500,
          category: item.category || "Traditional",
          current_stock: Number(item.current_stock) || 12,
        }));
        setCatalogItems(formatted);
      }
    } catch (err: any) {
      console.error("AI Analysis error:", err);
      setError(err?.message || "Failed to finalize image recognition. Ensure Process Secret Key is loaded.");
    } finally {
      setIsActivated(false);
    }
  };

  const rawTheme = (res: any) => res;
  const rawThemeName = (res: any) => res;
  const rawThemeChoice = (res: any) => res;
  const parsedConceptAnalysis = (res: any) => res;
  const rawTextAnalysis = (res: any) => res;
  const rawVisualAesthetic = (res: any) => res;
  const rawVisual = (res: any) => res;
  const rawDeviceTheme = (res: any) => res;
  
  function rawTextAnalytic(text: string) {
     if (!text) return "";
     return text.length > 40 ? text.substring(0, 45) + "..." : text;
  }

  const handleProceed = () => {
    onNext({ catalog_items: catalogItems });
  };

  return (
    <div className="space-y-6">
      <div className="border border-slate-800 bg-slate-900/40 p-5 rounded-xl space-y-2">
        <div className="flex items-center gap-2 text-[#c46210] font-mono text-xs">
          <Sparkles className="w-4 h-4 text-[#c46210] animate-spin" />
          <span>PORTAL: CERTIFIED CARSS CATALYST ENGINE</span>
          <span className="text-slate-600">|</span>
          <span>TERRITORY: INVENTORY & IMAGE_SCAN</span>
        </div>
        <h2 className="font-display font-bold text-2xl text-slate-100 uppercase tracking-tight">
          Step 6: Smart Catalog Initialization & Image Analysis
        </h2>
        <p className="text-sm text-slate-400">
          Upload any business logo card, menu list photo, or signage diagram. The <span className="text-[#c46210] font-bold">gemini-3.1-pro-preview</span> image understanding model will automatically evaluate the branding archetype and populate starting menu products!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* File Analysis Arena */}
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block">
            A: Analyze Branding Image (Logo, Menu card, or Select sample)
          </span>

          {/* Drag & Drop Box */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 ${
              isDragOver
                ? "border-[#c46210] bg-[#c46210]/5"
                : previewUrl
                ? "border-slate-700 bg-slate-900/35"
                : "border-slate-800 bg-slate-900/10 hover:border-slate-700/80"
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            {previewUrl ? (
              <div className="space-y-4">
                <img
                  src={previewUrl}
                  alt="Corporate upload preview"
                  className="max-h-36 mx-auto rounded-lg object-cover border border-slate-700 shadow-md"
                />
                <div>
                  <p className="text-xs text-slate-300 font-mono font-bold block truncate">
                    {imageFile ? imageFile.name : "Loaded graphic asset"}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1 uppercase font-mono">
                    Click or drop another file to replace
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mx-auto border border-slate-800">
                  <Upload className="w-5 h-5 text-slate-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-300 font-medium">
                    Drag and drop your business branding logo / menu list here
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1 font-mono uppercase">
                    or click to search system directories (.png, .jpg, .jpeg)
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Samples triggers */}
          <div className="space-y-2">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-widest block">
              Or Select Sample Luxury Card to See Live AI Parsing:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {sampleLogos.map((sl, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => {
                    setPreviewUrl(sl.url);
                    setImageFile(null);
                    handleAIAnalysis(sl.url, sl.concept);
                  }}
                  className="flex items-center gap-3 p-2.5 rounded-lg border border-slate-850 hover:border-slate-700/80 bg-slate-900/20 text-left hover:bg-slate-900/40 text-xs transition"
                >
                  <ImageIcon className="w-4 h-4 text-[#c46210]" />
                  <div className="truncate">
                    <span className="font-bold text-slate-200 block truncate">{sl.name}</span>
                    <span className="text-[9px] font-mono text-slate-500 tracking-wider">CLICK TO AUTO RUN DISCOVERY</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Action Trigger */}
          {previewUrl && !isAnalyzing && (
            <button
              type="button"
              onClick={() => handleAIAnalysis()}
              className="w-full h-11 flex items-center justify-center gap-2 bg-[#c46210] hover:bg-[#c46210]/90 text-white font-mono text-xs uppercase font-bold tracking-wider rounded-lg transition"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>Analyze Identity with Gemini 3.1 Pro</span>
            </button>
          )}

          {/* Loading logs */}
          {isAnalyzing && (
            <div className="bg-slate-950 border border-slate-900 p-4 rounded-lg space-y-2 text-[10px] font-mono text-emerald-400">
              <div className="flex items-center justify-between text-slate-400 border-b border-slate-900 pb-1.5 mb-1 text-[9px]">
                <span className="flex items-center gap-1.5"><RefreshCw className="w-3 h-3 animate-spin text-[#c46210]" /> LIVE ANALYZER PIPELINE</span>
                <span>STATUS: PARSING</span>
              </div>
              {analysisLogs.map((l, idx) => (
                <p key={idx} className="leading-tight">• {l}</p>
              ))}
            </div>
          )}

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono p-3 rounded-lg">
              AI EXCEPTION: {error}
            </div>
          )}
        </div>

        {/* Dynamic Catalog items panel */}
        <div className="lg:col-span-6 flex flex-col border border-slate-800 bg-[#0f172a]/20 rounded-xl p-6 space-y-4">
          <div className="border-b border-slate-800/80 pb-2">
            <span className="text-xs font-display font-bold text-slate-200 uppercase tracking-widest block">
              B: Active Catalog State Ledger (Unified View)
            </span>
            <span className="text-[10px] text-slate-500 font-mono tracking-tight uppercase">
              Target Authority: unified_product_catalog
            </span>
          </div>

          {/* Table display */}
          <div className="flex-1 space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
            {catalogItems.length === 0 ? (
              <div className="h-full flex flex-col justify-center items-center py-12 text-center text-slate-500 border border-dashed border-slate-850 rounded-xl space-y-1">
                <Upload className="w-8 h-8 text-slate-600 animate-pulse" />
                <p className="text-xs">No active catalog entries resolved matching constitutional expectations.</p>
                <p className="text-[10px] font-mono uppercase tracking-wider text-slate-600">Run AI analysis or type manually</p>
              </div>
            ) : (
              catalogItems.map((item, index) => (
                <div
                  key={index}
                  className="bg-slate-900/60 border border-slate-850 rounded-lg p-3 flex items-start justify-between text-xs"
                >
                  <div className="space-y-1 flex-1 pr-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-mono text-slate-200 font-bold">{item.name}</h4>
                      <span className="px-1.5 py-0.5 bg-slate-800 text-slate-400 rounded-full font-mono text-[9px] uppercase">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 leading-normal">{item.description}</p>
                    <div className="flex gap-4 font-mono text-[10px] text-[#c46210] font-bold">
                      <span>PRICE: ₦{item.price.toLocaleString()}</span>
                      <span className="text-slate-500">STOCK: {item.current_stock} pcs</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="p-1 text-slate-500 hover:text-red-400 hover:bg-slate-800 rounded transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Add item Manually */}
          <form onSubmit={handleAddItem} className="space-y-2 border-t border-slate-800/80 pt-3">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">
              Add Item Manually:
            </span>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Product/dish name..."
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                className="bg-slate-950 border border-slate-850 rounded px-2.5 py-1.5 text-xs text-slate-200 placeholder-slate-700 focus:outline-none focus:border-[#c46210]"
                required
              />
              <select
                value={newItemCategory}
                onChange={(e) => setNewItemCategory(e.target.value)}
                className="bg-slate-950 border border-slate-850 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-[#c46210]"
              >
                <option value="Drinks">Drinks</option>
                <option value="Grills">Grills</option>
                <option value="Traditional">Traditional Cuisine</option>
                <option value="Suya">Suya & BBQ</option>
                <option value="Chef Specials">Chef Specials</option>
                <option value="Suites">Rooms/Suite Stays</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Flavor recipe, premium ingredients, packaging info..."
              value={newItemDesc}
              onChange={(e) => setNewItemDesc(e.target.value)}
              className="bg-slate-950 border border-slate-850 rounded px-2.5 py-1.5 text-xs text-slate-200 placeholder-slate-700 focus:outline-none focus:border-[#c46210] w-full"
              required
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                placeholder="Price (₦)..."
                value={newItemPrice === 0 ? "" : newItemPrice}
                onChange={(e) => setNewItemPrice(Number(e.target.value))}
                className="bg-slate-950 border border-slate-850 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-[#c46210]"
                required
              />
              <input
                type="number"
                placeholder="Stock..."
                value={newItemStock === 0 ? "" : newItemStock}
                onChange={(e) => setNewItemStock(Number(e.target.value))}
                className="bg-slate-950 border border-slate-850 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-[#c46210]"
                required
              />
              <button
                type="submit"
                className="bg-[#c46210] hover:bg-[#c46210]/90 text-white font-mono text-xs uppercase font-bold rounded flex items-center justify-center gap-1.5 transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Inject</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="flex justify-between pt-2">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 border border-slate-850 hover:bg-slate-800/20 text-slate-400 font-mono text-sm uppercase py-3 px-5 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={handleProceed}
          className="group flex items-center gap-2 bg-[#25d366] hover:bg-[#25d366]/90 text-slate-950 font-mono text-sm uppercase font-bold tracking-wider px-6 py-3 rounded-lg transition-transform duration-300 hover:translate-x-1"
        >
          <span>Activate deployment</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-slate-950" />
        </button>
      </div>
    </div>
  );
}
