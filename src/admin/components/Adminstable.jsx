import { Table, Button, Pagination } from "flowbite-react";
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import axiosInstance from "@/axios";

const AdminTable = ({ admin: initialAdmin = [], user: initialUser = [], onRefresh }) => {
  const [admin, setAdmin] = useState(initialAdmin);
  const [user, setUser] = useState(initialUser);
  const [loading, setLoading] = useState(false);
  const [actionInProgress, setActionInProgress] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;
  const [totalAdminPages, setTotalAdminPages] = useState(1);
  const [totalUserPages, setTotalUserPages] = useState(1);

  useEffect(() => {
    const checkDarkMode = () => {
      const darkMode = sessionStorage.getItem("darkMode") === "true";
      setIsDarkMode(darkMode);
    };

    checkDarkMode();

    window.addEventListener("storage", checkDarkMode);

    return () => {
      window.removeEventListener("storage", checkDarkMode);
    };
  }, []);

  useEffect(() => {
    setTotalAdminPages(Math.ceil(admin.length / itemsPerPage));
    setTotalUserPages(Math.ceil(user.length / itemsPerPage));
  }, [admin, user]);

  const indexOfLastAdminItem = currentPage * itemsPerPage;
  const indexOfFirstAdminItem = indexOfLastAdminItem - itemsPerPage;
  const currentAdminItems = admin.slice(indexOfFirstAdminItem, indexOfLastAdminItem);

  const indexOfLastUserItem = currentPage * itemsPerPage;
  const indexOfFirstUserItem = indexOfLastUserItem - itemsPerPage;
  const currentUserItems = user.slice(indexOfFirstUserItem, indexOfLastUserItem);

  const onPageChange = (page) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    setAdmin(initialAdmin);
    setUser(initialUser);
    // Reset to first page when data changes
    setCurrentPage(1);
  }, [initialAdmin, initialUser]);

  const reloadData = async () => {
    if (onRefresh) {
      await onRefresh();
    }
  };

  async function removeAdmin(email) {
    try {
      setLoading(true);
      setActionInProgress(email);
      const postURL = "/api/removeadmin";
      const response = await axiosInstance.post(postURL, { email });
      console.log("API Response:", response.data);

      if (response.data.success) {
        showToast(response.data.message);

        // Update local state without waiting for refresh
        const updatedAdmin = admin.filter(user => user.email !== email);
        const userToMove = admin.find(user => user.email === email);

        if (userToMove) {
          setAdmin(updatedAdmin);
          setUser([...user, { ...userToMove }]);
        }

        // Reload full data from parent
        await reloadData();
      } else {
        console.error("Remove admin failed:", response.data.message);
        showToast("Failed to remove admin: " + response.data.message);
      }
    } catch (error) {
      console.error("Error removing admin:", error.response ? error.response.data : error.message);
      showToast("Error removing admin. Please try again.");
    } finally {
      setLoading(false);
      setActionInProgress(null);
    }
  }

  const showToast = async (msg) => {
    toast(msg, {
      position: "bottom-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  async function addAdmin(email) {
    try {
      setLoading(true);
      setActionInProgress(email);
      const postURL = "/api/addadmin";
      const response = await axiosInstance.post(postURL, { email });

      if (response.data.success) {
        showToast(response.data.message);

        const updatedUser = user.filter(user => user.email !== email);
        const userToPromote = user.find(user => user.email === email);

        if (userToPromote) {
          setUser(updatedUser);
          setAdmin([...admin, { ...userToPromote }]);
        }

        // Reload full data from parent
        await reloadData();
      } else {
        showToast("Failed to add admin: " + (response.data.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Error adding admin:", error.response ? error.response.data : error.message);
      showToast("Error adding admin. Please try again.");
    } finally {
      setLoading(false);
      setActionInProgress(null);
    }
  }

  // Calculate total items for display
  const totalItems = admin.length + user.length;
  const startItem = indexOfFirstAdminItem + 1;
  const endItem = Math.min(indexOfLastUserItem, totalItems);

  return (
    <div className="flex flex-col p-4 relative min-h-64 bg-white dark:bg-black">
      <div className="overflow-x-auto">
        <div className="flex justify-end mb-4">
          <div className="text-sm text-gray-700 dark:text-gray-300">
            Showing <span className="font-medium">{startItem}</span> to <span className="font-medium">{endItem}</span> of{" "}
            <span className="font-medium">{totalItems}</span> users
          </div>
        </div>

        <Table className="dark:border-gray-700">
          <Table.Head className="border-b text-black dark:text-white bg-white dark:bg-gray-800">
            <Table.HeadCell className="font-black dark:text-white">EMAIL</Table.HeadCell>
            <Table.HeadCell className="font-black dark:text-white">NAME</Table.HeadCell>
            <Table.HeadCell className="font-black dark:text-white">STATUS</Table.HeadCell>
            <Table.HeadCell className="font-black dark:text-white">EDIT</Table.HeadCell>
          </Table.Head>
          <Table.Body className="divide-y dark:divide-gray-700">
            {currentAdminItems.map((user) => {
              return (
                <Table.Row
                  key={user._id}
                  className="bg-white dark:bg-gray-800 text-black dark:text-white border-b dark:border-gray-700"
                >
                  <Table.Cell className="whitespace-normal font-normal text-black dark:text-white">
                    {user.email}
                  </Table.Cell>
                  <Table.Cell className="whitespace-normal font-normal text-black dark:text-white">
                    {user.mName}
                  </Table.Cell>
                  <Table.Cell className="whitespace-normal font-normal text-black dark:text-white">
                    Admin
                  </Table.Cell>
                  <Table.Cell>
                    <Button
                      size="sm"
                      color="red"
                      onClick={() => removeAdmin(user.email)}
                      disabled={loading || actionInProgress === user.email}
                      className="min-w-24"
                    >
                      Remove
                    </Button>
                  </Table.Cell>
                </Table.Row>
              );
            })}
            {currentUserItems.map((user) => {
              return (
                <Table.Row
                  key={user._id}
                  className="bg-white dark:bg-gray-800 text-black dark:text-white border-b dark:border-gray-700"
                >
                  <Table.Cell className="whitespace-normal font-normal text-black dark:text-white">
                    {user.email}
                  </Table.Cell>
                  <Table.Cell className="whitespace-normal font-normal text-black dark:text-white">
                    {user.mName}
                  </Table.Cell>
                  <Table.Cell className="whitespace-normal font-normal text-gray-500 dark:text-gray-400">
                    User
                  </Table.Cell>
                  <Table.Cell>
                    <Button
                      size="sm"
                      color="green"
                      onClick={() => addAdmin(user.email)}
                      disabled={loading || actionInProgress === user.email}
                      className="min-w-24"
                    >
                      Make Admin
                    </Button>
                  </Table.Cell>
                </Table.Row>
              );
            })}
          </Table.Body>
        </Table>

        {/* Pagination controls */}
        <div className="flex items-center justify-center mt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={Math.max(totalAdminPages, totalUserPages)}
            onPageChange={onPageChange}
            showIcons={true}
            theme={{
              base: "flex text-gray-700 dark:text-white",
              pages: {
                base: "xs:mt-0 mt-2 inline-flex items-center -space-x-px",
                showIcon: "inline-flex",
                previous: {
                  base: "ml-0 rounded-l-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 py-2 px-3 leading-tight text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700",
                  icon: "h-5 w-5"
                },
                next: {
                  base: "rounded-r-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 py-2 px-3 leading-tight text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700",
                  icon: "h-5 w-5"
                },
                selector: {
                  base: "border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 py-2 px-3 leading-tight text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700",
                  active: "bg-blue-50 dark:bg-gray-700 text-blue-600 dark:text-white hover:bg-blue-100 dark:hover:bg-gray-600",
                  disabled: "opacity-50 cursor-not-allowed"
                }
              }
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminTable;