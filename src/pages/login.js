import styled from "@emotion/styled";
import { TextField, Button, CircularProgress, Alert } from "@mui/material";
import { useState } from "react";
import { useRouter } from "next/navigation"; // For redirection
import api from "@/lib/services/axios"; // Import your Axios instance

// ... (Your existing StyledComponents remain the same)

const StyledContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f3f4f6;
`;

const StyledForm = styled.form`
  background-color: #ffffff;
  padding: 3rem 2rem;
  border-radius: 1rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 40rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const FormHeader = styled.h2`
  text-align: center;
  font-size: 2rem;
  font-weight: 600;
  color: #111827;
`;

const InputWrapper = styled.div`
  width: 100%;
`;

const StyledButton = styled(Button)`
  && {
    background-color: #6366f1;
    color: #ffffff;
    font-weight: 600;
    padding: 0.8rem 1.2rem;
    border-radius: 0.75rem;
    &:hover {
      background-color: #4f46e5;
    }
  }
`;

function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  function validate(values) {
    const newErrors = {};
    if (!values.email) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(values.email))
      newErrors.email = "Invalid email";

    if (!values.password) newErrors.password = "Password is required";
    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setApiError("");

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setLoading(true);
      try {
        // 1. Make the API Call
        const response = await api.post("/auth/login", formData);

        // 2. Store the token and user info
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", response.data.role);
        localStorage.setItem("fullName", response.data.fullName);

        // 3. Redirect to Dashboard
        router.push("/dashboard");
      } catch (err) {
        // Handle 401 or 500 errors from your backend
        setApiError(
          err.response?.data?.message ||
            "Something went wrong. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <StyledContainer>
      <StyledForm onSubmit={handleSubmit}>
        <FormHeader>Login to Your Account</FormHeader>

        {/* Show API Errors (like "Invalid email or password") */}
        {apiError && <Alert severity="error">{apiError}</Alert>}

        <InputWrapper>
          <TextField
            name="email"
            label="Email"
            variant="outlined"
            value={formData.email}
            onChange={handleChange}
            fullWidth
            error={Boolean(errors.email)}
            helperText={errors.email}
            disabled={loading}
          />
        </InputWrapper>

        <InputWrapper>
          <TextField
            name="password"
            label="Password"
            type="password"
            variant="outlined"
            value={formData.password}
            onChange={handleChange}
            fullWidth
            error={Boolean(errors.password)}
            helperText={errors.password}
            disabled={loading}
          />
        </InputWrapper>

        <StyledButton type="submit" fullWidth disabled={loading}>
          {loading ? <CircularProgress size={24} color="inherit" /> : "Login"}
        </StyledButton>
      </StyledForm>
    </StyledContainer>
  );
}

export default Login;
