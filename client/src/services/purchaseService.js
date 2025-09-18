const BASE_URL = "https://localhost:7030/api"; 

//   קבלה  מטבלת רכישות
export const fetchpurchases = (user) =>
    axios.post(`${BASE_URL}/Purchase/getMyPurchases`,user);

export const upDatepurchas = (p) => 
    axios.put(`${BASE_URL}/Purchase/update/${p.id}`,p,{
    validateStatus: (status) => {
        return status < 500;
    }
});