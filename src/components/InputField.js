import React  from "react";

const InputField = ({ label, name, value, onChange }) => {
    return (
        <div className="input-group">
            <label htmlFor={name}>{label}</label>
            <input
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                type="text"
            />
        </div>
    );
}

export default InputField