import React  from "react";
import InputField from "./InputField";

const Section = ({ title, fields, formData, handleChange }) => {
    return (    
        <div className="section">
            <div className="section-title">{title}</div>
            <div className="grid">
                {fields.map((field) => (
                    <InputField
                        key={field.name}
                        label={field.label}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                    />               
                ))}
            </div>
        </div>
    );
}

export default Section;