import axios from "axios";
const BASE_URL = "https://localhost:7030/api/Realization"; 
export const  fetchRetalizations = async (u) => {
              
        const response = await axios.post(`${BASE_URL}/getRealizationByUser`,u,
             {
            validateStatus: (status) => {
                return status < 500;
            }
        }
    );
    console.log(response);
      return { data: response.data, status: response.status };
  
    
}