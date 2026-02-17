import React, { useState, useContext } from "react";
import Section from "../../components/Section";
import { ReferralContext } from "./context/ReferralContext";

const ReferralForm = () => {
     const { addReferral } = useContext(ReferralContext);

    const [formData, setFormData] = useState({
        givenName: "",
        surname: "",
        email: "",
        phone: "",
        homeNumber: "",
        street: "",
        suburb: "",
        state: "",
        postcode: "",
        country: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
        ...prev,
        [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await addReferral(formData);
    };


    return (
        <form className="container" onSubmit={handleSubmit}>
            <h2 className="title">Referral Builder</h2>
            <Section
                title="PERSONAL DETAILS"
                fields={[
                { label: "Given Name", name: "givenName" },
                { label: "Surname", name: "surname" },
                { label: "Email", name: "email" },
                { label: "Phone", name: "phone" },
                ]}
                formData={formData}
                handleChange={handleChange}
            />
            <Section
                title="ADDRESS"
                fields={[
                { label: "Home Name or #", name: "homeNumber" },
                { label: "Street", name: "street" },
                { label: "Suburb", name: "suburb" },
                { label: "State", name: "state" },
                { label: "Postcode", name: "postcode" },
                { label: "Country", name: "country" },
                ]}
                formData={formData}
                handleChange={handleChange}
            />

            <div className="button-row">
            <button type="button" className="btn btn-upload">
                UPLOAD AVATAR
            </button>
            <button type="submit" className="btn btn-create">
                CREATE REFERRAL
            </button>
            </div>
        </form>
    );
}

export default ReferralForm;