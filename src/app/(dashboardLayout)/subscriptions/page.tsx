"use client";

import React, { useState } from "react";
import { Crown, MinusCircle, Pen, PlusCircle, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export default function SubscriptionManagementPage() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  // State for dynamic benefits list in the modal
  const [benefits, setBenefits] = useState([""]);

  const addBenefit = () => {
    setBenefits([...benefits, ""]);
  };

  const removeBenefit = (index: number) => {
    const newBenefits = [...benefits];
    newBenefits.splice(index, 1);
    setBenefits(newBenefits);
  };

  const handleBenefitChange = (index: number, value: string) => {
    const newBenefits = [...benefits];
    newBenefits[index] = value;
    setBenefits(newBenefits);
  };

  return (
    <div className="flex flex-col w-full h-full animate-fadeIn pb-10">
      
      {/* Header Area */}
      <div className="flex justify-end mb-12">
        <Button className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-black font-semibold px-6 gap-2 h-11">
          <PlusCircle className="h-5 w-5" />
          Add New Plan
        </Button>
      </div>

      {/* Subscription Card Container */}
      <div className="flex justify-center w-full">
        <div className="relative w-full max-w-[600px] bg-white rounded-2xl border-[2px] border-[#fcd978] shadow-sm p-10 flex flex-col items-center">
          
          {/* Edit Button (Top Right in Card) */}
          <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
            <DialogTrigger asChild>
              <Button className="absolute top-6 right-6 bg-[#fcd978] hover:bg-[#fcd978]/90 text-black font-semibold h-10 px-4 gap-2 rounded-lg">
                <Pen className="h-4 w-4" />
                Edit Now
              </Button>
            </DialogTrigger>

            {/* Edit Modal */}
            <DialogContent hideClose className="p-0 border-0 rounded-2xl w-[90vw] max-w-[500px] bg-white shadow-xl max-h-[90vh] overflow-y-auto no-scrollbar">
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center text-[#EF4444] shadow-sm hover:bg-gray-50 z-50 transition-colors"
              >
                ✕
              </button>

              <div className="p-8 pb-10 pt-12">
                <h3 className="text-[24px] font-bold text-[#6F4E37] mb-6">Edit Subscription Plan</h3>
                
                <div className="flex flex-col gap-5">
                  <div>
                    <label className="block font-bold text-gray-800 mb-2">Price</label>
                    <input 
                      type="text" 
                      placeholder="Enter Price"
                      className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-800 mb-2">Body Text</label>
                    <input 
                      type="text" 
                      placeholder="Type Here..."
                      className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-800 mb-2">Upload Icon</label>
                    <div className="border border-gray-200 rounded-xl h-28 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
                      <div className="w-10 h-10 bg-[#6F4E37] rounded-full flex items-center justify-center text-white mb-2 shadow-sm">
                        <Upload className="h-4 w-4" />
                      </div>
                      <span className="text-[#6F4E37] font-bold text-xs">Upload</span>
                    </div>
                  </div>

                  <div className="mt-2">
                    <h4 className="text-xl font-bold text-[#6F4E37] mb-4">Benefit Limited</h4>
                    
                    <label className="block font-bold text-gray-800 mb-2">Benefit</label>
                    <div className="flex flex-col gap-3">
                      {benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-3">
                          {index > 0 && <span className="text-gray-400 font-bold">•</span>}
                          <div className="relative flex-1">
                            <input 
                              type="text" 
                              placeholder="Enter Benefit"
                              value={benefit}
                              onChange={(e) => handleBenefitChange(index, e.target.value)}
                              className={`w-full ${index === 0 ? 'border border-gray-200 rounded-xl bg-white' : 'border-0 bg-transparent'} h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400`}
                            />
                            {index === 0 ? (
                              <button onClick={addBenefit} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6F4E37] hover:text-[#6F4E37]/80">
                                <PlusCircle className="h-5 w-5" />
                              </button>
                            ) : (
                              <button onClick={() => removeBenefit(index)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6F4E37] hover:text-[#6F4E37]/80">
                                <MinusCircle className="h-5 w-5" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full h-14 bg-[#fcd978] hover:bg-[#fcd978]/90 text-black font-bold text-base mt-4 rounded-xl">
                    Update
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Card Content */}
          <div className="mt-4 mb-6">
            <span className="text-5xl">👑</span>
          </div>
          
          <h2 className="text-[32px] font-bold text-[#6F4E37] mb-4 text-center">Premium Bundle</h2>
          
          <p className="text-[#8F8F8F] text-center max-w-[280px] leading-relaxed mb-6">
            Unlock All Cosmetic With One Purchases!
          </p>

          <div className="flex items-center gap-2 mb-10">
            <div className="w-2 h-2 rounded-full bg-[#6F4E37]"></div>
            <p className="text-[#8F8F8F]">Unlock All Cosmetic With One</p>
          </div>

          <Button variant="outline" className="border-[#fcd978] text-[#6F4E37] hover:bg-[#fcd978]/10 font-bold rounded-full h-12 px-8 flex items-center gap-2">
            <Crown className="h-5 w-5" />
            Unlock Everything $200
          </Button>

        </div>
      </div>
    </div>
  );
}
