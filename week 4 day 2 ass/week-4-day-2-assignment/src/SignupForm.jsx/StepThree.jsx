

function StepThree({ formData, previousStep, handleSubmit }) {

    return (
        <div>
            <h2>Confirm Your Information</h2>

            <div className="summary">
                <p><strong>Name:</strong> {formData.name}</p>

                <p><strong>Email:</strong> {formData.email}</p>

                <p><strong>Phone:</strong> {formData.phone}</p>

                <p><strong>Language:</strong> {formData.language}</p>

                <p>
                    <strong>Interests:</strong>{" "}
                    {formData.interests.length > 0
                        ? formData.interests.join(", ")
                        : "None selected"}
                </p>
            </div>

            <div className="form-buttons">
                <button onClick={previousStep}>Back</button>

                <button onClick={handleSubmit}>
                    Submit
                </button>
            </div>
        </div>
    );
}

export default StepThree;
