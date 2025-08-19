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

};

export default MyEditor;
