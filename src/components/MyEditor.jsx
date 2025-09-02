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

  return (
    <div>
      <Editor
        //the add api for .env file
        apiKey={import.meta.env.VITE_TinyMCE_API}
        value={content}
        init={{
          height: 600,
          menubar: false,
          plugins: [
            "paste",
            "advlist",
            "autolink",
            "lists",
            "link",
            "image",
            "charmap",
            "preview",
            "anchor",
            "searchreplace",
            "visualblocks",
            "code",
            "fullscreen",
            "insertdatetime",
            "media",
            "table",
            "code",
            "help",
            "wordcount",
          ],
          toolbar:
            "undo redo | formatselect | blocks |" +
            "bold italic forecolor | alignleft aligncenter " +
            "alignright alignjustify | bullist numlist outdent indent | " +
            "removeformat | help",


        }}
      ></Editor>
    </div>
  );
};

export default MyEditor;
