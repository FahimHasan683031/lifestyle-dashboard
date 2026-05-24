"use client";

import { useRef, useState, useEffect } from "react";
import { Camera, Mail, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import Image from "next/image";
import { myFetch } from "@/utils/myFetch";
import { config } from "@/config/env-config";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"personal" | "password">("personal");
  
  // Loading & submission states
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Saved/display profile values
  const [savedFirstName, setSavedFirstName] = useState("");
  const [savedLastName, setSavedLastName] = useState("");
  const [email, setEmail] = useState("");
  
  // Interactive editing states
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  
  // Default SVG Normal Avatar Fallback matched with theme aesthetics
  const defaultAvatar = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='12' fill='%23F3EDE2'/%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z' fill='%236F4E37'/%3E%3C/svg%3E";

  // Avatar states
  const [avatarUrl, setAvatarUrl] = useState(defaultAvatar);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  // Hidden File Input Trigger
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Password States
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Password visibility triggers
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Helper to resolve server image paths
  const resolveAvatarUrl = (url: string) => {
    if (!url) return defaultAvatar;
    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }
    return `${config.serverURL}${url}`;
  };

  // Fetch admin profile on mount
  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await myFetch("/user/me", { cache: "no-store" });
        if (res.success && res.data) {
          const user = res.data;
          const nameParts = (user.fullName || "").trim().split(/\s+/);
          const first = nameParts[0] || "";
          const last = nameParts.slice(1).join(" ") || "";

          setSavedFirstName(first);
          setSavedLastName(last);
          setFirstName(first);
          setLastName(last);
          setEmail(user.email || "");
          
          if (user.image) {
            setAvatarUrl(resolveAvatarUrl(user.image));
          }
        } else {
          toast.error(res.message || "Failed to load profile details.");
        }
      } catch (err) {
        toast.error("An error occurred while loading profile.");
      } finally {
        setIsLoading(false);
      }
    }
    loadProfile();
  }, []);

  // Trigger hidden file dialog
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  // Preview chosen avatar image locally
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const url = URL.createObjectURL(file);
      setAvatarUrl(url);
      toast.success("Profile picture updated in preview!");
    }
  };

  // Update Personal Info API integration
  const handleUpdateProfile = async () => {
    if (!firstName.trim()) {
      toast.error("First name is required.");
      return;
    }

    setIsSubmitting(true);
    try {
      const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
      const formData = new FormData();
      formData.append("data", JSON.stringify({ fullName }));
      
      if (avatarFile) {
        formData.append("image", avatarFile);
      }

      const res = await myFetch("/user/profile", {
        method: "PATCH",
        body: formData,
      });

      if (res.success) {
        setSavedFirstName(firstName);
        setSavedLastName(lastName);
        setAvatarFile(null);
        if (res.data?.image) {
          setAvatarUrl(resolveAvatarUrl(res.data.image));
        }
        toast.success("Personal information updated successfully!");
        
        // Reload page so navbar elements receive the updated details
        window.location.reload();
      } else {
        toast.error(res.message || "Failed to update profile information.");
      }
    } catch (err) {
      toast.error("An unexpected error occurred during update.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Update Password API integration
  const handleUpdatePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill in all password fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await myFetch("/auth/change-password", {
        method: "POST",
        body: {
          currentPassword,
          newPassword,
          confirmPassword,
        },
      });

      if (res.success) {
        toast.success("Password changed successfully!");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        toast.error(res.message || "Failed to change password.");
      }
    } catch (err) {
      toast.error("An unexpected error occurred during update.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    toast.dismiss();
    if (activeTab === "personal") {
      setFirstName(savedFirstName);
      setLastName(savedLastName);
      setAvatarFile(null);
      // Re-fetch or reset avatar preview to stored image
      window.location.reload();
    } else {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6 w-full h-full pb-10">
        <div>
          <div className="h-9 w-48 bg-gray-200 rounded-lg animate-pulse"></div>
          <div className="h-4 w-72 bg-gray-100 rounded-md mt-2 animate-pulse"></div>
        </div>
        <div className="w-full bg-white rounded-2xl p-8 shadow-[0_4px_30px_rgb(0,0,0,0.02)] border-0 flex flex-col gap-8">
          <div className="w-full bg-[#FCFBF8] border border-[#F3EDE2] rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 animate-pulse">
            <div className="h-24 w-24 bg-gray-200 rounded-full shrink-0"></div>
            <div className="flex flex-col gap-2 mt-2 w-full">
              <div className="h-6 w-48 bg-gray-200 rounded-md"></div>
              <div className="h-4 w-24 bg-gray-100 rounded-md"></div>
              <div className="h-4 w-64 bg-gray-100 rounded-md mt-3"></div>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="h-11 w-44 bg-gray-200 rounded-full animate-pulse"></div>
            <div className="h-11 w-40 bg-gray-200 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full h-full animate-fadeIn pb-10">
      
      {/* Title Header */}
      <div>
        <h2 className="text-[28px] font-bold text-[#6F4E37]">Admin Profile</h2>
        <p className="text-gray-500 text-sm mt-1">Manage your account settings and preferences</p>
      </div>

      {/* Main Container Card */}
      <div className="w-full bg-white rounded-2xl p-8 shadow-[0_4px_30px_rgb(0,0,0,0.02)] border-0 flex flex-col gap-8">
        
        {/* Profile Card Header Info */}
        <div className="w-full bg-[#FCFBF8] border border-[#F3EDE2] rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {/* Avatar Container */}
          <div className="relative h-24 w-24 shrink-0">
            <div className="h-full w-full rounded-full overflow-hidden relative bg-gray-200 border-2 border-white shadow-sm">
              <Image 
                src={avatarUrl} 
                alt="Profile Avatar" 
                fill 
                sizes="96px"
                className="object-cover"
                priority
              />
            </div>
            {/* Hidden Input File */}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleAvatarChange} 
              accept="image/*" 
              className="hidden" 
            />
            {/* Camera Overlay Icon */}
            <button 
              onClick={handleAvatarClick}
              disabled={isSubmitting}
              className="absolute bottom-0 right-0 h-8 w-8 bg-[#E5DEC9] border-2 border-white hover:bg-[#d5cbb1] disabled:opacity-50 rounded-full flex items-center justify-center cursor-pointer transition-colors shadow-sm"
              title="Upload photo"
            >
              <Camera className="h-4 w-4 text-[#6F4E37]" />
            </button>
          </div>

          {/* Admin Details */}
          <div className="flex flex-col text-center sm:text-left gap-1 mt-1 w-full">
            <h3 className="text-xl font-bold text-[#333333]">{savedFirstName} {savedLastName}</h3>
            <p className="text-gray-400 text-sm font-medium">Administrator</p>
            
            {/* Contact Details */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mt-3 text-gray-500 text-sm">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <Mail className="h-4 w-4 text-[#6F4E37]/75" />
                <span>{email || "admin@lifestyle.com"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Capsule Tab Buttons */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => setActiveTab("personal")}
            className={`font-semibold px-6 py-2.5 rounded-full text-[15px] transition-all ${
              activeTab === "personal"
                ? "bg-[#fcd978] text-black border border-transparent shadow-sm"
                : "bg-white border border-[#D5CBB4] text-[#6F4E37] hover:bg-gray-50"
            }`}
          >
            Personal Information
          </button>
          <button
            onClick={() => setActiveTab("password")}
            className={`font-semibold px-6 py-2.5 rounded-full text-[15px] transition-all ${
              activeTab === "password"
                ? "bg-[#fcd978] text-black border border-transparent shadow-sm"
                : "bg-white border border-[#D5CBB4] text-[#6F4E37] hover:bg-gray-50"
            }`}
          >
            Change Password
          </button>
        </div>

        {/* Divider line */}
        <div className="h-[1px] bg-gray-100 w-full"></div>

        {/* Tab Forms Content */}
        {activeTab === "personal" ? (
          /* Personal Information Tab */
          <div className="flex flex-col gap-6 animate-fadeIn">
            <div>
              <h4 className="text-lg font-bold text-[#333333]">Personal Information</h4>
              <p className="text-gray-400 text-sm mt-0.5">Update Your Personal Details And Information</p>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-2">
              <div className="flex flex-col gap-2">
                <label className="text-[15px] font-bold text-[#333333]">First Name</label>
                <input 
                  type="text" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  disabled={isSubmitting}
                  className="w-full border border-gray-200 rounded-xl h-[52px] px-4 outline-none focus:ring-1 focus:ring-[#fcd978] text-gray-700 bg-[#FAF9F6] placeholder:text-gray-400 font-medium disabled:opacity-60"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[15px] font-bold text-[#333333]">Last Name</label>
                <input 
                  type="text" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  disabled={isSubmitting}
                  className="w-full border border-gray-200 rounded-xl h-[52px] px-4 outline-none focus:ring-1 focus:ring-[#fcd978] text-gray-700 bg-[#FAF9F6] placeholder:text-gray-400 font-medium disabled:opacity-60"
                />
              </div>
            </div>

            {/* Form Actions Footer */}
            <div className="flex justify-end items-center gap-4 mt-6">
              <Button 
                onClick={handleCancel}
                disabled={isSubmitting}
                className="bg-[#EF4444] hover:bg-[#EF4444]/90 text-white font-bold text-[15px] h-12 w-[120px] rounded-lg shadow-sm transition-colors disabled:opacity-50"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleUpdateProfile}
                disabled={isSubmitting}
                className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-black font-bold text-[15px] h-12 w-[120px] rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving
                  </>
                ) : (
                  "update"
                )}
              </Button>
            </div>
          </div>
        ) : (
          /* Change Password Tab */
          <div className="flex flex-col gap-6 animate-fadeIn">
            <div>
              <h4 className="text-lg font-bold text-[#333333]">Change Password</h4>
              <p className="text-gray-400 text-sm mt-0.5">Update Your Account Password</p>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-2">
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-[15px] font-bold text-[#333333]">Current Password</label>
                <div className="relative w-full">
                  <input 
                    type={showCurrent ? "text" : "password"} 
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                    disabled={isSubmitting}
                    className="w-full border border-gray-200 rounded-xl h-[52px] pl-4 pr-12 outline-none focus:ring-1 focus:ring-[#fcd978] text-gray-700 bg-[#FAF9F6] placeholder:text-gray-400 font-medium disabled:opacity-60"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowCurrent(!showCurrent)}
                    disabled={isSubmitting}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
                  >
                    {showCurrent ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[15px] font-bold text-[#333333]">New Password</label>
                <div className="relative w-full">
                  <input 
                    type={showNew ? "text" : "password"} 
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    disabled={isSubmitting}
                    className="w-full border border-gray-200 rounded-xl h-[52px] pl-4 pr-12 outline-none focus:ring-1 focus:ring-[#fcd978] text-gray-700 bg-[#FAF9F6] placeholder:text-gray-400 font-medium disabled:opacity-60"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowNew(!showNew)}
                    disabled={isSubmitting}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
                  >
                    {showNew ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[15px] font-bold text-[#333333]">Confirm New Password</label>
                <div className="relative w-full">
                  <input 
                    type={showConfirm ? "text" : "password"} 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Enter confirm password"
                    disabled={isSubmitting}
                    className="w-full border border-gray-200 rounded-xl h-[52px] pl-4 pr-12 outline-none focus:ring-1 focus:ring-[#fcd978] text-gray-700 bg-[#FAF9F6] placeholder:text-gray-400 font-medium disabled:opacity-60"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowConfirm(!showConfirm)}
                    disabled={isSubmitting}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
                  >
                    {showConfirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Form Actions Footer */}
            <div className="flex justify-end items-center gap-4 mt-6">
              <Button 
                onClick={handleCancel}
                disabled={isSubmitting}
                className="bg-[#EF4444] hover:bg-[#EF4444]/90 text-white font-bold text-[15px] h-12 w-[120px] rounded-lg shadow-sm transition-colors disabled:opacity-50"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleUpdatePassword}
                disabled={isSubmitting}
                className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-black font-bold text-[15px] h-12 w-[120px] rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Updating
                  </>
                ) : (
                  "update"
                )}
              </Button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
