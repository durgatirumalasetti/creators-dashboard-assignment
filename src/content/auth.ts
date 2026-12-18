export const AUTH_CONTENT = {
  common: {
    backLabel: "Back",
    editLabel: "Edit",
    showPassword: "Show password",
    hidePassword: "Hide password",
  },
  heading: {
    title: "Welcome to Creators.app",
    subtitle: "Please sign in or sign up below.",
  },
  email: {
    label: "Email",
    placeholder: "Enter your email",
    useMobileLabel: "Use Mobile Number",
    submitLabel: "Continue with Email",
    invalidEmailError: "Please enter a valid email address.",
  },
  phone: {
    label: "Mobile number",
    placeholder: "+91 00000 00000",
    useEmailLabel: "Use Email",
    submitLabel: "Send Code",
  },
  social: {
    google: { name: "Google", label: "Sign in with Google", icon: "/icons/google.svg" },
    apple: { name: "Apple", label: "Sign in with Apple", icon: "/icons/apple.svg" },
    /** Shown after a click until real OAuth credentials are configured. */
    notConfigured: (provider: string) =>
      `Sign in with ${provider} isn't available yet. Please continue with email or mobile number.`,
  },
  existingAccount: {
    metaTitle: "Enter your password",
    title: "Enter your password",
    subtitle: "Welcome back! Enter your password to continue.",
    passwordPlaceholder: "Enter your password",
    forgotPassword: "Forgot password?",
    incorrectPasswordError: "Incorrect password. Try again or reset it.",
    submitLabel: "Log In",
  },
  resetPassword: {
    metaTitle: "Reset your password",
    title: "Reset your password",
    subtitle: "We'll send a reset link to the email above.",
    submitLabel: "Send Reset Link",
  },
  checkInbox: {
    metaTitle: "Check your inbox",
    title: "Check your inbox",
    subtitle: (email: string) =>
      `We've sent a password reset link to ${email}.`,
    backToLogin: "Back to Log In",
    resendPrompt: "Didn't get it?",
    resendAction: "Resend link",
  },
  verifyCode: {
    metaTitle: "Enter verification code",
    title: "Enter verification code",
    subtitle: (phone: string) => `We sent a 6-digit code to ${phone}.`,
    digitLabel: (position: number, total: number) =>
      `Digit ${position} of ${total}`,
    resendPrompt: "Didn't get a code?",
    resendCountdown: (time: string) => `Resend in ${time}`,
    resendAction: "Resend code",
    incorrectCodeError: "That code didn't match. Try again.",
    submitLabel: "Verify",
  },
  newAccount: {
    metaTitle: "Create a password",
    title: "Create a password",
    subtitle: "You're creating a new Creators.app account.",
    passwordPlaceholder: "Create a password",
    requirements: "Use 8+ characters with a mix of letters, numbers & symbols.",
    weakPasswordError:
      "Password must be 8+ characters and include a letter, a number, and a symbol.",
    submitLabel: "Create Account",
  },
} as const;
