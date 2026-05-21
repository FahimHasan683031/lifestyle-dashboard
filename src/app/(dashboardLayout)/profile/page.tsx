"use client";

import { useRef, useState } from "react";
import { Camera, Mail, Phone, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import Image from "next/image";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"personal" | "password">("personal");
  
  // Profile Information States (mockup starts with Sarah Anderson as saved, and Kamran Khan in active editing state)
  const [savedFirstName, setSavedFirstName] = useState("Sarah");
  const [savedLastName, setSavedLastName] = useState("Anderson");
  
  const [firstName, setFirstName] = useState("Kamran");
  const [lastName, setLastName] = useState("Khan");
  const [phoneNumber, setPhoneNumber] = useState("+1 (555) 123-4567");
  const [avatarUrl, setAvatarUrl] = useState(
    "https://images.unsplash.com/photo-1633332755192-727a05c4013d?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D"
  );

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

  // Trigger hidden file dialog
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  // Preview chosen avatar image locally
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarUrl(url);
      toast.success("Profile picture updated in preview!");
    }
  };

  const handleUpdateProfile = () => {
    setSavedFirstName(firstName);
    setSavedLastName(lastName);
    toast.success("Personal information updated successfully!");
  };

  const handleUpdatePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill in all password fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    toast.success("Password changed successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleCancel = () => {
    toast.dismiss();
    // Reset values to defaults
    if (activeTab === "personal") {
      setFirstName(savedFirstName);
      setLastName(savedLastName);
      setPhoneNumber("+1 (555) 123-4567");
    } else {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
  };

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
              className="absolute bottom-0 right-0 h-8 w-8 bg-[#E5DEC9] border-2 border-white hover:bg-[#d5cbb1] rounded-full flex items-center justify-center cursor-pointer transition-colors shadow-sm"
              title="Upload photo"
            >
              <Camera className="h-4 w-4 text-[#6F4E37]" />
            </button>
          </div>

          {/* Admin Details */}
          <div className="flex flex-col text-center sm:text-left gap-1 mt-1">
            <h3 className="text-xl font-bold text-[#333333]">{savedFirstName} {savedLastName}</h3>
            <p className="text-gray-400 text-sm font-medium">Administrator</p>
            
            {/* Contact Details */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mt-3 text-gray-500 text-sm">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <Mail className="h-4 w-4 text-[#6F4E37]/75" />
                <span>Sarah.Anderson@Company.Com</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <Phone className="h-4 w-4 text-[#6F4E37]/75" />
                <span>{phoneNumber}</span>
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
                  className="w-full border border-gray-200 rounded-xl h-[52px] px-4 outline-none focus:ring-1 focus:ring-[#fcd978] text-gray-700 bg-[#FAF9F6] placeholder:text-gray-400 font-medium"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[15px] font-bold text-[#333333]">Last Name</label>
                <input 
                  type="text" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  className="w-full border border-gray-200 rounded-xl h-[52px] px-4 outline-none focus:ring-1 focus:ring-[#fcd978] text-gray-700 bg-[#FAF9F6] placeholder:text-gray-400 font-medium"
                />
              </div>

              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-[15px] font-bold text-[#333333]">Phone Number</label>
                <input 
                  type="text" 
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Phone number"
                  className="w-full border border-gray-200 rounded-xl h-[52px] px-4 outline-none focus:ring-1 focus:ring-[#fcd978] text-gray-700 bg-[#FAF9F6] placeholder:text-gray-400 font-medium"
                />
              </div>
            </div>

            {/* Form Actions Footer */}
            <div className="flex justify-end items-center gap-4 mt-6">
              <Button 
                onClick={handleCancel}
                className="bg-[#EF4444] hover:bg-[#EF4444]/90 text-white font-bold text-[15px] h-12 w-[120px] rounded-lg shadow-sm transition-colors"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleUpdateProfile}
                className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-black font-bold text-[15px] h-12 w-[120px] rounded-lg shadow-sm transition-colors"
              >
                update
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
                    className="w-full border border-gray-200 rounded-xl h-[52px] pl-4 pr-12 outline-none focus:ring-1 focus:ring-[#fcd978] text-gray-700 bg-[#FAF9F6] placeholder:text-gray-400 font-medium"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowCurrent(!showCurrent)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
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
                    className="w-full border border-gray-200 rounded-xl h-[52px] pl-4 pr-12 outline-none focus:ring-1 focus:ring-[#fcd978] text-gray-700 bg-[#FAF9F6] placeholder:text-gray-400 font-medium"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowNew(!showNew)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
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
                    className="w-full border border-gray-200 rounded-xl h-[52px] pl-4 pr-12 outline-none focus:ring-1 focus:ring-[#fcd978] text-gray-700 bg-[#FAF9F6] placeholder:text-gray-400 font-medium"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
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
                className="bg-[#EF4444] hover:bg-[#EF4444]/90 text-white font-bold text-[15px] h-12 w-[120px] rounded-lg shadow-sm transition-colors"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleUpdatePassword}
                className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-black font-bold text-[15px] h-12 w-[120px] rounded-lg shadow-sm transition-colors"
              >
                update
              </Button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
