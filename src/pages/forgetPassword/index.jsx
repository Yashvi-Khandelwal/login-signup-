import { useForm } from "react-hook-form" // 1. Import the hook
import { Link } from "react-router-dom"
import { Button } from "../../components/form/button"
import { Input } from "../../components/form/input"
import { buttons, links } from "../../components/constants/data"
import { LoginLayout } from "../../components/loginLayout"
import "../../components/loginLayout/style.css"

// Import the image (You can use the login image or a specific forgot-password image)
import loginImage from "../../assets/images/loginImage.png"

export const ForgotPassword = () => {
    // 2. Initialize the form hook
    const { 
        register, 
        handleSubmit, 
        formState: { errors } 
    } = useForm()

    const onSubmit = (data) => {
        console.log("==Forgot Password Data==", data)
        // API call to send reset email would go here
    }

    return (
        <div className="main-container">
            <LoginLayout
                heading="Forgot Your Password?"
                subHeading="Enter your email to get the reset link!"
                imageSrc={loginImage}
                imageAlt="Forgot Password Illustration"
            >
                {/* 3. Wrap EVERYTHING (Inputs + Button) inside the form */}
                <form onSubmit={handleSubmit(onSubmit)}>
                    
                    <Input
                        placeholder="Enter email"
                        {...register("email", {
                            required: true,
                            pattern: /^([a-zA-Z0-9_.-])+@(([a-zA-Z0-9-])+.)+([a-zA-Z0-9]{2,4})+$/,
                        })}
                        // 4. Fixed Prop Names: showErrors (plural) and errorMsg (short)
                        showErrors={errors?.email?.type === "required" || errors?.email?.type === "pattern"}
                        errorMsg={
                            errors?.email?.type === "required"
                                ? "Please enter email address"
                                : "Please enter valid email address"
                        }
                    />

                    {/* Button MUST be inside the form to work with 'Enter' key */}
                    <Button type="submit" style={{ marginTop: '20px' }}>
                        {buttons.resetPassword} 
                    </Button>

                    {/* 5. Essential UX: Back to Login Link */}
                    <div className="signup-footer" style={{ marginTop: '20px' }}>
                        <Link to="/login" className="signup-link" style={{ marginLeft: 0 }}>
                            &larr; Back to Login
                        </Link>
                    </div>

                </form>
            </LoginLayout>
        </div>
    )
}