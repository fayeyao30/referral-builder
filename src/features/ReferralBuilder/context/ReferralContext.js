import React, { createContext, useState, useEffect } from "react";
import { getReferrals, createReferral, updateReferral, deleteReferral } from "../../../api/api";

export const ReferralContext = createContext();

export const ReferralProvider = ({ children }) => {
const [referrals, setReferrals] = useState([]);

const fetchReferrals = async () => {
    const data = await getReferrals();
    setReferrals(data);
};

const addReferral = async (referral) => { 
    await createReferral(referral); 
    fetchReferrals(); 
};

const editReferral = async (id, referral) => { 
    await updateReferral(id, referral); 
    fetchReferrals();
 };

const removeReferral = async (id) => { 
    await deleteReferral(id); 
    fetchReferrals(); 
};

useEffect(() => { 
    fetchReferrals(); 
}, []);

return (
    <ReferralContext.Provider value={{ referrals, addReferral, editReferral, removeReferral }}>
        {children}
    </ReferralContext.Provider>
);
};