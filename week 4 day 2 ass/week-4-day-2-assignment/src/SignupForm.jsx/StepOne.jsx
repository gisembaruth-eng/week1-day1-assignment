
function StepOne({ formData, updateFormData, nextStep }) {
    const isValid =
        formData.name.trim() !== "" &&
        formData.email.trim() !== "" &&
        formData.phone.trim() !== "";

    return (
        <div>
            <h2>Personal Information</h2>

            <label>Name:</label>
            <input
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) =>
                    updateFormData("name", e.target.value)
                }
            />

            <label>Email:</label>
            <input
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) =>
                    updateFormData("email", e.target.value)
                }
            />

            <label>Phone:</label>
            <input
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={(e) =>
                    updateFormData("phone", e.target.value)
                }
            />

            <button onClick={nextStep} disabled={!isValid}>
                Next
            </button>
        </div>
    );
}

export default StepOne;


