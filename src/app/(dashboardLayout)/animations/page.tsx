"use client";

import React, { useState, useEffect, useRef } from "react";
import { PlusCircle, Upload, Sparkles, Trash2, Edit2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import DeleteModal from "@/components/modals/DeleteModal";
import { myFetch } from "@/utils/myFetch";
import { config } from "@/config/env-config";
import { toast } from "react-hot-toast";

interface IAnimation {
  _id: string;
  name: string;
  description: string;
  file: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function AnimationManagementPage() {
  const [animations, setAnimations] = useState<IAnimation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Add Animation States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [animationName, setAnimationName] = useState("");
  const [animationDescription, setAnimationDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDefault, setIsDefault] = useState(false);
  const [isSubmittingAdd, setIsSubmittingAdd] = useState(false);
  const addFileInputRef = useRef<HTMLInputElement>(null);

  // Edit Animation States
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedAnimation, setSelectedAnimation] = useState<IAnimation | null>(null);
  const [editAnimationName, setEditAnimationName] = useState("");
  const [editAnimationDescription, setEditAnimationDescription] = useState("");
  const [editSelectedFile, setEditSelectedFile] = useState<File | null>(null);
  const [editPreviewUrl, setEditPreviewUrl] = useState<string | null>(null);
  const [editIsDefault, setEditIsDefault] = useState(false);
  const [isSubmittingEdit, setIsSubmittingEdit] = useState(false);
  const editFileInputRef = useRef<HTMLInputElement>(null);

  // Fetch Animations
  const fetchAnimations = async () => {
    setIsLoading(true);
    try {
      const res = await myFetch("/animation", { cache: "no-store" });
      if (res.success) {
        // Handle both raw array data and nested backend pagination objects
        const list = Array.isArray(res.data) 
          ? res.data 
          : res.data?.animations || [];
        setAnimations(list);
      } else {
        toast.error(res.message || "Failed to load animations");
      }
    } catch (err) {
      console.error("Error loading animations:", err);
      toast.error("Error connecting to server");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnimations();
  }, []);

  // Handle File Change with GIF Validation
  const validateAndSetFile = (file: File, isEdit: boolean) => {
    if (file.type !== "image/gif") {
      toast.error("Only GIF files (.gif) are allowed for animations");
      return;
    }
    
    if (isEdit) {
      setEditSelectedFile(file);
      setEditPreviewUrl(URL.createObjectURL(file));
    } else {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleAddFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) validateAndSetFile(file, false);
  };

  const handleEditFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) validateAndSetFile(file, true);
  };

  // Submit Add Animation
  const handleAddAnimationSubmit = async () => {
    if (!animationName.trim()) {
      toast.error("Please enter an animation name");
      return;
    }
    if (!animationDescription.trim()) {
      toast.error("Please enter an animation description");
      return;
    }
    if (!selectedFile) {
      toast.error("Please select a GIF animation file");
      return;
    }

    setIsSubmittingAdd(true);
    toast.loading("Uploading animation...", { id: "add-animation" });

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("data", JSON.stringify({ 
        name: animationName.trim(),
        description: animationDescription.trim(),
        isDefault 
      }));

      const res = await myFetch("/animation/create", {
        method: "POST",
        body: formData,
      });

      if (res.success) {
        toast.success("Animation uploaded successfully", { id: "add-animation" });
        setAnimationName("");
        setAnimationDescription("");
        setSelectedFile(null);
        setPreviewUrl(null);
        setIsDefault(false);
        setIsAddModalOpen(false);
        fetchAnimations();
      } else {
        toast.error(res.message || "Failed to upload animation", { id: "add-animation" });
      }
    } catch (err) {
      console.error("Error uploading animation:", err);
      toast.error("Failed to upload animation", { id: "add-animation" });
    } finally {
      setIsSubmittingAdd(false);
    }
  };

  // Open Edit Dialog
  const handleOpenEdit = (animation: IAnimation) => {
    setSelectedAnimation(animation);
    setEditAnimationName(animation.name);
    setEditAnimationDescription(animation.description || "");
    setEditIsDefault(animation.isDefault || false);
    setEditSelectedFile(null);
    if (animation.file) {
      const url = animation.file.startsWith("http")
        ? animation.file
        : `${config.serverURL}${animation.file}`;
      setEditPreviewUrl(url);
    } else {
      setEditPreviewUrl(null);
    }
    setIsEditModalOpen(true);
  };

  // Submit Edit Animation
  const handleEditAnimationSubmit = async () => {
    if (!selectedAnimation) return;
    if (!editAnimationName.trim()) {
      toast.error("Please enter an animation name");
      return;
    }
    if (!editAnimationDescription.trim()) {
      toast.error("Please enter an animation description");
      return;
    }

    setIsSubmittingEdit(true);
    toast.loading("Saving changes...", { id: "edit-animation" });

    try {
      const formData = new FormData();
      if (editSelectedFile) {
        formData.append("file", editSelectedFile);
      }
      formData.append("data", JSON.stringify({ 
        name: editAnimationName.trim(),
        description: editAnimationDescription.trim(),
        isDefault: editIsDefault
      }));

      const res = await myFetch(`/animation/${selectedAnimation._id}`, {
        method: "PATCH",
        body: formData,
      });

      if (res.success) {
        toast.success("Animation updated successfully", { id: "edit-animation" });
        setEditAnimationName("");
        setEditAnimationDescription("");
        setEditSelectedFile(null);
        setEditPreviewUrl(null);
        setSelectedAnimation(null);
        setEditIsDefault(false);
        setIsEditModalOpen(false);
        fetchAnimations();
      } else {
        toast.error(res.message || "Failed to update animation", { id: "edit-animation" });
      }
    } catch (err) {
      console.error("Error updating animation:", err);
      toast.error("Failed to update animation", { id: "edit-animation" });
    } finally {
      setIsSubmittingEdit(false);
    }
  };

  // Handle Delete Animation
  const handleDeleteAnimation = async (id: string) => {
    toast.loading("Deleting animation...", { id: "delete-animation" });
    try {
      const res = await myFetch(`/animation/${id}`, {
        method: "DELETE",
      });

      if (res.success) {
        toast.success("Animation deleted successfully", { id: "delete-animation" });
        fetchAnimations();
      } else {
        toast.error(res.message || "Failed to delete animation", { id: "delete-animation" });
      }
    } catch (err) {
      console.error("Error deleting animation:", err);
      toast.error("Failed to delete animation", { id: "delete-animation" });
    }
  };

  // Resolve Animation GIF URL
  const getAnimationUrl = (filePath: string) => {
    if (!filePath) return null;
    if (filePath.startsWith("http")) return filePath;
    return `${config.serverURL}${filePath}`;
  };

  return (
    <div className="flex flex-col w-full h-full animate-fadeIn pb-10">
      
      {/* Header Area */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-xl font-bold text-[#6F4E37]">All Animations</h2>
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold px-6 gap-2 h-11 rounded-lg transition-all duration-300 hover:shadow-md">
              <PlusCircle className="h-5 w-5" />
              Add New Animation
            </Button>
          </DialogTrigger>
          <DialogContent hideClose className="p-0 border-0 rounded-2xl w-[90vw] max-w-[600px] bg-white shadow-2xl overflow-visible">
            {/* Custom Close Button */}
            <button 
              onClick={() => {
                setIsAddModalOpen(false);
                setAnimationName("");
                setAnimationDescription("");
                setSelectedFile(null);
                setPreviewUrl(null);
                setIsDefault(false);
              }}
              className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center text-[#EF4444] shadow-md hover:bg-gray-50 z-50 transition-colors font-bold"
            >
              ✕
            </button>
            
            <div className="p-8 pb-10 pt-12">
              <DialogTitle className="text-[28px] font-bold text-[#6F4E37] mb-8">Add Animation</DialogTitle>
              
              <div className="flex flex-col gap-6">
                <div>
                  <label className="block font-bold text-gray-800 mb-2">Upload GIF Animation</label>
                  <div 
                    onClick={() => addFileInputRef.current?.click()}
                    className="border-2 border-dashed border-[#6F4E37]/20 hover:border-[#6F4E37]/50 rounded-2xl h-44 flex flex-col items-center justify-center cursor-pointer hover:bg-[#6F4E37]/5 transition-all relative overflow-hidden bg-gray-50/30 group/upload"
                  >
                    {previewUrl ? (
                      <div className="relative w-full h-full flex items-center justify-center p-2 bg-[#FDFBF7]">
                        <img src={previewUrl} alt="Preview" className="max-h-full max-w-full object-contain filter drop-shadow-sm rounded-lg" />
                        <div className="absolute inset-0 bg-[#6F4E37]/45 opacity-0 group-hover/upload:opacity-100 flex items-center justify-center transition-opacity duration-200">
                          <span className="bg-white text-[#6F4E37] text-xs font-bold px-4 py-2 rounded-full shadow-md flex items-center gap-1.5 transition-transform duration-200 hover:scale-105">
                            <Upload className="w-3.5 h-3.5" />
                            Change GIF
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center p-6 text-center">
                        <div className="w-14 h-14 bg-gradient-to-br from-[#fcd978] to-[#f5c64d] rounded-2xl flex items-center justify-center text-[#6F4E37] mb-3 shadow-md group-hover/upload:scale-105 transition-transform duration-300">
                          <Upload className="h-6 w-6" />
                        </div>
                        <span className="text-[#6F4E37] font-bold text-sm">Drag & Drop or Click to Upload</span>
                        <span className="text-xs text-gray-400 mt-1.5 font-medium">Supports GIF animations only (Max 10MB)</span>
                      </div>
                    )}
                  </div>
                  <input 
                    type="file" 
                    ref={addFileInputRef} 
                    className="hidden" 
                    accept="image/gif" 
                    onChange={handleAddFileChange} 
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-2">Animation Name</label>
                  <input 
                    type="text" 
                    value={animationName}
                    onChange={(e) => setAnimationName(e.target.value)}
                    placeholder="Type Here..."
                    className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 font-semibold text-gray-700"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-2">Description</label>
                  <textarea 
                    value={animationDescription}
                    onChange={(e) => setAnimationDescription(e.target.value)}
                    placeholder="Type description here..."
                    rows={3}
                    className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 font-semibold text-gray-700 resize-none"
                  />
                </div>

                <div className="flex items-center space-x-3 bg-gray-50 border border-gray-100 p-4 rounded-xl cursor-pointer hover:bg-gray-100/50 transition-colors">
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
                      Set as Default Animation
                    </label>
                    <p className="text-[11px] text-gray-400 font-medium leading-normal">
                      Only one default animation can exist. Enabling this will unset the previous default.
                    </p>
                  </div>
                </div>

                <Button 
                  onClick={handleAddAnimationSubmit}
                  disabled={isSubmittingAdd}
                  className="w-full h-14 bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold text-base mt-2 rounded-xl flex items-center justify-center transition-all hover:shadow-md"
                >
                  {isSubmittingAdd ? (
                    <Loader2 className="h-5 w-5 animate-spin text-[#6F4E37]" />
                  ) : (
                    "Publish"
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
            <p className="text-gray-400 font-medium animate-pulse text-sm">Loading animations...</p>
          </div>
        ) : animations.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center w-full">
            <div className="w-16 h-16 bg-[#6F4E37]/5 rounded-full flex items-center justify-center mb-4">
              <Sparkles className="h-8 w-8 text-[#6F4E37]/45" />
            </div>
            <h3 className="font-bold text-[#6F4E37] text-lg mb-1">No Animations Found</h3>
            <p className="text-gray-400 text-sm max-w-sm mb-6 font-medium">Add dynamic GIF animations to display in the user application.</p>
            <Button 
              onClick={() => setIsAddModalOpen(true)}
              className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold px-6 h-11 rounded-lg transition-all"
            >
              Create Animation
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 w-full h-full align-top items-start">
            {animations.map((animation) => {
              const fileUrl = getAnimationUrl(animation.file);
              return (
                <div 
                  key={animation._id} 
                  className={`group flex flex-col items-center gap-3.5 p-5 rounded-2xl border ${
                    animation.isDefault 
                      ? "border-[#fcd978] bg-[#FDFBF7]/40 shadow-[0_4px_25px_rgba(111,78,55,0.04)]" 
                      : "border-gray-100/70"
                  } hover:border-[#fcd978]/30 bg-gradient-to-b from-white to-[#FDFDFD] hover:to-[#FDFBF7] hover:shadow-[0_8px_30px_rgba(111,78,55,0.06)] transition-all duration-300 relative w-full`}
                >
                  {/* Default Badge */}
                  {animation.isDefault && (
                    <span className="absolute top-3 left-3 bg-[#6F4E37] text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm z-10">
                      Default
                    </span>
                  )}
                  {/* GIF Preview Container */}
                  <div className="h-24 w-24 relative flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:scale-110 bg-transparent shrink-0">
                    {fileUrl ? (
                      <img
                        src={fileUrl}
                        alt={animation.name}
                        className="w-full h-full object-contain filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.05)] rounded-lg"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          const fallback = e.currentTarget.parentElement?.querySelector(".fallback-icon");
                          if (fallback) fallback.classList.remove("hidden");
                        }}
                      />
                    ) : null}
                    <div className={`fallback-icon ${fileUrl ? "hidden" : ""} flex items-center justify-center w-full h-full`}>
                      <Sparkles className="w-14 h-14 text-[#6F4E37]/80" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Animation Name */}
                  <h3 className="font-bold text-[#6F4E37] text-[15px] whitespace-nowrap text-center truncate max-w-full px-1 tracking-tight" title={animation.name}>
                    {animation.name}
                  </h3>

                  {/* Animation Description */}
                  <p className="text-xs text-gray-500 text-center line-clamp-2 max-w-full px-2 mt-1 min-h-[32px]" title={animation.description}>
                    {animation.description}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 mt-1.5 w-full justify-center">
                    <Button 
                      onClick={() => handleOpenEdit(animation)}
                      className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold h-8 text-xs rounded-lg px-3 flex items-center gap-1 shadow-sm transition-all hover:scale-[1.02]"
                    >
                      <Edit2 className="h-3 w-3" />
                      Edit
                    </Button>
                    
                    <DeleteModal
                      itemId={animation._id}
                      action={handleDeleteAnimation}
                      triggerBtn={
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 h-8 w-8 rounded-lg shrink-0 border border-gray-100 bg-white shadow-sm transition-all hover:scale-[1.02]"
                          title="Delete Animation"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      }
                      title="Delete Animation"
                      description={`Are you sure you want to permanently delete the animation "${animation.name}"? This action cannot be undone.`}
                      actionBtnText="Delete"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit Animation Dialog Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent hideClose className="p-0 border-0 rounded-2xl w-[90vw] max-w-[600px] bg-white shadow-2xl overflow-visible">
          {/* Custom Close Button */}
          <button 
              onClick={() => {
                setIsEditModalOpen(false);
                setEditAnimationName("");
                setEditAnimationDescription("");
                setEditSelectedFile(null);
                setEditPreviewUrl(null);
                setSelectedAnimation(null);
                setEditIsDefault(false);
              }}
            className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center text-[#EF4444] shadow-md hover:bg-gray-50 z-50 transition-colors font-bold"
          >
            ✕
          </button>
          
          <div className="p-8 pb-10 pt-12">
            <DialogTitle className="text-[28px] font-bold text-[#6F4E37] mb-8">Edit Animation</DialogTitle>
            
            <div className="flex flex-col gap-6">
              <div>
                <label className="block font-bold text-gray-800 mb-2">Upload New GIF (Optional)</label>
                <div 
                  onClick={() => editFileInputRef.current?.click()}
                  className="border-2 border-dashed border-[#6F4E37]/20 hover:border-[#6F4E37]/50 rounded-2xl h-44 flex flex-col items-center justify-center cursor-pointer hover:bg-[#6F4E37]/5 transition-all relative overflow-hidden bg-gray-50/30 group/upload"
                >
                  {editPreviewUrl ? (
                    <div className="relative w-full h-full flex items-center justify-center p-2 bg-[#FDFBF7]">
                      <img src={editPreviewUrl} alt="Preview" className="max-h-full max-w-full object-contain filter drop-shadow-sm rounded-lg" />
                      <div className="absolute inset-0 bg-[#6F4E37]/45 opacity-0 group-hover/upload:opacity-100 flex items-center justify-center transition-opacity duration-200">
                        <span className="bg-white text-[#6F4E37] text-xs font-bold px-4 py-2 rounded-full shadow-md flex items-center gap-1.5 transition-transform duration-200 hover:scale-105">
                          <Upload className="w-3.5 h-3.5" />
                          Change GIF
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#fcd978] to-[#f5c64d] rounded-2xl flex items-center justify-center text-[#6F4E37] mb-3 shadow-md group-hover/upload:scale-105 transition-transform duration-300">
                        <Upload className="h-6 w-6" />
                      </div>
                      <span className="text-[#6F4E37] font-bold text-sm">Drag & Drop or Click to Upload</span>
                      <span className="text-xs text-gray-400 mt-1.5 font-medium">Supports GIF animations only (Max 10MB)</span>
                    </div>
                  )}
                </div>
                <input 
                  type="file" 
                  ref={editFileInputRef} 
                  className="hidden" 
                  accept="image/gif" 
                  onChange={handleEditFileChange} 
                />
              </div>

              <div>
                <label className="block font-bold text-gray-800 mb-2">Animation Name</label>
                <input 
                  type="text" 
                  value={editAnimationName}
                  onChange={(e) => setEditAnimationName(e.target.value)}
                  placeholder="Type Here..."
                  className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 font-semibold text-gray-700"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-800 mb-2">Description</label>
                <textarea 
                  value={editAnimationDescription}
                  onChange={(e) => setEditAnimationDescription(e.target.value)}
                  placeholder="Type description here..."
                  rows={3}
                  className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 font-semibold text-gray-700 resize-none"
                />
              </div>

              <div className="flex items-center space-x-3 bg-gray-50 border border-gray-100 p-4 rounded-xl cursor-pointer hover:bg-gray-100/50 transition-colors">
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
                    Set as Default Animation
                  </label>
                  <p className="text-[11px] text-gray-400 font-medium leading-normal">
                    Only one default animation can exist. Enabling this will unset the previous default.
                  </p>
                </div>
              </div>

              <Button 
                onClick={handleEditAnimationSubmit}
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
