export const ONBOARDING_CONTENT = {
  profile: {
    metaTitle: "Complete your profile",
    title: "Complete your profile",
    subtitle: "This is how fans will see you.",
    avatar: {
      uploadLabel: "Upload profile photo",
      changeLabel: "Change profile photo",
      replaceLabel: "Replace Photo",
      previewAlt: "Your profile photo",
      badge: "+",
      requiredError: "A profile photo is required",
      invalidFileError:
        "This file is too large. Please use a PNG or JPG under 5MB.",
    },
    firstName: { label: "First Name", placeholder: "First name" },
    lastName: { label: "Last Name", placeholder: "Last name" },
    username: {
      label: "Username",
      placeholder: "Choose a username",
      takenError: "This username is already taken.",
      suggestionsLabel: "Try:",
      suggestionsGroupLabel: "Suggested usernames",
      useSuggestion: (username: string) => `Use ${username}`,
    },
    /** "creators.app/username" — shows the typed handle, or "username" while empty. */
    publicUrl: (username: string) => `creators.app/${username || "username"}`,
    submitLabel: "Continue",
  },
  cropPhoto: {
    title: "Crop your photo",
    hint: "For best results, use a PNG or JPG image at least 300 × 300px.",
    previewLabel: "Photo preview. Drag or use the arrow keys to reposition.",
    zoomLabel: "Zoom",
    cancelLabel: "Cancel",
    saveLabel: "Save Photo",
    failed: {
      title: "Upload failed",
      hint: "Check your connection and try again.",
      status: "Upload failed",
      retryLabel: "Try Again",
    },
  },
} as const;
