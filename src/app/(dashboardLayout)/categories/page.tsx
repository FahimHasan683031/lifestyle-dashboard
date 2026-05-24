"use client";

import React, { useState, useEffect, useRef } from "react";
import { PlusCircle, Upload, Dumbbell, Trash2, Edit2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import DeleteModal from "@/components/modals/DeleteModal";
import { myFetch } from "@/utils/myFetch";
import { config } from "@/config/env-config";
import { toast } from "react-hot-toast";

interface ICategory {
  _id: string;
  name: string;
  image: string;
  isActive: boolean;
}

export default function CategoryManagementPage() {
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Add Category States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isSubmittingAdd, setIsSubmittingAdd] = useState(false);
  const addFileInputRef = useRef<HTMLInputElement>(null);

  // Edit Category States
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ICategory | null>(null);
  const [editCategoryName, setEditCategoryName] = useState("");
  const [editSelectedFile, setEditSelectedFile] = useState<File | null>(null);
  const [editPreviewUrl, setEditPreviewUrl] = useState<string | null>(null);
  const [isSubmittingEdit, setIsSubmittingEdit] = useState(false);
  const editFileInputRef = useRef<HTMLInputElement>(null);

  // Fetch Categories with cache: "no-store" to bypass Next.js server actions caching
  const fetchCategories = async () => {
    setIsLoading(true);
    try {
      const res = await myFetch("/category", { cache: "no-store" });
      if (res.success && res.data?.categories) {
        setCategories(res.data.categories);
      } else {
        toast.error(res.message || "Failed to load categories");
      }
    } catch (err) {
      console.error("Error loading categories:", err);
      toast.error("Error connecting to server");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Handle Add File Selection
  const handleAddFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  // Handle Add Category Submission
  const handleAddCategorySubmit = async () => {
    if (!categoryName.trim()) {
      toast.error("Please enter a category name");
      return;
    }
    if (!selectedFile) {
      toast.error("Please select an icon file");
      return;
    }

    setIsSubmittingAdd(true);
    toast.loading("Creating category...", { id: "add-category" });

    try {
      const formData = new FormData();
      formData.append("image", selectedFile);
      formData.append("data", JSON.stringify({ name: categoryName.trim() }));

      const res = await myFetch("/category/create", {
        method: "POST",
        body: formData,
      });

      if (res.success) {
        toast.success("Category created successfully", { id: "add-category" });
        setCategoryName("");
        setSelectedFile(null);
        setPreviewUrl(null);
        setIsAddModalOpen(false);
        fetchCategories();
      } else {
        toast.error(res.message || "Failed to create category", { id: "add-category" });
      }
    } catch (err) {
      console.error("Error creating category:", err);
      toast.error("Failed to create category", { id: "add-category" });
    } finally {
      setIsSubmittingAdd(false);
    }
  };

  // Open Edit Modal and Pre-populate Fields
  const handleOpenEdit = (category: ICategory) => {
    setSelectedCategory(category);
    setEditCategoryName(category.name);
    setEditSelectedFile(null);
    if (category.image) {
      const url = category.image.startsWith("http")
        ? category.image
        : `${config.serverURL}${category.image}`;
      setEditPreviewUrl(url);
    } else {
      setEditPreviewUrl(null);
    }
    setIsEditModalOpen(true);
  };

  // Handle Edit File Selection
  const handleEditFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setEditSelectedFile(file);
      setEditPreviewUrl(URL.createObjectURL(file));
    }
  };

  // Handle Edit Category Submission
  const handleEditCategorySubmit = async () => {
    if (!selectedCategory) return;
    if (!editCategoryName.trim()) {
      toast.error("Please enter a category name");
      return;
    }

    setIsSubmittingEdit(true);
    toast.loading("Updating category...", { id: "edit-category" });

    try {
      const formData = new FormData();
      if (editSelectedFile) {
        formData.append("image", editSelectedFile);
      }
      formData.append("data", JSON.stringify({ name: editCategoryName.trim() }));

      const res = await myFetch(`/category/${selectedCategory._id}`, {
        method: "PATCH",
        body: formData,
      });

      if (res.success) {
        toast.success("Category updated successfully", { id: "edit-category" });
        setEditCategoryName("");
        setEditSelectedFile(null);
        setEditPreviewUrl(null);
        setSelectedCategory(null);
        setIsEditModalOpen(false);
        fetchCategories();
      } else {
        toast.error(res.message || "Failed to update category", { id: "edit-category" });
      }
    } catch (err) {
      console.error("Error updating category:", err);
      toast.error("Failed to update category", { id: "edit-category" });
    } finally {
      setIsSubmittingEdit(false);
    }
  };

  // Handle Category Deletion
  const handleDeleteCategory = async (id: string) => {
    toast.loading("Deleting category...", { id: "delete-category" });
    try {
      const res = await myFetch(`/category/${id}`, {
        method: "DELETE",
      });

      if (res.success) {
        toast.success("Category deleted successfully", { id: "delete-category" });
        fetchCategories();
      } else {
        toast.error(res.message || "Failed to delete category", { id: "delete-category" });
      }
    } catch (err) {
      console.error("Error deleting category:", err);
      toast.error("Failed to delete category", { id: "delete-category" });
    }
  };

  // Resolve Category Image URL helper
  const getCategoryIconUrl = (imagePath: string) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http")) return imagePath;
    return `${config.serverURL}${imagePath}`;
  };

  return (
    <div className="flex flex-col w-full h-full animate-fadeIn pb-10">
      
      {/* Header Area */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-xl font-bold text-[#6F4E37]">All Category</h2>
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold px-6 gap-2 h-11 rounded-lg transition-all duration-300 hover:shadow-md">
              <PlusCircle className="h-5 w-5" />
              Add New Category
            </Button>
          </DialogTrigger>
          <DialogContent hideClose className="p-0 border-0 rounded-2xl w-[90vw] max-w-[600px] bg-white shadow-2xl overflow-visible">
            {/* Custom Close Button overlapping top border */}
            <button 
              onClick={() => {
                setIsAddModalOpen(false);
                setCategoryName("");
                setSelectedFile(null);
                setPreviewUrl(null);
              }}
              className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center text-[#EF4444] shadow-md hover:bg-gray-50 z-50 transition-colors font-bold"
            >
              ✕
            </button>
            
            <div className="p-8 pb-10 pt-12">
              <h3 className="text-[28px] font-bold text-[#6F4E37] mb-8">Add Category</h3>
              
              <div className="flex flex-col gap-6">
                <div>
                  <label className="block font-bold text-gray-800 mb-2">Upload Icon</label>
                  <div 
                    onClick={() => addFileInputRef.current?.click()}
                    className="border-2 border-dashed border-[#6F4E37]/20 hover:border-[#6F4E37]/50 rounded-2xl h-40 flex flex-col items-center justify-center cursor-pointer hover:bg-[#6F4E37]/5 transition-all relative overflow-hidden bg-gray-50/30 group/upload"
                  >
                    {previewUrl ? (
                      <div className="relative w-full h-full flex items-center justify-center p-2">
                        <img src={previewUrl} alt="Preview" className="max-h-full max-w-full object-contain filter drop-shadow-sm rounded-lg" />
                        <div className="absolute inset-0 bg-[#6F4E37]/45 opacity-0 group-hover/upload:opacity-100 flex items-center justify-center transition-opacity duration-200">
                          <span className="bg-white text-[#6F4E37] text-xs font-bold px-4 py-2 rounded-full shadow-md flex items-center gap-1.5 transition-transform duration-200 hover:scale-105">
                            <Upload className="w-3.5 h-3.5" />
                            Change Icon
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center p-6 text-center">
                        <div className="w-14 h-14 bg-gradient-to-br from-[#fcd978] to-[#f5c64d] rounded-2xl flex items-center justify-center text-[#6F4E37] mb-3 shadow-md group-hover/upload:scale-105 transition-transform duration-300">
                          <Upload className="h-6 w-6" />
                        </div>
                        <span className="text-[#6F4E37] font-bold text-sm">Drag & Drop or Click to Upload</span>
                        <span className="text-xs text-gray-400 mt-1.5 font-medium">Supports PNG, JPG, JPEG (Max 10MB)</span>
                      </div>
                    )}
                  </div>
                  <input 
                    type="file" 
                    ref={addFileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleAddFileChange} 
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-2">Category Name</label>
                  <input 
                    type="text" 
                    value={categoryName}
                    onChange={(e) => setCategoryName(e.target.value)}
                    placeholder="Type Here..."
                    className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 font-semibold text-gray-700"
                  />
                </div>

                <Button 
                  onClick={handleAddCategorySubmit}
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

      {/* Grid Area housed in a white rounded container */}
      <div className="bg-white rounded-3xl shadow-[0_4px_30px_rgb(0,0,0,0.015)] p-6 md:p-10 min-h-[350px] flex items-center justify-center border border-gray-50">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-10 w-full">
            <Loader2 className="h-10 w-10 text-[#6F4E37] animate-spin mb-4" />
            <p className="text-gray-400 font-medium animate-pulse text-sm">Loading categories...</p>
          </div>
        ) : categories.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center w-full">
            <div className="w-16 h-16 bg-[#6F4E37]/5 rounded-full flex items-center justify-center mb-4">
              <Dumbbell className="h-8 w-8 text-[#6F4E37]/45" />
            </div>
            <h3 className="font-bold text-[#6F4E37] text-lg mb-1">No Categories Found</h3>
            <p className="text-gray-400 text-sm max-w-sm mb-6 font-medium">Start by adding your first dynamic category to build out the dashboard experience.</p>
            <Button 
              onClick={() => setIsAddModalOpen(true)}
              className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold px-6 h-11 rounded-lg transition-all"
            >
              Create Category
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 w-full h-full align-top items-start">
            {categories.map((category) => {
              const iconUrl = getCategoryIconUrl(category.image);
              return (
                <div 
                  key={category._id} 
                  className="group flex flex-col items-center gap-3.5 p-5 rounded-2xl border border-gray-100/70 hover:border-[#fcd978]/30 bg-gradient-to-b from-white to-[#FDFDFD] hover:to-[#FDFBF7] hover:shadow-[0_8px_30px_rgba(111,78,55,0.06)] transition-all duration-300 relative w-full"
                >
                  {/* Expanded Transparent Category Icon Container - w-24 h-24 to balance perfectly with the card space */}
                  <div className="h-24 w-24 relative flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:scale-110 bg-transparent shrink-0">
                    {iconUrl ? (
                      <img
                        src={iconUrl}
                        alt={category.name}
                        className="w-full h-full object-contain filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.05)] transition-transform duration-300 group-hover:rotate-3"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          const fallback = e.currentTarget.parentElement?.querySelector(".fallback-icon");
                          if (fallback) fallback.classList.remove("hidden");
                        }}
                      />
                    ) : null}
                    <div className={`fallback-icon ${iconUrl ? "hidden" : ""} flex items-center justify-center w-full h-full`}>
                      <Dumbbell className="w-16 h-16 text-[#6F4E37]/80" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Category Name */}
                  <h3 className="font-bold text-[#6F4E37] text-[15px] whitespace-nowrap text-center truncate max-w-full px-1 tracking-tight">
                    {category.name}
                  </h3>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 mt-1.5 w-full justify-center">
                    <Button 
                      onClick={() => handleOpenEdit(category)}
                      className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold h-8 text-xs rounded-lg px-3 flex items-center gap-1 shadow-sm transition-all hover:scale-[1.02]"
                    >
                      <Edit2 className="h-3 w-3" />
                      Edit
                    </Button>
                    
                    <DeleteModal
                      itemId={category._id}
                      action={handleDeleteCategory}
                      triggerBtn={
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 h-8 w-8 rounded-lg shrink-0 border border-gray-100 bg-white shadow-sm transition-all hover:scale-[1.02]"
                          title="Delete Category"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      }
                      title="Delete Category"
                      description={`Are you absolutely sure you want to permanently delete the category "${category.name}"? This action cannot be undone.`}
                      actionBtnText="Delete"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit Category Dialog Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent hideClose className="p-0 border-0 rounded-2xl w-[90vw] max-w-[600px] bg-white shadow-2xl overflow-visible">
          {/* Custom Close Button overlapping top border */}
          <button 
            onClick={() => {
              setIsEditModalOpen(false);
              setEditCategoryName("");
              setEditSelectedFile(null);
              setEditPreviewUrl(null);
              setSelectedCategory(null);
            }}
            className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center text-[#EF4444] shadow-md hover:bg-gray-50 z-50 transition-colors font-bold"
          >
            ✕
          </button>
          
          <div className="p-8 pb-10 pt-12">
            <h3 className="text-[28px] font-bold text-[#6F4E37] mb-8">Edit Category</h3>
            
            <div className="flex flex-col gap-6">
              <div>
                <label className="block font-bold text-gray-800 mb-2">Upload New Icon (Optional)</label>
                <div 
                  onClick={() => editFileInputRef.current?.click()}
                  className="border-2 border-dashed border-[#6F4E37]/20 hover:border-[#6F4E37]/50 rounded-2xl h-40 flex flex-col items-center justify-center cursor-pointer hover:bg-[#6F4E37]/5 transition-all relative overflow-hidden bg-gray-50/30 group/upload"
                >
                  {editPreviewUrl ? (
                    <div className="relative w-full h-full flex items-center justify-center p-2">
                      <img src={editPreviewUrl} alt="Preview" className="max-h-full max-w-full object-contain filter drop-shadow-sm rounded-lg" />
                      <div className="absolute inset-0 bg-[#6F4E37]/45 opacity-0 group-hover/upload:opacity-100 flex items-center justify-center transition-opacity duration-200">
                        <span className="bg-white text-[#6F4E37] text-xs font-bold px-4 py-2 rounded-full shadow-md flex items-center gap-1.5 transition-transform duration-200 hover:scale-105">
                          <Upload className="w-3.5 h-3.5" />
                          Change Icon
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#fcd978] to-[#f5c64d] rounded-2xl flex items-center justify-center text-[#6F4E37] mb-3 shadow-md group-hover/upload:scale-105 transition-transform duration-300">
                        <Upload className="h-6 w-6" />
                      </div>
                      <span className="text-[#6F4E37] font-bold text-sm">Drag & Drop or Click to Upload</span>
                      <span className="text-xs text-gray-400 mt-1.5 font-medium">Supports PNG, JPG, JPEG (Max 10MB)</span>
                    </div>
                  )}
                </div>
                <input 
                  type="file" 
                  ref={editFileInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleEditFileChange} 
                />
              </div>

              <div>
                <label className="block font-bold text-gray-800 mb-2">Category Name</label>
                <input 
                  type="text" 
                  value={editCategoryName}
                  onChange={(e) => setEditCategoryName(e.target.value)}
                  placeholder="Type Here..."
                  className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 font-semibold text-gray-700"
                />
              </div>

              <Button 
                onClick={handleEditCategorySubmit}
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
