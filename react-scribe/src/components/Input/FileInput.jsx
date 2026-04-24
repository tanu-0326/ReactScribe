import React, { forwardRef, useId, useState } from "react";

const FileInput = forwardRef(function FileInput(
  {
    label,
    imageSrc,
    className = "",
    ...props
  },
  ref
) {
  const inputId = useId();
  const [fileName, setFileName] = useState("");
  const [preview, setPreview] = useState('');
   const dispalyImage = preview || imageSrc;
  return (
    <>
      {label && (
        <label htmlFor={inputId} className="block mb-1 pl-1">
          {label}
        </label>
      )}

      <input
        id={inputId}
        type="file"
        className="hidden"
        ref={ref}
        {...props}
        onChange={(e) => {
          const file = e.target.files?.[0];
          setFileName(file?.name || "");
          if(file){
            const url = URL.createObjectURL(file)
            setPreview(url);
          }
          if (props.onChange) {
            props.onChange(e);
          }
        }}
      />
      <label
        htmlFor={inputId}
        className={`flex items-center justify-between text-sm bg-white h-12 border px-3 rounded border-gray-500/30 w-full cursor-pointer hover:bg-gray-50 transition ${className}`}
      >
        <span className="text-gray-600">
          {fileName || "Choose file"}
        </span>

        <span className="text-xs text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#85586f"><path d="M480-480ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h320v80H200v560h560v-320h80v320q0 33-23.5 56.5T760-120H200Zm40-160h480L570-480 450-320l-90-120-120 160Zm440-320v-80h-80v-80h80v-80h80v80h80v80h-80v80h-80Z"/></svg>
        </span>
      </label>



      {dispalyImage && <img
            src={dispalyImage}
            alt="preview"
            className="rounded-md w-80 h-80 object-cover"
          />}
    </>
  );
});

export default FileInput;