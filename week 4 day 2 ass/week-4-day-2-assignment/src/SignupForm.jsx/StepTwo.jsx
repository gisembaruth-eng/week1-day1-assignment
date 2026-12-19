
const availableInterests = [
    "Technology",
    "Business",
    "Design",
    "Science"
];

function StepTwo({
    formData,
    updateFormData,
    nextStep,
    previousStep
}) {

    // Add or remove an interest
    const toggleInterest = (interest) => {
        const updatedInterests = formData.interests.includes(interest)
            ? formData.interests.filter((item) => item !== interest)
            : [...formData.interests, interest];

        updateFormData("interests", updatedInterests);
    };

    const isValid = formData.language !== "";

    return (
        <div>
            <h2>Preferences</h2>

            <h3>Preferred Language</h3>

            {["English", "Swahili", "Both"].map((language) => (
                <label key={language} className="choice-label">
                    <input
                        type="radio"
                        name="language"
                        value={language}
                        checked={formData.language === language}
                        onChange={(e) =>
                            updateFormData("language", e.target.value)
                        }
                    />

                    {language}
                </label>
            ))}

            <h3>Interests</h3>

            {availableInterests.map((interest) => (
                <label key={interest} className="choice-label">
                    <input
                        type="checkbox"
                        checked={formData.interests.includes(interest)}
                        onChange={() => toggleInterest(interest)}
                    />

                    {interest}
                </label>
            ))}

            <div className="form-buttons">
                <button onClick={previousStep}>Back</button>

                <button onClick={nextStep} disabled={!isValid}>
                    Next
                </button>
            </div>
        </div>
    );
}

export default StepTwo;
