"use client";

import React, { useState, useEffect } from "react";
import { Crown, MinusCircle, Pen, PlusCircle, Trash2, Loader2, CheckCircle2, DollarSign, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import toast from "react-hot-toast";
import { myFetch } from "@/utils/myFetch";

export default function SubscriptionManagementPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const [meta, setMeta] = useState<any>({
    activeSubscriptions: 0,
    expiredSubscriptions: 0,
    failedSubscriptions: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dialog state
  const [isOpen, setIsOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<any | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState<"1 month" | "3 months" | "6 months" | "1 year">("1 month");
  const [paymentType, setPaymentType] = useState<"Monthly" | "Yearly">("Monthly");
  const [appleProductId, setAppleProductId] = useState("");
  const [googleProductId, setGoogleProductId] = useState("");
  const [features, setFeatures] = useState<string[]>([""]);

  // Fetch plans and subscription meta metrics from backend
  const loadPlans = async () => {
    try {
      const res = await myFetch("/plan", { cache: "no-store" });
      if (res.success && res.data) {
        setPlans(res.data.plans || []);
        setMeta(res.data.meta || {
          activeSubscriptions: 0,
          expiredSubscriptions: 0,
          failedSubscriptions: 0,
        });
      } else {
        toast.error(res.message || "Failed to load subscription plans.");
      }
    } catch (err) {
      toast.error("Failed to connect to subscription services.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPlans();
  }, []);

  // Form feature benefits array helpers
  const addFeature = () => {
    setFeatures([...features, ""]);
  };

  const removeFeature = (index: number) => {
    if (features.length === 1) {
      setFeatures([""]);
      return;
    }
    const newFeatures = [...features];
    newFeatures.splice(index, 1);
    setFeatures(newFeatures);
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...features];
    newFeatures[index] = value;
    setFeatures(newFeatures);
  };

  // Open Dialog for Plan creation
  const handleOpenCreate = () => {
    setEditingPlan(null);
    setTitle("");
    setDescription("");
    setPrice("");
    setDuration("1 month");
    setPaymentType("Monthly");
    setAppleProductId("");
    setGoogleProductId("");
    setFeatures([""]);
    setIsOpen(true);
  };

  // Open Dialog for Plan editing
  const handleOpenEdit = (plan: any) => {
    setEditingPlan(plan);
    setTitle(plan.title || "");
    setDescription(plan.description || "");
    setPrice(plan.price?.toString() || "");
    setDuration(plan.duration || "1 month");
    setPaymentType(plan.paymentType || "Monthly");
    setAppleProductId(plan.appleProductId || "");
    setGoogleProductId(plan.googleProductId || "");
    setFeatures(plan.features && plan.features.length > 0 ? plan.features : [""]);
    setIsOpen(true);
  };

  // Submit Plan payload to backend
  const handleSubmitPlan = async () => {
    if (!title.trim() || !description.trim() || !price) {
      toast.error("Please fill in all required fields (Title, Description, Price).");
      return;
    }

    const parsedPrice = Number(price);
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      toast.error("Price must be a valid positive number.");
      return;
    }

    const filteredFeatures = features.map((f) => f.trim()).filter((f) => f !== "");
    if (filteredFeatures.length === 0) {
      toast.error("Please provide at least one plan benefit feature.");
      return;
    }

    const payload = {
      title: title.trim(),
      description: description.trim(),
      price: parsedPrice,
      duration,
      paymentType,
      appleProductId: appleProductId.trim() || undefined,
      googleProductId: googleProductId.trim() || undefined,
      features: filteredFeatures,
    };

    setIsSubmitting(true);
    try {
      let res;
      if (editingPlan) {
        res = await myFetch(`/plan/${editingPlan._id}`, {
          method: "PATCH",
          body: payload,
        });
      } else {
        res = await myFetch("/plan", {
          method: "POST",
          body: payload,
        });
      }

      if (res.success) {
        toast.success(editingPlan ? "Plan updated successfully!" : "Plan created successfully!");
        setIsOpen(false);
        loadPlans();
      } else {
        toast.error(res.message || "Failed to save subscription package details.");
      }
    } catch (err) {
      toast.error("An unexpected error occurred during submission.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete subscription plan
  const handleDeletePlan = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this subscription plan? It will be archived and hidden.")) {
      return;
    }

    try {
      const res = await myFetch(`/plan/${id}`, {
        method: "DELETE",
      });

      if (res.success) {
        toast.success("Subscription plan deleted successfully!");
        loadPlans();
      } else {
        toast.error(res.message || "Failed to delete plan.");
      }
    } catch (err) {
      toast.error("An error occurred during deletion.");
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col w-full h-full pb-10 gap-8 animate-pulse">
        <div className="flex justify-end w-full">
          <div className="h-11 w-40 bg-gray-200 rounded-lg"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {[1, 2].map((i) => (
            <div key={i} className="bg-gray-100 rounded-2xl h-[420px] w-full border border-gray-200"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full h-full animate-fadeIn pb-10">
      
      {/* Action Header Area */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="text-2xl font-bold text-[#6F4E37]">Subscription Packages</h3>
          <p className="text-gray-400 text-sm mt-1">Manage mobile application subscription plans and bundle contents</p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <Button 
            onClick={handleOpenCreate}
            className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-black font-semibold px-6 gap-2 h-11 shadow-sm rounded-lg"
          >
            <PlusCircle className="h-5 w-5" />
            Add New Plan
          </Button>

          {/* Add & Edit Modal Dialog */}
          <DialogContent hideClose className="p-0 border-0 rounded-2xl w-[90vw] max-w-[500px] bg-white shadow-xl max-h-[90vh] overflow-y-auto no-scrollbar">
            <button 
              onClick={() => setIsOpen(false)}
              disabled={isSubmitting}
              className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center text-[#EF4444] shadow-sm hover:bg-gray-50 z-50 transition-colors disabled:opacity-50"
            >
              ✕
            </button>

            <div className="p-8 pb-10 pt-12">
              <h3 className="text-[24px] font-bold text-[#6F4E37] mb-6">
                {editingPlan ? "Edit Subscription Plan" : "Create Subscription Plan"}
              </h3>
              
              <div className="flex flex-col gap-5">
                {/* Title */}
                <div>
                  <label className="block font-bold text-gray-800 mb-2 text-[14px]">Plan Title <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    placeholder="Enter Package Title (e.g. Premium Bundle)"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 font-medium text-gray-700 bg-[#FAF9F6] disabled:opacity-60"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block font-bold text-gray-800 mb-2 text-[14px]">Description <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    placeholder="Plan Tagline (e.g. Unlock everything in the app)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 font-medium text-gray-700 bg-[#FAF9F6] disabled:opacity-60"
                  />
                </div>

                {/* Price Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-gray-800 mb-2 text-[14px]">Price ($) <span className="text-red-500">*</span></label>
                    <input 
                      type="number" 
                      placeholder="e.g. 19.99"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      disabled={isSubmitting}
                      className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 font-medium text-gray-700 bg-[#FAF9F6] disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-800 mb-2 text-[14px]">Payment Type <span className="text-red-500">*</span></label>
                    <select
                      value={paymentType}
                      onChange={(e: any) => setPaymentType(e.target.value)}
                      disabled={isSubmitting}
                      className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] text-gray-700 bg-[#FAF9F6] font-medium disabled:opacity-60"
                    >
                      <option value="Monthly">Monthly</option>
                      <option value="Yearly">Yearly</option>
                    </select>
                  </div>
                </div>

                {/* Duration select */}
                <div>
                  <label className="block font-bold text-gray-800 mb-2 text-[14px]">Duration <span className="text-red-500">*</span></label>
                  <select
                    value={duration}
                    onChange={(e: any) => setDuration(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] text-gray-700 bg-[#FAF9F6] font-medium disabled:opacity-60"
                  >
                    <option value="1 month">1 month</option>
                    <option value="3 months">3 months</option>
                    <option value="6 months">6 months</option>
                    <option value="1 year">1 year</option>
                  </select>
                </div>

                {/* Mobile Product IDs */}
                <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4 mt-1">
                  <div>
                    <label className="block font-bold text-gray-800 mb-2 text-[12px] flex items-center gap-1">
                      <Smartphone className="h-3 w-3 text-gray-400" /> Apple Product ID
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. bundle_premium"
                      value={appleProductId}
                      onChange={(e) => setAppleProductId(e.target.value)}
                      disabled={isSubmitting}
                      className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 text-xs font-medium text-gray-700 bg-[#FAF9F6] disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-800 mb-2 text-[12px] flex items-center gap-1">
                      <Smartphone className="h-3 w-3 text-gray-400" /> Google Product ID
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. google_bundle"
                      value={googleProductId}
                      onChange={(e) => setGoogleProductId(e.target.value)}
                      disabled={isSubmitting}
                      className="w-full border border-gray-200 rounded-xl h-12 px-4 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 text-xs font-medium text-gray-700 bg-[#FAF9F6] disabled:opacity-60"
                    />
                  </div>
                </div>

                {/* Benefit Features List */}
                <div className="mt-2 border-t border-gray-100 pt-4">
                  <h4 className="text-[16px] font-bold text-[#6F4E37] mb-3">Plan Benefit Features</h4>
                  
                  <div className="flex flex-col gap-3">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <span className="text-gray-400 font-bold text-sm">{index + 1}.</span>
                        <div className="relative flex-1">
                          <input 
                            type="text" 
                            placeholder="Enter benefit feature (e.g. Access premium lessons)"
                            value={feature}
                            onChange={(e) => handleFeatureChange(index, e.target.value)}
                            disabled={isSubmitting}
                            className="w-full border border-gray-200 rounded-xl h-12 pl-4 pr-12 outline-none focus:ring-1 focus:ring-[#fcd978] placeholder:text-gray-400 font-medium text-gray-700 bg-[#FAF9F6] disabled:opacity-60"
                          />
                          {index === features.length - 1 ? (
                            <button 
                              type="button"
                              onClick={addFeature} 
                              disabled={isSubmitting}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6F4E37] hover:text-[#6F4E37]/80 disabled:opacity-50"
                            >
                              <PlusCircle className="h-5 w-5" />
                            </button>
                          ) : (
                            <button 
                              type="button"
                              onClick={() => removeFeature(index)} 
                              disabled={isSubmitting}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#EF4444] hover:text-[#EF4444]/80 disabled:opacity-50"
                            >
                              <MinusCircle className="h-5 w-5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions Button */}
                <Button 
                  onClick={handleSubmitPlan}
                  disabled={isSubmitting}
                  className="w-full h-14 bg-[#fcd978] hover:bg-[#fcd978]/90 text-black font-bold text-base mt-4 rounded-xl shadow-sm flex items-center justify-center gap-2 disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Saving Package Details
                    </>
                  ) : (
                    editingPlan ? "Update Plan" : "Create Plan"
                  )}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Empty State */}
      {plans.length === 0 ? (
        <div className="flex flex-col items-center justify-center bg-white border border-[#F3EDE2] rounded-3xl p-16 text-center max-w-[600px] mx-auto mt-10 shadow-sm animate-fadeIn">
          <span className="text-6xl mb-6">📦</span>
          <h3 className="text-2xl font-bold text-[#6F4E37] mb-2">No Active Packages Found</h3>
          <p className="text-gray-400 max-w-[340px] leading-relaxed mb-8">
            Create subscription plans so your mobile application users can purchase premium subscriptions.
          </p>
          <Button 
            onClick={handleOpenCreate}
            className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-black font-semibold h-12 px-8 rounded-full"
          >
            Create Your First Plan
          </Button>
        </div>
      ) : (
        /* Package Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full mt-4">
          {plans.map((plan) => (
            <div 
              key={plan._id}
              className="relative w-full bg-white rounded-3xl border-[2px] border-[#F3EDE2] hover:border-[#fcd978] transition-all hover:shadow-[0_8px_30px_rgb(111,78,55,0.04)] p-8 pt-10 flex flex-col items-center h-full group"
            >
              {/* Crown Icon Emblem */}
              <div className="h-16 w-16 bg-[#FCFBF8] border-2 border-[#F3EDE2] rounded-full flex items-center justify-center text-4xl shadow-sm mb-6 group-hover:scale-110 transition-transform">
                👑
              </div>

              {/* Title & Tagline */}
              <h4 className="text-[22px] font-black text-[#333333] mb-2 text-center">{plan.title}</h4>
              <p className="text-gray-400 text-sm text-center mb-6 leading-relaxed min-h-[40px] max-w-[260px]">
                {plan.description}
              </p>

              {/* Dynamic Price Badges */}
              <div className="w-full bg-[#FCFBF8] border border-[#F3EDE2] rounded-2xl py-4 px-6 flex items-center justify-between mb-6 shadow-[0_2px_10px_rgb(0,0,0,0.01)]">
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Price</span>
                  <span className="text-2xl font-black text-[#6F4E37]">${plan.price}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Duration</span>
                  <span className="text-[13px] font-bold text-gray-700 bg-white border border-gray-100 rounded-lg px-2 py-0.5 mt-0.5">
                    {plan.duration}
                  </span>
                </div>
              </div>

              {/* Mobile app synchronies labels */}
              {(plan.appleProductId || plan.googleProductId) && (
                <div className="flex flex-col gap-1.5 w-full bg-gray-50 border border-gray-100 rounded-xl p-3 mb-6">
                  {plan.appleProductId && (
                    <div className="flex items-center justify-between text-[11px] text-gray-500">
                      <span className="font-semibold flex items-center gap-1">🍏 iOS ID</span>
                      <span className="font-mono text-gray-400 bg-white px-1.5 py-0.5 rounded border border-gray-200/50">{plan.appleProductId}</span>
                    </div>
                  )}
                  {plan.googleProductId && (
                    <div className="flex items-center justify-between text-[11px] text-gray-500">
                      <span className="font-semibold flex items-center gap-1">🤖 Google ID</span>
                      <span className="font-mono text-gray-400 bg-white px-1.5 py-0.5 rounded border border-gray-200/50">{plan.googleProductId}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Divider */}
              <div className="h-[1px] bg-gray-100 w-full mb-6"></div>

              {/* Features List */}
              <div className="flex-1 w-full flex flex-col gap-3.5 mb-8">
                {plan.features?.map((feat: string, index: number) => (
                  <div key={index} className="flex items-start gap-2.5 text-[14px] text-gray-600">
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#6F4E37] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Card Actions Menu */}
              <div className="flex w-full gap-3 border-t border-gray-100 pt-6">
                <Button 
                  onClick={() => handleOpenEdit(plan)}
                  className="flex-1 bg-[#FCFBF8] border border-[#F3EDE2] text-[#6F4E37] hover:bg-[#fcd978]/10 font-bold h-11 px-4 gap-2 rounded-xl"
                >
                  <Pen className="h-4 w-4" />
                  Edit Plan
                </Button>
                <Button 
                  onClick={() => handleDeletePlan(plan._id)}
                  variant="outline"
                  className="border-red-100 text-red-500 hover:bg-red-50/50 hover:text-red-600 font-bold h-11 w-12 flex items-center justify-center p-0 rounded-xl"
                  title="Delete Package"
                >
                  <Trash2 className="h-4.5 w-4.5" />
                </Button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
