import React from 'react'
import { useStoreContext } from './contextApi/ContextApi';

//if user is logged in he should be able to access the private pages also

export default function PrivateRoute({children, publicPage}){
    const {token}=useStoreContext();
    if(publicPage){
        return token ? <Navigate to="/dashboard"/> : children;
    }
    return !token ? <Navigate to = "/login" />: children;
}