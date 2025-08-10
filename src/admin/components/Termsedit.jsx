import { Button } from "flowbite-react";
import React, { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../axios";

const TermsEdit = () => {
  const [terms, setTerms] = useState("");
  const [loading, setLoading] = useState(false);
  const textareaRef = useRef(null);

  useEffect(() => {
    // Check if we've submitted terms before
    const hasSubmittedTerms = localStorage.getItem("hasSubmittedTerms") === "true";
    
    // Only fetch terms data if we haven't submitted before
    if (!hasSubmittedTerms) {
      const fetchTerms = async () => {
        try {
          const response = await axiosInstance.get("/api/terms");
          if (response.data && response.data.content) {
            setTerms(response.data.content);
            // Adjust textarea height after content is loaded
            setTimeout(() => {
              if (textareaRef.current) {
                adjustTextAreaHeight(textareaRef.current);
              }
            }, 0);
          }
        } catch (error) {
          console.error("Error fetching terms:", error);
          toast.error("Failed to load terms content");
        }
      };
      fetchTerms();
    }
  }, []);

  const handleTextAreaChange = (e) => {
    setTerms(e.target.value);
    adjustTextAreaHeight(e.target);
  };

  const adjustTextAreaHeight = (element) => {
    element.style.height = "auto";
    element.style.height = `${element.scrollHeight}px`;
  };

  const showToast = (msg, type = "success") => {
    toast[type](msg, {
      position: "bottom-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  const saveTerms = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.post("/api/terms", {
        content: terms,
      });
      if (response.data.success) {
        showToast(response.data.message);
        // Clear the textarea after successful submission
        setTerms("");
        // Reset textarea height
        if (textareaRef.current) {
          textareaRef.current.style.height = "20rem";
        }
        
        // Mark terms as having been submitted
        localStorage.setItem("hasSubmittedTerms", "true");
      } else {
        showToast(response.data.message || "Failed to save terms", "error");
      }
    } catch (error) {
      console.error("Error saving terms:", error);
      showToast("An error occurred while saving terms", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <div className="flex flex-row items-center justify-between mb-4">
        <h1 className="text-black dark:text-white font-black text-3xl">Terms</h1>
        <Button
          onClick={saveTerms}
          disabled={loading}
          className="text-center dark:bg-white dark:text-black bg-black text-white font-bold rounded-none enabled:hover:bg-gray-800 enabled:focus:bg-gray-800 enabled:focus:ring-transparent dark:enabled:hover:bg-gray-100 dark:enabled:focus:bg-gray-100 dark:enabled:focus:ring-transparent"
        >
          {loading ? "Saving..." : "Save Terms"}
        </Button>
      </div>
      <div className="textarea-container">
        <textarea
          ref={textareaRef}
          placeholder="Write your terms here in HTML format"
          onChange={handleTextAreaChange}
          className="textarea focus:ring-transparent focus:border-gray-300 border border-gray-300 font-normal bg-white rounded-md block w-full dark:bg-gray-900 dark:border-gray-700 dark:text-white p-4"
          value={terms}
          rows={10}
          style={{ minHeight: "20rem" }}
        />
      </div>
    </div>
  );
};

export default TermsEdit;