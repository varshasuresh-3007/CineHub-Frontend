import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

// register
export const registerAPI=async(reqBody)=>{
    return await commonAPI("POST",`${serverURL}/register`,reqBody)
}

// login
export const loginAPI=async(reqBody)=>{
    return await commonAPI("POST",`${serverURL}/login`,reqBody)
}

// goolelogin
export const googleLoginAPI=async(reqBody)=>{
    return await commonAPI("POST",`${serverURL}/google-login`,reqBody)
}

export const makePaymentAPI = async (reqBody, reqHeader) => {
  return await commonAPI("POST", `${serverURL}/payment`, reqBody, reqHeader);
};
// update subscription after stripe success
export const paymentSuccessAPI = async (reqHeader) => { 
  return await commonAPI("POST",`${serverURL}/paymentsuccess`,{}, reqHeader);
};


export const getSubscriptionStatusAPI = async (reqHeader) => {
  return await commonAPI("GET", `${serverURL}/subscription-status`, null, reqHeader);
};

// content upload
export const getContentAPI=async(reqBody,reqHeader)=>{
  return await commonAPI("POST",`${serverURL}/addcontent`,reqBody,reqHeader)
}

//get home content
export const getHomeContentAPI=async()=>{
  return await commonAPI("GET",`${serverURL}/approvedhomecontent`)
}

//get all content
export const getAllContentAPI=async(searchKey,reqHeader)=>{
  return await commonAPI("GET",`${serverURL}/approved-content?search=${searchKey}`,"",reqHeader)
}

//get a content
export const getAContentAPI=async(id)=>{
  return await commonAPI("GET",`${serverURL}/viewcontent/${id}`)
}

// admin side

export const getAdminContentAPI=async(reqHeader)=>{
  return await commonAPI("GET",`${serverURL}/allcontentadmin`,"",reqHeader)
}

// approve books
export const getApproveContentAPI=async(reqBody,reqHeader)=>{
  console.log(reqBody,reqHeader);
  
  return await commonAPI("PUT",`${serverURL}/approvebooks`,reqBody,reqHeader)
}

// get all users
export const getAllUsersAPI=async(reqHeader)=>{
  return await commonAPI("GET",`${serverURL}/alluser`,"",reqHeader)
}

export const AdminSettingsAPI=async(reqBody,reqHeader)=>{
  return await commonAPI("PUT",`${serverURL}/adminsetting`,reqBody,reqHeader)
}

// get all creators (except logged-in user)
export const getCreatorsAPI = async (reqHeader) => {
  return await commonAPI("GET",`${serverURL}/creators`, "",reqHeader);
};

export const getMyContentAPI = async (headers) => {
  return await commonAPI("GET", `${serverURL}/my-contents`, "", headers);
};

export const deleteContentAPI = async (id, headers) => {
  return await commonAPI("DELETE", `${serverURL}/content/${id}`, "", headers);
};

export const editContentAPI = async (id, reqBody, reqHeader) => {
  return await commonAPI("PUT", `${serverURL}/contents/${id}`,reqBody,reqHeader);
}