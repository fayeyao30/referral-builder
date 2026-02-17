import React, { useContext }  from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import './ReferralList.css';
import { ReferralContext } from "./context/ReferralContext";

const ReferralList = () => {
    const { referrals, removeReferral } = useContext(ReferralContext);

    
    const handleDelete = async(id) => {
        await removeReferral(id);
    }

    return (
        <div className="table-container">
            <table className="referral-table">
                <thead>
                    <tr>
                        <th>GIVEN NAME</th>
                        <th>SURNAME</th>
                        <th>EMAIL</th>
                        <th>PHONE</th>
                        <th>ACTIONS</th>
                    </tr>
                </thead>
                <tbody>
                    {referrals.map((referral, index) => (
                        <tr key={index}>
                            <td>{referral.givenName}</td>
                            <td>{referral.surname}</td>
                            <td>{referral.email}</td>
                            <td>{referral.phone}</td>
                            <td>
                                <FaEdit className="icon edit-icon" />
                                <FaTrash className="icon"  onClick={() => handleDelete(referral.id)} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ReferralList