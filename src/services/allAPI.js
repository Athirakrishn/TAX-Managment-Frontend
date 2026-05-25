import commonAPI from "./commonAPI"
import serverURL from "./serverURL"

export const addTaxAPI = async (reqBody) => {
  return await commonAPI("POST", `${serverURL}/api/Tax/AddTax`, reqBody)
}
export const getAllTaxAPI = async () => {
  return await commonAPI("GET", `${serverURL}/api/Tax/AllTax`)
}


export const UpdateTaxAPI = async (taxCode, reqBody) => {
  return await commonAPI( "PUT",`${serverURL}/api/Tax/UpdateTax/${taxCode}`,reqBody)
}

export const removeTaxAPI = async (taxCode,reqBody) => {
  return await commonAPI("DELETE",`${serverURL}/api/Tax/DeleteTax/${taxCode}`,reqBody)
}


// export const UpdateTaxAPI = async (id, reqBody) => {
//   return await commonAPI("PUT", `${serverURL}/api/Tax/UpdateTax`, reqBody)
// }
// export const removeTaxAPI = async (id) => {
//   return await commonAPI("DELETE", `${serverURL}/Tax/DeleteTax`, reqBody)
// }

