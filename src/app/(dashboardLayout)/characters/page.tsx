"use client";

import React, { useState, useEffect, useRef } from "react";
import { PlusCircle, Upload, Smile, Trash2, Edit2, Loader2, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import DeleteModal from "@/components/modals/DeleteModal";
import { myFetch } from "@/utils/myFetch";
import { config } from "@/config/env-config";
import { toast } from "react-hot-toast";

interface ICharacter {
  _id: string;
  name: string;
  description: string;
  createTaskImage: string;
  markAsDoneImage: string;
  setTomorrowTaskImage: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function CharacterManagementPage() {
  const [characters, setCharacters] = useState<ICharacter[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Card active preview states tracked by character ID
  // Map of characterId -> selectedStage ("create" | "done" | "tomorrow")
  const [cardStages, setCardStages] = useState<Record<string, "create" | "done" | "tomorrow">>({});

  // Add Character States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [characterName, setCharacterName] = useState("");
  const [characterDescription, setCharacterDescription] = useState("");
  const [createTaskFile, setCreateTaskFile] = useState<File | null>(null);
  const [markAsDoneFile, setMarkAsDoneFile] = useState<File | null>(null);
  const [setTomorrowFile, setSetTomorrowFile] = useState<File | null>(null);
  const [createTaskPreview, setCreateTaskPreview] = useState<string | null>(null);
  const [markAsDonePreview, setMarkAsDonePreview] = useState<string | null>(null);
  const [setTomorrowPreview, setSetTomorrowPreview] = useState<string | null>(null);
  const [isDefault, setIsDefault] = useState(false);
  const [isSubmittingAdd, setIsSubmittingAdd] = useState(false);

  const createTaskInputRef = useRef<HTMLInputElement>(null);
  const markAsDoneInputRef = useRef<HTMLInputElement>(null);
  const setTomorrowInputRef = useRef<HTMLInputElement>(null);

  // Edit Character States
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState<ICharacter | null>(null);
  const [editCharacterName, setEditCharacterName] = useState("");
  const [editCharacterDescription, setEditCharacterDescription] = useState("");
  const [editCreateTaskFile, setEditCreateTaskFile] = useState<File | null>(null);
  const [editMarkAsDoneFile, setEditMarkAsDoneFile] = useState<File | null>(null);
  const [editSetTomorrowFile, setEditSetTomorrowFile] = useState<File | null>(null);
  const [editCreateTaskPreview, setEditCreateTaskPreview] = useState<string | null>(null);
  const [editMarkAsDonePreview, setEditMarkAsDonePreview] = useState<string | null>(null);
  const [editSetTomorrowPreview, setEditSetTomorrowPreview] = useState<string | null>(null);
  const [editIsDefault, setEditIsDefault] = useState(false);
  const [isSubmittingEdit, setIsSubmittingEdit] = useState(false);

  const editCreateTaskInputRef = useRef<HTMLInputElement>(null);
  const editMarkAsDoneInputRef = useRef<HTMLInputElement>(null);
  const editSetTomorrowInputRef = useRef<HTMLInputElement>(null);

  // Fetch Characters
  const fetchCharacters = async () => {
    setIsLoading(true);
    try {
      const res = await myFetch("/character", { cache: "no-store" });
      if (res.success) {
        const list = Array.isArray(res.data) 
          ? res.data 
          : res.data?.characters || [];
        setCharacters(list);
        
        // Initialize active preview stage for each character card
        const initialStages: Record<string, "create" | "done" | "tomorrow"> = {};
        list.forEach((char: ICharacter) => {
          initialStages[char._id] = "create";
        });
        setCardStages(initialStages);
      } else {
        toast.error(res.message || "Failed to load characters");
      }
    } catch (err) {
      console.error("Error loading characters:", err);
      toast.error("Error connecting to server");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  // Handle image upload & preview helpers
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFile: React.Dispatch<React.SetStateAction<File | null>>,
    setPreview: React.Dispatch<React.SetStateAction<string | null>>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("Only image files (.png, .jpg, .jpeg) are allowed");
        return;
      }
      setFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // Submit Add Character
  const handleAddCharacterSubmit = async () => {
    if (!characterName.trim()) {
      toast.error("Please enter a character name");
      return;
    }
    if (!characterDescription.trim()) {
      toast.error("Please enter a character description");
      return;
    }
    if (!createTaskFile || !markAsDoneFile || !setTomorrowFile) {
      toast.error("Please upload all three stage images");
      return;
    }

    setIsSubmittingAdd(true);
    toast.loading("Creating character...", { id: "add-character" });

    try {
      const formData = new FormData();
      formData.append("createTaskImage", createTaskFile);
      formData.append("markAsDoneImage", markAsDoneFile);
      formData.append("setTomorrowTaskImage", setTomorrowFile);
      formData.append("data", JSON.stringify({ 
        name: characterName.trim(),
        description: characterDescription.trim(),
        isDefault
      }));

      const res = await myFetch("/character/create", {
        method: "POST",
        body: formData,
      });

      if (res.success) {
        toast.success("Character created successfully", { id: "add-character" });
        setCharacterName("");
        setCharacterDescription("");
        setCreateTaskFile(null);
        setMarkAsDoneFile(null);
        setSetTomorrowFile(null);
        setCreateTaskPreview(null);
        setMarkAsDonePreview(null);
        setSetTomorrowPreview(null);
        setIsDefault(false);
        setIsAddModalOpen(false);
        fetchCharacters();
      } else {
        toast.error(res.message || "Failed to create character", { id: "add-character" });
      }
    } catch (err) {
      console.error("Error creating character:", err);
      toast.error("Failed to create character", { id: "add-character" });
    } finally {
      setIsSubmittingAdd(false);
    }
  };

  // Open Edit Dialog & populate values
  const handleOpenEdit = (character: ICharacter) => {
    setSelectedCharacter(character);
    setEditCharacterName(character.name);
    setEditCharacterDescription(character.description || "");
    setEditIsDefault(character.isDefault || false);
    
    setEditCreateTaskFile(null);
    setEditMarkAsDoneFile(null);
    setEditSetTomorrowFile(null);

    setEditCreateTaskPreview(character.createTaskImage ? getImageUrl(character.createTaskImage) : null);
    setEditMarkAsDonePreview(character.markAsDoneImage ? getImageUrl(character.markAsDoneImage) : null);
    setEditSetTomorrowPreview(character.setTomorrowTaskImage ? getImageUrl(character.setTomorrowTaskImage) : null);
    
    setIsEditModalOpen(true);
  };

  // Submit Edit Character
  const handleEditCharacterSubmit = async () => {
    if (!selectedCharacter) return;
    if (!editCharacterName.trim()) {
      toast.error("Please enter a character name");
      return;
    }
    if (!editCharacterDescription.trim()) {
      toast.error("Please enter a character description");
      return;
    }

    setIsSubmittingEdit(true);
    toast.loading("Saving changes...", { id: "edit-character" });

    try {
      const formData = new FormData();
      if (editCreateTaskFile) {
        formData.append("createTaskImage", editCreateTaskFile);
      }
      if (editMarkAsDoneFile) {
        formData.append("markAsDoneImage", editMarkAsDoneFile);
      }
      if (editSetTomorrowFile) {
        formData.append("setTomorrowTaskImage", editSetTomorrowFile);
      }
      formData.append("data", JSON.stringify({ 
        name: editCharacterName.trim(),
        description: editCharacterDescription.trim(),
        isDefault: editIsDefault
      }));

      const res = await myFetch(`/character/${selectedCharacter._id}`, {
        method: "PATCH",
        body: formData,
      });

      if (res.success) {
        toast.success("Character updated successfully", { id: "edit-character" });
        setEditCharacterName("");
        setEditCharacterDescription("");
        setEditCreateTaskFile(null);
        setEditMarkAsDoneFile(null);
        setEditSetTomorrowFile(null);
        setEditCreateTaskPreview(null);
        setEditMarkAsDonePreview(null);
        setEditSetTomorrowPreview(null);
        setSelectedCharacter(null);
        setEditIsDefault(false);
        setIsEditModalOpen(false);
        fetchCharacters();
      } else {
        toast.error(res.message || "Failed to update character", { id: "edit-character" });
      }
    } catch (err) {
      console.error("Error updating character:", err);
      toast.error("Failed to update character", { id: "edit-character" });
    } finally {
      setIsSubmittingEdit(false);
    }
  };

  // Handle Delete Character
  const handleDeleteCharacter = async (id: string) => {
    toast.loading("Deleting character...", { id: "delete-character" });
    try {
      const res = await myFetch(`/character/${id}`, {
        method: "DELETE",
      });

      if (res.success) {
        toast.success("Character deleted successfully", { id: "delete-character" });
        fetchCharacters();
      } else {
        toast.error(res.message || "Failed to delete character", { id: "delete-character" });
      }
    } catch (err) {
      console.error("Error deleting character:", err);
      toast.error("Failed to delete character", { id: "delete-character" });
    }
  };

  // Resolve Image Path
  const getImageUrl = (imagePath: string) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http")) return imagePath;
    return `${config.serverURL}${imagePath}`;
  };

  // Switch card preview stage
  const handleStageSelect = (characterId: string, stage: "create" | "done" | "tomorrow") => {
    setCardStages((prev) => ({
      ...prev,
      [characterId]: stage,
    }));
  };

  return (
    <div className="flex flex-col w-full h-full animate-fadeIn pb-10">
      
      {/* Header Area */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-xl font-bold text-[#6F4E37]">All Characters</h2>
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold px-6 gap-2 h-11 rounded-lg transition-all duration-300 hover:shadow-md">
              <PlusCircle className="h-5 w-5" />
              Add New Character
            </Button>
          </DialogTrigger>
          <DialogContent hideClose className="p-0 border-0 rounded-2xl w-[90vw] max-w-[750px] bg-white shadow-2xl overflow-visible">
            {/* Custom Close Button */}
            <button 
              onClick={() => {
                setIsAddModalOpen(false);
                setCharacterName("");
                setCharacterDescription("");
                setCreateTaskFile(null);
                setMarkAsDoneFile(null);
                setSetTomorrowFile(null);
                setCreateTaskPreview(null);
                setMarkAsDonePreview(null);
                setSetTomorrowPreview(null);
                setIsDefault(false);
              }}
              className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center text-[#EF4444] shadow-md hover:bg-gray-50 z-50 transition-colors font-bold"
            >
              ✕
            </button>
            
            <div className="p-8 pb-10 pt-12">
              <DialogTitle className="text-[28px] font-bold text-[#6F4E37] mb-6">Add Character</DialogTitle>
              
              <div className="flex flex-col gap-6">
                <div>
                  <label className="block font-bold text-gray-800 mb-2">Character Name</label>
                  <input 
                    type="text" 
                    value={characterName}
                    onChange={(e) => setCharacterName(e.target.value)}
                    placeholder="Type Name Here..."
                    className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 font-semibold text-gray-700"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-2">Description</label>
                  <textarea 
                    value={characterDescription}
                    onChange={(e) => setCharacterDescription(e.target.value)}
                    placeholder="Type Description Here..."
                    rows={3}
                    className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 font-semibold text-gray-700 resize-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-3">Upload Character Stages</label>
                  
                  {/* Grid showing 3 upload columns */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Create Task Image */}
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-bold text-[#6F4E37]/80 text-center">1. Create Task Stage</span>
                      <div 
                        onClick={() => createTaskInputRef.current?.click()}
                        className="border-2 border-dashed border-[#6F4E37]/20 hover:border-[#6F4E37]/50 rounded-2xl h-36 flex flex-col items-center justify-center cursor-pointer hover:bg-[#6F4E37]/5 transition-all relative overflow-hidden bg-gray-50/30 group/upload"
                      >
                        {createTaskPreview ? (
                          <div className="relative w-full h-full flex items-center justify-center p-2 bg-[#FDFBF7]">
                            <img src={createTaskPreview} alt="Preview" className="max-h-full max-w-full object-contain rounded-lg filter drop-shadow-sm" />
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center p-4 text-center">
                            <Upload className="h-5 w-5 text-[#6F4E37]/60 mb-1.5" />
                            <span className="text-xs font-bold text-gray-500">Upload Image</span>
                          </div>
                        )}
                      </div>
                      <input 
                        type="file" 
                        ref={createTaskInputRef} 
                        className="hidden" 
                        accept="image/*" 
                        onChange={(e) => handleFileChange(e, setCreateTaskFile, setCreateTaskPreview)} 
                      />
                    </div>

                    {/* Mark As Done Image */}
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-bold text-[#6F4E37]/80 text-center">2. Mark As Done Stage</span>
                      <div 
                        onClick={() => markAsDoneInputRef.current?.click()}
                        className="border-2 border-dashed border-[#6F4E37]/20 hover:border-[#6F4E37]/50 rounded-2xl h-36 flex flex-col items-center justify-center cursor-pointer hover:bg-[#6F4E37]/5 transition-all relative overflow-hidden bg-gray-50/30 group/upload"
                      >
                        {markAsDonePreview ? (
                          <div className="relative w-full h-full flex items-center justify-center p-2 bg-[#FDFBF7]">
                            <img src={markAsDonePreview} alt="Preview" className="max-h-full max-w-full object-contain rounded-lg filter drop-shadow-sm" />
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center p-4 text-center">
                            <Upload className="h-5 w-5 text-[#6F4E37]/60 mb-1.5" />
                            <span className="text-xs font-bold text-gray-500">Upload Image</span>
                          </div>
                        )}
                      </div>
                      <input 
                        type="file" 
                        ref={markAsDoneInputRef} 
                        className="hidden" 
                        accept="image/*" 
                        onChange={(e) => handleFileChange(e, setMarkAsDoneFile, setMarkAsDonePreview)} 
                      />
                    </div>

                    {/* Tomorrow Task Image */}
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-bold text-[#6F4E37]/80 text-center">3. Tomorrow Stage</span>
                      <div 
                        onClick={() => setTomorrowInputRef.current?.click()}
                        className="border-2 border-dashed border-[#6F4E37]/20 hover:border-[#6F4E37]/50 rounded-2xl h-36 flex flex-col items-center justify-center cursor-pointer hover:bg-[#6F4E37]/5 transition-all relative overflow-hidden bg-gray-50/30 group/upload"
                      >
                        {setTomorrowPreview ? (
                          <div className="relative w-full h-full flex items-center justify-center p-2 bg-[#FDFBF7]">
                            <img src={setTomorrowPreview} alt="Preview" className="max-h-full max-w-full object-contain rounded-lg filter drop-shadow-sm" />
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center p-4 text-center">
                            <Upload className="h-5 w-5 text-[#6F4E37]/60 mb-1.5" />
                            <span className="text-xs font-bold text-gray-500">Upload Image</span>
                          </div>
                        )}
                      </div>
                      <input 
                        type="file" 
                        ref={setTomorrowInputRef} 
                        className="hidden" 
                        accept="image/*" 
                        onChange={(e) => handleFileChange(e, setSetTomorrowFile, setSetTomorrowPreview)} 
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 bg-gray-50 border border-gray-100 p-4 rounded-xl cursor-pointer hover:bg-gray-100/50 transition-colors mt-2">
                  <Checkbox 
                    id="isDefault" 
                    checked={isDefault} 
                    onCheckedChange={(checked) => setIsDefault(!!checked)} 
                    className="border-[#6F4E37]/30 data-[state=checked]:bg-[#6F4E37] data-[state=checked]:border-[#6F4E37] h-4 w-4 rounded"
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label
                      htmlFor="isDefault"
                      className="text-sm font-bold text-gray-800 cursor-pointer select-none"
                    >
                      Set as Default Character
                    </label>
                    <p className="text-[11px] text-gray-400 font-medium leading-normal">
                      Only one default character can exist. Enabling this will unset the previous default.
                    </p>
                  </div>
                </div>

                <Button 
                  onClick={handleAddCharacterSubmit}
                  disabled={isSubmittingAdd}
                  className="w-full h-14 bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold text-base mt-2 rounded-xl flex items-center justify-center transition-all hover:shadow-md"
                >
                  {isSubmittingAdd ? (
                    <Loader2 className="h-5 w-5 animate-spin text-[#6F4E37]" />
                  ) : (
                    "Publish Character"
                  )}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Grid Container */}
      <div className="bg-white rounded-3xl shadow-[0_4px_30px_rgb(0,0,0,0.015)] p-6 md:p-10 min-h-[350px] flex items-center justify-center border border-gray-50">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-10 w-full">
            <Loader2 className="h-10 w-10 text-[#6F4E37] animate-spin mb-4" />
            <p className="text-gray-400 font-medium animate-pulse text-sm">Loading characters...</p>
          </div>
        ) : characters.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center w-full">
            <div className="w-16 h-16 bg-[#6F4E37]/5 rounded-full flex items-center justify-center mb-4">
              <Smile className="h-8 w-8 text-[#6F4E37]/45" />
            </div>
            <h3 className="font-bold text-[#6F4E37] text-lg mb-1">No Characters Found</h3>
            <p className="text-gray-400 text-sm max-w-sm mb-6 font-medium">Create dynamic task characters to engage dashboard and mobile users.</p>
            <Button 
              onClick={() => setIsAddModalOpen(true)}
              className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold px-6 h-11 rounded-lg transition-all"
            >
              Create Character
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 w-full h-full align-top items-start">
            {characters.map((char) => {
              const activeStage = cardStages[char._id] || "create";
              
              // Get active image url based on chosen stage
              let activeImagePath = char.createTaskImage;
              if (activeStage === "done") activeImagePath = char.markAsDoneImage;
              if (activeStage === "tomorrow") activeImagePath = char.setTomorrowTaskImage;
              
              const activeImageUrl = getImageUrl(activeImagePath);

              return (
                <div 
                  key={char._id} 
                  className={`group flex flex-col items-center p-5 rounded-2xl border ${
                    char.isDefault 
                      ? "border-[#fcd978] bg-[#FDFBF7]/40 shadow-[0_4px_25px_rgba(111,78,55,0.04)]" 
                      : "border-gray-100"
                  } bg-gradient-to-b from-white to-[#FDFDFD] hover:to-[#FDFBF7] hover:shadow-[0_12px_30px_rgba(111,78,55,0.06)] hover:border-[#fcd978]/30 transition-all duration-300 relative w-full`}
                >
                  {/* Default Badge */}
                  {char.isDefault && (
                    <span className="absolute top-3 left-3 bg-[#6F4E37] text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm z-10">
                      Default
                    </span>
                  )}
                  {/* Large Primary Preview Container */}
                  <div className="h-32 w-32 relative flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:scale-105 bg-transparent shrink-0 mb-4 rounded-xl">
                    {activeImageUrl ? (
                      <img
                        src={activeImageUrl}
                        alt={`${char.name}-${activeStage}`}
                        className="w-full h-full object-contain filter drop-shadow-[0_3px_6px_rgba(0,0,0,0.04)]"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          const fallback = e.currentTarget.parentElement?.querySelector(".fallback-icon");
                          if (fallback) fallback.classList.remove("hidden");
                        }}
                      />
                    ) : null}
                    <div className={`fallback-icon ${activeImageUrl ? "hidden" : ""} flex items-center justify-center w-full h-full bg-gray-50 rounded-xl`}>
                      <ImageIcon className="w-10 h-10 text-[#6F4E37]/30" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Character Name */}
                  <h3 className="font-bold text-[#6F4E37] text-base whitespace-nowrap text-center truncate max-w-full px-1 tracking-tight mb-1">
                    {char.name}
                  </h3>

                  {/* Character Description */}
                  <p className="text-xs text-gray-500 text-center line-clamp-2 max-w-full px-2 mb-3 min-h-[32px]" title={char.description}>
                    {char.description}
                  </p>

                  {/* Stage Switcher Controls (Thumbnails) */}
                  <div className="flex justify-between items-center gap-2.5 w-full bg-gray-50/70 p-2 rounded-xl border border-gray-100/50 mb-4">
                    {/* Stage: Create */}
                    <button 
                      onClick={() => handleStageSelect(char._id, "create")}
                      className={`flex-1 flex flex-col items-center gap-1.5 p-1 rounded-lg transition-all ${
                        activeStage === "create" ? "bg-white shadow-sm ring-1 ring-[#fcd978]" : "hover:bg-white/40"
                      }`}
                    >
                      <div className="w-6 h-6 rounded-md overflow-hidden bg-white/70 relative border border-gray-100 flex items-center justify-center">
                        <img src={getImageUrl(char.createTaskImage) || ""} alt="" className="w-full h-full object-contain" />
                      </div>
                      <span className="text-[9px] font-bold text-gray-500 tracking-tight">Create</span>
                    </button>

                    {/* Stage: Done */}
                    <button 
                      onClick={() => handleStageSelect(char._id, "done")}
                      className={`flex-1 flex flex-col items-center gap-1.5 p-1 rounded-lg transition-all ${
                        activeStage === "done" ? "bg-white shadow-sm ring-1 ring-[#fcd978]" : "hover:bg-white/40"
                      }`}
                    >
                      <div className="w-6 h-6 rounded-md overflow-hidden bg-white/70 relative border border-gray-100 flex items-center justify-center">
                        <img src={getImageUrl(char.markAsDoneImage) || ""} alt="" className="w-full h-full object-contain" />
                      </div>
                      <span className="text-[9px] font-bold text-gray-500 tracking-tight">Done</span>
                    </button>

                    {/* Stage: Tomorrow */}
                    <button 
                      onClick={() => handleStageSelect(char._id, "tomorrow")}
                      className={`flex-1 flex flex-col items-center gap-1.5 p-1 rounded-lg transition-all ${
                        activeStage === "tomorrow" ? "bg-white shadow-sm ring-1 ring-[#fcd978]" : "hover:bg-white/40"
                      }`}
                    >
                      <div className="w-6 h-6 rounded-md overflow-hidden bg-white/70 relative border border-gray-100 flex items-center justify-center">
                        <img src={getImageUrl(char.setTomorrowTaskImage) || ""} alt="" className="w-full h-full object-contain" />
                      </div>
                      <span className="text-[9px] font-bold text-gray-500 tracking-tight">Tomorrow</span>
                    </button>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 mt-auto w-full justify-center">
                    <Button 
                      onClick={() => handleOpenEdit(char)}
                      className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold h-8 text-xs rounded-lg px-4 flex items-center gap-1 shadow-sm transition-all hover:scale-[1.02]"
                    >
                      <Edit2 className="h-3 w-3" />
                      Edit
                    </Button>
                    
                    <DeleteModal
                      itemId={char._id}
                      action={handleDeleteCharacter}
                      triggerBtn={
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 h-8 w-8 rounded-lg shrink-0 border border-gray-100 bg-white shadow-sm transition-all hover:scale-[1.02]"
                          title="Delete Character"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      }
                      title="Delete Character"
                      description={`Are you sure you want to permanently delete the character "${char.name}"? This action cannot be undone.`}
                      actionBtnText="Delete"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit Character Dialog Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent hideClose className="p-0 border-0 rounded-2xl w-[90vw] max-w-[750px] bg-white shadow-2xl overflow-visible">
          {/* Custom Close Button */}
          <button 
            onClick={() => {
              setIsEditModalOpen(false);
              setEditCharacterName("");
              setEditCharacterDescription("");
              setEditCreateTaskFile(null);
              setEditMarkAsDoneFile(null);
              setEditSetTomorrowFile(null);
              setEditCreateTaskPreview(null);
              setEditMarkAsDonePreview(null);
              setEditSetTomorrowPreview(null);
              setSelectedCharacter(null);
              setEditIsDefault(false);
            }}
            className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center text-[#EF4444] shadow-md hover:bg-gray-50 z-50 transition-colors font-bold"
          >
            ✕
          </button>
          
          <div className="p-8 pb-10 pt-12">
            <DialogTitle className="text-[28px] font-bold text-[#6F4E37] mb-6">Edit Character</DialogTitle>
            
            <div className="flex flex-col gap-6">
              <div>
                <label className="block font-bold text-gray-800 mb-2">Character Name</label>
                <input 
                  type="text" 
                  value={editCharacterName}
                  onChange={(e) => setEditCharacterName(e.target.value)}
                  placeholder="Type Name Here..."
                  className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 font-semibold text-gray-700"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-800 mb-2">Description</label>
                <textarea 
                  value={editCharacterDescription}
                  onChange={(e) => setEditCharacterDescription(e.target.value)}
                  placeholder="Type Description Here..."
                  rows={3}
                  className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 font-semibold text-gray-700 resize-none"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-800 mb-3">Upload New Stages (Optional)</label>
                
                {/* Grid showing 3 upload columns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Create Task Image */}
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-bold text-[#6F4E37]/80 text-center">1. Create Task Stage</span>
                    <div 
                      onClick={() => editCreateTaskInputRef.current?.click()}
                      className="border-2 border-dashed border-[#6F4E37]/20 hover:border-[#6F4E37]/50 rounded-2xl h-36 flex flex-col items-center justify-center cursor-pointer hover:bg-[#6F4E37]/5 transition-all relative overflow-hidden bg-gray-50/30 group/upload"
                    >
                      {editCreateTaskPreview ? (
                        <div className="relative w-full h-full flex items-center justify-center p-2 bg-[#FDFBF7]">
                          <img src={editCreateTaskPreview} alt="Preview" className="max-h-full max-w-full object-contain rounded-lg filter drop-shadow-sm" />
                          <div className="absolute inset-0 bg-[#6F4E37]/45 opacity-0 group-hover/upload:opacity-100 flex items-center justify-center transition-opacity duration-200">
                            <span className="bg-white text-[#6F4E37] text-[10px] font-bold px-2.5 py-1.5 rounded-full shadow-md">
                              Replace
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center p-4 text-center">
                          <Upload className="h-5 w-5 text-[#6F4E37]/60 mb-1.5" />
                          <span className="text-xs font-bold text-gray-500">Upload Image</span>
                        </div>
                      )}
                    </div>
                    <input 
                      type="file" 
                      ref={editCreateTaskInputRef} 
                      className="hidden" 
                      accept="image/*" 
                      onChange={(e) => handleFileChange(e, setEditCreateTaskFile, setEditCreateTaskPreview)} 
                    />
                  </div>

                  {/* Mark As Done Image */}
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-bold text-[#6F4E37]/80 text-center">2. Mark As Done Stage</span>
                    <div 
                      onClick={() => editMarkAsDoneInputRef.current?.click()}
                      className="border-2 border-dashed border-[#6F4E37]/20 hover:border-[#6F4E37]/50 rounded-2xl h-36 flex flex-col items-center justify-center cursor-pointer hover:bg-[#6F4E37]/5 transition-all relative overflow-hidden bg-gray-50/30 group/upload"
                    >
                      {editMarkAsDonePreview ? (
                        <div className="relative w-full h-full flex items-center justify-center p-2 bg-[#FDFBF7]">
                          <img src={editMarkAsDonePreview} alt="Preview" className="max-h-full max-w-full object-contain rounded-lg filter drop-shadow-sm" />
                          <div className="absolute inset-0 bg-[#6F4E37]/45 opacity-0 group-hover/upload:opacity-100 flex items-center justify-center transition-opacity duration-200">
                            <span className="bg-white text-[#6F4E37] text-[10px] font-bold px-2.5 py-1.5 rounded-full shadow-md">
                              Replace
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center p-4 text-center">
                          <Upload className="h-5 w-5 text-[#6F4E37]/60 mb-1.5" />
                          <span className="text-xs font-bold text-gray-500">Upload Image</span>
                        </div>
                      )}
                    </div>
                    <input 
                      type="file" 
                      ref={editMarkAsDoneInputRef} 
                      className="hidden" 
                      accept="image/*" 
                      onChange={(e) => handleFileChange(e, setEditMarkAsDoneFile, setEditMarkAsDonePreview)} 
                    />
                  </div>

                  {/* Tomorrow Task Image */}
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-bold text-[#6F4E37]/80 text-center">3. Tomorrow Stage</span>
                    <div 
                      onClick={() => editSetTomorrowInputRef.current?.click()}
                      className="border-2 border-dashed border-[#6F4E37]/20 hover:border-[#6F4E37]/50 rounded-2xl h-36 flex flex-col items-center justify-center cursor-pointer hover:bg-[#6F4E37]/5 transition-all relative overflow-hidden bg-gray-50/30 group/upload"
                    >
                      {editSetTomorrowPreview ? (
                        <div className="relative w-full h-full flex items-center justify-center p-2 bg-[#FDFBF7]">
                          <img src={editSetTomorrowPreview} alt="Preview" className="max-h-full max-w-full object-contain rounded-lg filter drop-shadow-sm" />
                          <div className="absolute inset-0 bg-[#6F4E37]/45 opacity-0 group-hover/upload:opacity-100 flex items-center justify-center transition-opacity duration-200">
                            <span className="bg-white text-[#6F4E37] text-[10px] font-bold px-2.5 py-1.5 rounded-full shadow-md">
                              Replace
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center p-4 text-center">
                          <Upload className="h-5 w-5 text-[#6F4E37]/60 mb-1.5" />
                          <span className="text-xs font-bold text-gray-500">Upload Image</span>
                        </div>
                      )}
                    </div>
                    <input 
                      type="file" 
                      ref={editSetTomorrowInputRef} 
                      className="hidden" 
                      accept="image/*" 
                      onChange={(e) => handleFileChange(e, setEditSetTomorrowFile, setEditSetTomorrowPreview)} 
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 bg-gray-50 border border-gray-100 p-4 rounded-xl cursor-pointer hover:bg-gray-100/50 transition-colors mt-2">
                <Checkbox 
                  id="editIsDefault" 
                  checked={editIsDefault} 
                  onCheckedChange={(checked) => setEditIsDefault(!!checked)} 
                  className="border-[#6F4E37]/30 data-[state=checked]:bg-[#6F4E37] data-[state=checked]:border-[#6F4E37] h-4 w-4 rounded"
                />
                <div className="grid gap-1.5 leading-none">
                  <label
                    htmlFor="editIsDefault"
                    className="text-sm font-bold text-gray-800 cursor-pointer select-none"
                  >
                    Set as Default Character
                  </label>
                  <p className="text-[11px] text-gray-400 font-medium leading-normal">
                    Only one default character can exist. Enabling this will unset the previous default.
                  </p>
                </div>
              </div>

              <Button 
                onClick={handleEditCharacterSubmit}
                disabled={isSubmittingEdit}
                className="w-full h-14 bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold text-base mt-2 rounded-xl flex items-center justify-center transition-all hover:shadow-md"
              >
                {isSubmittingEdit ? (
                  <Loader2 className="h-5 w-5 animate-spin text-[#6F4E37]" />
                ) : (
                  "Save Changes"
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}
