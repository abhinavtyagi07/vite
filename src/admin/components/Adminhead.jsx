import React, { useEffect, useState } from "react";
import { Navbar } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axios";

const AdminHead = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState([]);
  const [user, setUser] = useState([]);

  function redirectHome() {
    navigate("/home");
  }

  useEffect(() => {
    sessionStorage.setItem("darkMode", false);

    async function dashboardData() {
      try {
        const adminURL = `/api/getadmins`;
        const adminResponse = await axiosInstance.get(adminURL);
        const admins = adminResponse.data.admins || [];

        // Get the current user's email from sessionStorage
        const currentUserEmail = sessionStorage.getItem("email");

        const isAdmin = admins.some(admin => admin.email === currentUserEmail);

        if (isAdmin) {
          const dashboardURL = `/api/dashboard`;
          const dashboardResponse = await axiosInstance.post(dashboardURL);

          // if (dashboardResponse.data.admins) {
          //   // Extract all admin emails
          //   const allAdminEmails = dashboardResponse.data.admins.map(admin => admin.email);

          //   // Filter to get only the current admin's email
          //   const currentAdminEmail = allAdminEmails.find(email => email === currentUserEmail);

          //   if (currentAdminEmail) {
          //     console.log("Admin Email from Response:", currentAdminEmail);
          //   } else {
          //     console.warn("Current user is not found in admin list");
          //   }
          // } else {
          //   console.warn("No 'admin' field found in dashboard response:", dashboardResponse.data);
          // }

          // console.log("Email from Session Storage:", currentUserEmail);

          setAdmin(admins);
          setUser(dashboardResponse.data.users || []);
        } else {
          redirectHome();
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }

    dashboardData();
  }, []);

  return (
    <Navbar
      fluid
      className="py-5 dark:bg-black bg-white border-black dark:text-white dark:border-white md:border-b"
    >
      <p className="font-black text-xl">Admin Panel</p>
    </Navbar>
  );
};

export default AdminHead;