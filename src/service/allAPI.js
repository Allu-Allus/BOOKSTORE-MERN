import { commonAPI } from "./commonAPI"
import { serverURL } from "./serverURL"

//register api
export const registerAPI=async(reqBody)=>{
    return commonAPI("POST",`${serverURL}/register`,reqBody)
}

//login
export const loginAPI = async (reqBody)=>{
    return commonAPI("POST",`${serverURL}/login`,reqBody)
}

//google loginAPI
export const googleLoginAPI = async (reqBody)=>{
    return commonAPI("POST",`${serverURL}/google-login`,reqBody)
}

// -------------------------user side ---------------------------------

// add book

export const addBookAPI = async (reqBody,reqHeader) =>{
    return commonAPI("POST",`${serverURL}/add-book`,reqBody,reqHeader)
}


// api to get home books api

export const getHomeBooks = async ()=>{
    return commonAPI("get",`${serverURL}/home-books`)
}

// get all jobs
export const getAllJobsAPI = async(searchKey)=>{
    return await commonAPI("GET",`${serverURL}/all-jobs?search=${searchKey}`)
}

// alpi for alluser books

export const getAllUserBooks = async (reqHeader,searchKey)=>{
    return commonAPI("get",`${serverURL}/all-user-books?search=${searchKey}`,"",reqHeader)
}

// get a specific book

export const getASpecificBookAPI = async (id)=>{
    return commonAPI("get",`${serverURL}/view-book/${id}`)
}

// get all user Added books

export const getAllUserAddedBookAPI = async (reqHeader)=>{
    return commonAPI("get",`${serverURL}/all-user-added-books`,"",reqHeader)
}

// get all user brought book

export const getAllUserBroughtBookAPI = async (reqHeader)=>{
    return commonAPI("get",`${serverURL}/all-user-brought-books`,"",reqHeader)
}

// delete a book

export const deleteABookAPI = async (id)=>{
    return commonAPI("delete",`${serverURL}/delete-book/${id}`)
}

// api to add job application
export const addApplicationAPI = async(reqBody,reqHeader)=>{
    return await commonAPI("POST",`${serverURL}/add-application`,reqBody,reqHeader)
}

// api to make payment
export const makePaymentAPI = async(reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${serverURL}/make-payment`,reqBody,reqHeader)
}

// -----------------------------------admin-side----------------------------------------

// get all books
export const getAllBooksAPI = async ()=>{
    return commonAPI("get",`${serverURL}/all-books`)
}

// approve book
export const approvedBookAPI = async (id)=>{
    return commonAPI("put",`${serverURL}/approved-books/${id}`)
}

// get all users

export const getAllUsersAPI = async (reqHeader)=>{
    return commonAPI("get",`${serverURL}/all-users`,"",reqHeader)
}

// add jobs
export const addJobAPI = async (reqBody,reqHeader)=>{
    return  commonAPI("POST",`${serverURL}/addjob`,reqBody,reqHeader)
}

// delete jobs
export const deleteJobAPI = async(id)=>{
    return commonAPI("DELETE",`${serverURL}/delete-job/${id}`)
}

// get all job application
export const getAllApplicationAPI = async () => {
    return await commonAPI("GET",`${serverURL}/all-application`)
}

// update profile
export const editProfileAPI =async (reqBody,reqHeader) => {
    return await commonAPI("PUT",`${serverURL}/edit-profile`,reqBody,reqHeader)
}