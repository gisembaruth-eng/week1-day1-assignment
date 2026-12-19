import { useState } from "react";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";
import "./SignupForm.css";

const initialFormData = {
    name: "",
    email: "",
    phone: "",
    language: "",
    interests: []
};

function SignupForm() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState(initialFormData);
    const [submitted, setSubmitted] = useState(false);

    const updateFormData = (field, value) => {
        setFormData((currentData) => ({
            ...currentData,
            [field]: value
        }));
    };

    const startOver = () => {
        setFormData(initialFormData);
        setStep(1);
        setSubmitted(false);
    };

    return (
        <main className="signup-container">
            <h1>Sign Up</h1>

            {submitted ? (
                <section role="status">
                    <h2>Thank you for signing up!</h2>
                    <button onClick={startOver}>Start over</button>
                </section>
            ) : (
                <>
                    <div
                        className="progress-bar"
                        role="progressbar"
                        aria-valuemin={1}
                        aria-valuemax={3}
                        aria-valuenow={step}
                        aria-label={`Step ${step} of 3`}
                    >
                        <div
                            className="progress-fill"
                            style={{ width: `${(step / 3) * 100}%` }}
                        />
                    </div>

                    {step === 1 && (
                        <StepOne
                            formData={formData}
                            updateFormData={updateFormData}
                            nextStep={() => setStep(2)}
                        />
                    )}
                    {step === 2 && (
                        <StepTwo
                            formData={formData}
                            updateFormData={updateFormData}
                            nextStep={() => setStep(3)}
                            previousStep={() => setStep(1)}
                        />
                    )}
                    {step === 3 && (
                        <StepThree
                            formData={formData}
                            previousStep={() => setStep(2)}
                            handleSubmit={() => setSubmitted(true)}
                        />
                    )}
                </>
            )}
        </main>
    );
}

export default SignupForm;
