// Import necessary Firebase functions
import { db, storage } from "./firebaseConfig";
import {
  collection,
  addDoc,
  doc,
  query,
  where,
  deleteDoc,
  getDocs,
  orderBy,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { ref, uploadBytes, listAll, deleteObject } from "firebase/storage";
import { toast } from "react-toastify";

// Function to save the test report to Firebase
export const saveTestReportToFirebase = async (
  testReport,
  name,
  email,
  uid
) => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/test-report`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          uid,
          reportData: testReport,
        }),
      }
    );
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to save test report");
    }
    const savedReport = await response.json();
    return savedReport;
  } catch (error) {
    console.error("Error saving test report:", error);
    throw error; // Re-throw the error so it can be handled by the caller
  }
};

// Function to upload resume data
export const uploadResumeData = async (name, email, uid, resumeData) => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/resume`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, uid, resumeData }),
    });
    if (!response.ok) throw new Error("Failed to upload resume data");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error uploading resume:", error);
  }
};

// Function to get test reports from Firebase
export const getTestReportsFromFirebase = async (uid) => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/test-report/${uid}`
    );
    if (!response.ok) throw new Error("Failed to fetch test report");
    return await response.json();
  } catch (error) {
    console.error("Error fetching test reports:", error);
    return null;
  }
};

// Function to get resume data from Firebase
export const getResumeDataFromFirebase = async (uid) => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/resume/${uid}`
    );
    if (!response.ok) throw new Error("Failed to fetch resume data");
    return await response.json();
  } catch (error) {
    console.error("Error fetching resume data:", error);
    return null;
  }
};

// Function to upload resume file to Firebase Storage
export const uploadResumeFile = async (userName, resumeBlob) => {
  const fileName = `${userName}.pdf`;
  const storageRef = ref(storage, `resumes/${fileName}`);

  try {
    await uploadBytes(storageRef, resumeBlob);
    console.log("Resume file uploaded to Firebase Storage");
    return `resumes/${fileName}`;
  } catch (error) {
    console.error("Error uploading resume file to Firebase:", error);
    throw error;
  }
};

// Function to add a question to Firebase
export const addQuestionToFirebase = async (questionData) => {
  try {
    const questionRef = collection(db, "questions");
    await addDoc(questionRef, questionData);
    console.log("Question added successfully");
  } catch (error) {
    console.error("Error adding question:", error);
    throw error;
  }
};

// Deletes resumes older than a month from Firebase Storage.
export const deleteOldResumes = async () => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Clear time for consistency

    // Calculate the cutoff date (one month before today)
    const cutoffDate = new Date(today);
    cutoffDate.setMonth(cutoffDate.getMonth() - 1);

    // Reference to the "resumes/" folder
    const resumesRef = ref(storage, "resumes/");

    // List all files in the "resumes/" folder
    const listResponse = await listAll(resumesRef);
    const filesToDelete = listResponse.items.filter((fileRef) => {
      const fileName = fileRef.name;
      const timestampPart = fileName.split("_").pop().replace(".pdf", "");
      const fileTimestamp = parseInt(timestampPart, 10);

      // Validate if timestamp exists and is older than one month
      return fileTimestamp && new Date(fileTimestamp) < cutoffDate;
    });

    // Delete old files
    for (const fileRef of filesToDelete) {
      await deleteObject(fileRef);
      console.log(`Deleted file: ${fileRef.name}`);
    }

    toast(`Successfully Deleted ${filesToDelete.length} resumes.`);
    console.log(`Deleted ${filesToDelete.length} resumes older than a month.`);
  } catch (error) {
    console.error("Error deleting old resumes:", error);
    throw error;
  }
};

// Function to update the test report in Firebase
export const updateTestReportInFirebase = async (uid, updatedReportData) => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/update-test-report/${uid}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedReportData),
      }
    );
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to update test report");
    }
    return await response.json();
  } catch (error) {
    console.error("Error updating test report:", error);
    throw error;
  }
};
