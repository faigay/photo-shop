import axios from "axios";



export const login = async (user) => {
   
        console.log(user);
        
        const response = await axios.post(`https://localhost:7030/api/Client/login`,user
            ,
             {
            validateStatus: (status) => {
                return status < 500;
            }
        }
    );
      return { data: response.data, status: response.status };
    
   
}

export const signup = async (user) => {
    try {
        const response = await axios.post(`https://localhost:7030/api/Client/post`, user, {
            validateStatus: (status) => {
                return status < 500;
            }
        });
        return { data: response.data, status: response.status };
    }
    catch (error) {
        return error.response.status;
    }
}