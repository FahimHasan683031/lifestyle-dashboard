"use client";

import React, { useState } from "react";
import { PlusCircle, Upload, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

const DUMMY_CATEGORIES = [
  { id: 1, name: "Exercise" },
  { id: 2, name: "Cleaning" },
  { id: 3, name: "Cooking" },
  { id: 4, name: "Self Care" },
  { id: 5, name: "Rest / Fun" },
  { id: 6, name: "Creative" },
  { id: 7, name: "Mental Wellness" },
  { id: 8, name: "Learning" },
  { id: 9, name: "Social" },
];

export default function CategoryManagementPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="flex flex-col w-full h-full animate-fadeIn pb-10">
      
      {/* Header Area */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-xl font-bold text-[#6F4E37]">All Category</h2>
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold px-6 gap-2 h-11 rounded-lg">
              <PlusCircle className="h-5 w-5" />
              Add New Categroy
            </Button>
          </DialogTrigger>
          {/* Custom Modal with hidden default close and custom top overlapping close button */}
          <DialogContent hideClose className="p-0 border-0 rounded-2xl w-[90vw] max-w-[600px] bg-white shadow-xl">
            {/* Custom Close Button overlapping top border */}
            <button 
              onClick={() => setIsAddModalOpen(false)}
              className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center text-[#EF4444] shadow-sm hover:bg-gray-50 z-50 transition-colors"
            >
              ✕
            </button>
            
            <div className="p-8 pb-10 pt-12">
              <h3 className="text-[28px] font-bold text-[#6F4E37] mb-8">Add Category</h3>
              
              <div className="flex flex-col gap-6">
                <div>
                  <label className="block font-bold text-gray-800 mb-2">Upload Icon</label>
                  <div className="border border-gray-200 rounded-xl h-32 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
                    <div className="w-12 h-12 bg-[#6F4E37] rounded-full flex items-center justify-center text-white mb-2 shadow-sm">
                      <Upload className="h-5 w-5" />
                    </div>
                    <span className="text-[#6F4E37] font-bold text-sm">Upload</span>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-2">Category Name</label>
                  <input 
                    type="text" 
                    placeholder="Type Here..."
                    className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400"
                  />
                </div>

                <Button className="w-full h-14 bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold text-base mt-2 rounded-xl">
                  Publish
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Grid Area housed in a white rounded container */}
      <div className="bg-white rounded-2xl shadow-[0_4px_30px_rgb(0,0,0,0.02)] p-6 md:p-8 overflow-x-auto no-scrollbar">
        <div className="flex flex-row justify-between items-center gap-4 min-w-[800px] w-full">
          {DUMMY_CATEGORIES.map((category) => (
            <div key={category.id} className="flex flex-col items-center gap-3">
              {/* Dumbbell Icon as placeholder */}
              <div className="h-16 w-16 relative flex items-center justify-center">
                <Dumbbell className="w-12 h-12 text-gray-800" strokeWidth={1.5} />
              </div>
              <h3 className="font-bold text-[#6F4E37] text-sm whitespace-nowrap text-center">{category.name}</h3>
              <Button className="w-full max-w-[80px] bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold h-7 text-xs rounded-md px-2">
                Edit Now
              </Button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
