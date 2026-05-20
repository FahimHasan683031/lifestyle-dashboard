"use client";

import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";

// Dynamically import JoditEditor with SSR disabled
const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

const TermsAndConditionEditor = () => {
  const editor = useRef(null);
  const [content, setContent] = useState("");

  const handlePublish = () => {
    console.log("Publishing Terms & Conditions Content:", content);
    // Dynamic logic or alert
  };

  const config = {
    readonly: false,
    placeholder: "Type Here",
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
      {/* Editor White Card */}
      <div className="w-full bg-white rounded-2xl p-8 shadow-[0_4px_30px_rgb(0,0,0,0.02)] border-0">
        <JoditEditor
          ref={editor}
          value={content}
          config={config as never}
          onBlur={(newContent) => setContent(newContent)}
        />
      </div>

      {/* Action Button at bottom-right */}
      <div className="flex justify-end w-full">
        <Button 
          onClick={handlePublish}
          className="bg-[#fcd978] hover:bg-[#fcd978]/90 text-black font-bold text-base h-12 w-[180px] sm:w-[220px] rounded-lg shadow-sm transition-colors"
        >
          Publish Now
        </Button>
      </div>
    </div>
  );
};

export default TermsAndConditionEditor;
