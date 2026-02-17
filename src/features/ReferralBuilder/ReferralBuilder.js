import React  from "react";
import ReferralForm from "./ReferralForm";
import ReferralList from "./ReferralList";

const ReferralBuilder = () => {
    return (
        <div className="app-container">
            <ReferralForm />
            <ReferralList />
        </div>
    );
}

export default ReferralBuilder