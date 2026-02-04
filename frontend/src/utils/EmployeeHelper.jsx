import axios from "axios";
export const fetchDepartments = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/department", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
  
      if (response.data.success) {
        return response.data.departments || [];
      } else {
        return [];
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.response.data.error);
      } else {
        console.error("Fetch departments failed:", error.message);
      }
      return []; // always return an array to prevent undefined
    }
  };
  