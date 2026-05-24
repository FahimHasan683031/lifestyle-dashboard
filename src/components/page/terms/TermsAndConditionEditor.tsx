"use client";

import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
import { useRef, useState, useEffect } from "react";
import { myFetch } from "@/utils/myFetch";
import { toast } from "react-hot-toast";
import { Loader2 } from "lucide-react";

// Dynamically import JoditEditor with SSR disabled
const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

const TermsAndConditionEditor = () => {
  const editor = useRef(null);
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isPublishing, setIsPublishing] = useState(false);

  // Fetch existing terms and conditions on mount
  useEffect(() => {
    const fetchTermsAndCondition = async () => {
      setIsLoading(true);
      try {
        const res = await myFetch("/public/terms-and-condition", { cache: "no-store" });
        if (res.success && res.data?.content) {
          setContent(res.data.content);
        }
      } catch (err) {
        console.error("Error loading Terms & Conditions:", err);
        toast.error("Failed to load existing Terms & Conditions");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTermsAndCondition();
  }, []);

  // Publish updated terms and conditions
  const handlePublish = async () => {
    setIsPublishing(true);
    toast.loading("Publishing Terms & Conditions...", { id: "publish-terms" });
    
    try {
      const res = await myFetch("/public", {
        method: "POST",
        body: {
          type: "terms-and-condition",
          content,
        },
      });

      if (res.success) {
        toast.success("Terms & Conditions published successfully!", { id: "publish-terms" });
      } else {
        toast.error(res.message || "Failed to publish Terms & Conditions", { id: "publish-terms" });
      }
    } catch (err) {
      console.error("Error publishing Terms & Conditions:", err);
      toast.error("Failed to publish Terms & Conditions", { id: "publish-terms" });
    } finally {
      setIsPublishing(false);
    }
  };

  const config = {
    readonly: false,
    placeholder: "Type Here...",
    height: 500,
    theme: "default",
    toolbarButtonSize: "middle",
    buttons: [
      "bold",
      "italic",
      "underline",
      "strikethrough",
      "|",
      "font",
      "fontsize",
      "paragraph",
      "|",
      "align",
      "ul",
      "ol",
      "|",
      "image",
      "video",
      "table",
      "link",
      "|",
      "undo",
      "redo",
      "|",
      "fullsize",
      "source",
    ],
    showXPathInStatusbar: false,
    showCharsCounter: false,
    showWordsCounter: false,
  };

  return (
    <div className="flex flex-col gap-6 w-full h-full animate-fadeIn pb-10">
      {/* Editor White Card / Loader */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center w-full h-[500px] bg-white rounded-2xl border border-gray-100 shadow-[0_4px_30px_rgb(0,0,0,0.015)]">
          <Loader2 className="h-10 w-10 text-[#6F4E37] animate-spin mb-4" />
          <p className="text-gray-400 font-medium text-sm animate-pulse">Loading editor...</p>
        </div>
      ) : (
        <div className="w-full bg-white rounded-2xl p-8 shadow-[0_4px_30px_rgb(0,0,0,0.02)] border border-gray-100/50">
          <JoditEditor
            ref={editor}
            value={content}
            config={config as never}
            onBlur={(newContent) => setContent(newContent)}
          />
        </div>
      )}

      {/* Action Button at bottom-right */}
      <div className="flex justify-end w-full">
        <Button 
          onClick={handlePublish}
          disabled={isLoading || isPublishing}
          className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-[#6F4E37] font-bold text-base h-12 w-[180px] sm:w-[220px] rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2"
        >
          {isPublishing ? (
            <Loader2 className="h-5 w-5 animate-spin text-[#6F4E37]" />
          ) : (
            "Publish Now"
          )}
        </Button>
      </div>
    </div>
  );
};

export default TermsAndConditionEditor;
