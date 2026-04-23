import commonAPI from "./commonAPI";
import SERVER_URL from "./Server_url";

// register api

export const registerAPI=async(reqBody)=>{
   return await  commonAPI("POST",`${SERVER_URL}/register`,reqBody)
}

// login
export const loginAPI=async(reqBody)=>{
   return await  commonAPI("POST",`${SERVER_URL}/login`,reqBody)
}

// addBooking API
export const bookAppAPI=async(reqBody,reqHeader)=>{
   return await  commonAPI("POST",`${SERVER_URL}/book-appointment`,reqBody,reqHeader)
}
// get appointment API
export const getbookingAPI=async(reqHeader)=>{
   return await  commonAPI("GET",`${SERVER_URL}/get-user-booking`,{},reqHeader)
}

// adminget appointment API
export const admingetbookingAPI=async(reqHeader)=>{
   return await  commonAPI("GET",`${SERVER_URL}/admin-get-booking`,{},reqHeader)
}

// get all user API
export const getUserAPI=async(reqHeader)=>{
   return await  commonAPI("GET",`${SERVER_URL}/userlist`,{},reqHeader)
}
// update profile

// update profile
export const updateProfileAPI = async (reqBody, reqHeader) => {
  return await commonAPI("PUT", `${SERVER_URL}/update-profile`, reqBody, reqHeader);
};
// delet user appointment
export const deleteBookingAPI = async (id, header) => {
    return await commonAPI("DELETE", `${SERVER_URL}/user-appointment/delete/${id}`, "", header)
}
