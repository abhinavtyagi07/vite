import { Spinner, Table, Pagination, Button } from "flowbite-react";
import React, { useState, useEffect } from "react";
import NothingFound from "../../components/Nothingfound";
import { FiTrash2 } from "react-icons/fi";
import axiosInstance from "../../axios";
import { toast } from "react-toastify";

const CourseTable = ({ datas, loading, setRefresh }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [deletingId, setDeletingId] = useState(null);
  const itemsPerPage = 25;
  const [totalPages, setTotalPages] = useState(1);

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
    setTotalPages(Math.ceil(datas.length / itemsPerPage));
  }, [datas]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = datas.slice(indexOfFirstItem, indexOfLastItem);

  const onPageChange = (page) => {
    setCurrentPage(page);
  };

  const handleDeleteCourse = async (courseId) => {
    try {
      setDeletingId(courseId);
      const response = await axiosInstance.delete(`/api/deletecourses/${courseId}`);
      
      if (response.status === 200) {
        toast.success("Course deleted successfully", {
          position: "bottom-center",
          autoClose: 3000,
        });
        // Refresh the data after deletion
        if (setRefresh) {
          setRefresh(prev => !prev);
        }
      } else {
        toast.error("Failed to delete course", {
          position: "bottom-center",
          autoClose: 3000,
        });
      }
    } catch (error) {
      console.error("Error deleting course:", error);
      toast.error("An error occurred while deleting the course", {
        position: "bottom-center",
        autoClose: 3000,
      });
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="xl" color='gray' />
      </div>
    );
  }

  const totalItems = datas.length;
  const startItem = indexOfFirstItem + 1;
  const endItem = Math.min(indexOfLastItem, totalItems);

  return (
    <div className="flex flex-col p-4 relative min-h-64 bg-white dark:bg-black">
      {datas.length === 0 ? (
        <div className="flex items-center justify-center">
          <NothingFound />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <div className="flex justify-end mb-4">
            <div className="text-sm text-gray-700 dark:text-gray-300">
              Showing <span className="font-medium">{startItem}</span> to <span className="font-medium">{endItem}</span> of{" "}
              <span className="font-medium">{totalItems}</span> courses
            </div>
          </div>

          <Table className="dark:border-gray-700">
            <Table.Head className="border-b text-black dark:text-white bg-white dark:bg-gray-800">
              <Table.HeadCell className="font-black dark:text-white">Title</Table.HeadCell>
              <Table.HeadCell className="font-black dark:text-white">Type</Table.HeadCell>
              <Table.HeadCell className="font-black dark:text-white">UserId</Table.HeadCell>
              <Table.HeadCell className="font-black dark:text-white">Progress</Table.HeadCell>
              <Table.HeadCell className="font-black dark:text-white">Delete Course</Table.HeadCell>
            </Table.Head>
            <Table.Body className="divide-y dark:divide-gray-700">
              {currentItems.map((courses) => (
                <Table.Row
                  key={courses._id}
                  className="bg-white dark:bg-gray-800 text-black dark:text-white border-b dark:border-gray-700"
                >
                  <Table.Cell className="whitespace-normal font-normal text-black dark:text-white">
                    {courses.mainTopic}
                  </Table.Cell>
                  <Table.Cell className="whitespace-normal font-normal text-black dark:text-white">
                    {courses.type}
                  </Table.Cell>
                  <Table.Cell className="whitespace-normal font-normal text-black dark:text-white">
                    {courses.user}
                  </Table.Cell>
                  <Table.Cell className="whitespace-normal font-normal text-black dark:text-white">
                    {courses.progress || 0}
                  </Table.Cell>
                  <Table.Cell className="whitespace-normal font-normal text-black dark:text-white">
                    <Button
                      size="sm"
                      color="failure"
                      onClick={() => handleDeleteCourse(courses._id)}
                      disabled={deletingId === courses._id}
                      className="flex items-center gap-2"
                    >
                      {deletingId === courses._id ? (
                        <Spinner size="sm" color="light" />
                      ) : (
                        <FiTrash2 className="h-4 w-4" />
                      )}
                      Delete
                    </Button>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>

          {/* Pagination controls */}
          <div className="flex items-center justify-center mt-4">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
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
      )}
    </div>
  );
};

export default CourseTable;