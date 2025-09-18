import axios from "axios";

const BASE_URL = "https://localhost:7030/api/Package"; // שנו בהתאם

// קבלה ערכים מטבלת חבילות 
// export const fetchPackages = () => axios.get(BASE_URL);
export const purchasePackage = (p) => axios.post(`https://localhost:7030/api/Purchase/post`,p,{
    validateStatus: (status) => {
        return status < 500;
    }
});


export const  fetchPackages = async () => {
    try {              
        const response = await axios.get(`https://localhost:7030/api/Package/get`,
             {
            validateStatus: (status) => {
                return status < 500;
            }
        }
    );
    console.log(response);
      return { data: response.data, status: response.status };
    }
    catch (error) {
        return error.response.status;
    }
}