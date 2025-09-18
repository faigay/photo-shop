import axios from "axios";


export const  fetchProduct = async () => {
    try {              
        const response = await axios.get(`https://localhost:7030/api/Product/get`,
             {
            validateStatus: (status) => {
                return status < 500;
            }
        }
    );
    // console.log(response);
      return { data: response.data, status: response.status };
    }
    catch (error) {
        return error.response.status;
    }
}