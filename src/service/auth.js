import { data } from "react-router-dom";
import axioseContext from "./axioseContext";
const login=(data)=>{
    return axioseContext.post('/auth/login',data)
}
const  FrogetLogin=(email)=>{
    return axioseContext.post('/auth/email',email)
}

const Reset = (token, data) => {
  return axioseContext.post(`/auth/reset/${token}`, data);
};

const UpdateMotDePass=(id,Data)=>{
    return axioseContext.put(`/utilisateur/updateMotDePass/${id}`,Data)
}
const registerAdmin=(data)=>{
    return axioseContext.post('/admine',data)
}
const regesterRecruteur=(data)=>{
    return axioseContext.post('/recruteur',data)
}


export default{login,FrogetLogin,Reset,UpdateMotDePass,registerAdmin,regesterRecruteur}