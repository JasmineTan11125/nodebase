import {useQueryStates} from "nuqs"
import {CredentialssParams} from "../params"


export const useCredentialsParams =() =>{
    return useQueryStates(CredentialssParams);
};



