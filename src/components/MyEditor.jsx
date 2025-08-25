import { Editor } from "@tinymce/tinymce-react";
import React, { useState } from "react";

const MyEditor = () => {
  const [content, setContent] = useState("");

  //the function for clean content
  const handleCleanContent = (pastedContent) => {
    const element = document.createElement("html");
    element.innerHTML = pastedContent;
    return element.innerText || element.textContent || "";
  };

  //detection the source content
  const detectContentSource = (pastedContent) => {
    if (
      pastedContent.includes("mso-cellspacing") ||
      pastedContent.includes("<table")
    ) {
      return "Excel";
    }

    if (pastedContent.includes("mso-") || pastedContent.includes("MsoNormal")) {
      return "MS Office";
    }

    return null;
  };


};

export default MyEditor;
