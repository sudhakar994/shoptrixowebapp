export const AlertMessages = {
  Success: {
    ResumeSaved: 'Your resume has been saved successfully!',
    ResumeSubmitted: 'Resume submitted successfully!',
    ProfileUpdated: 'Profile updated successfully!',
    SectionAdded: 'Section added!',
    SectionRemoved: 'Section removed!',
    DataSaved: 'Data has been saved successfully.',
  },

  Info: {
    DraftSaved: 'Draft saved. Continue editing anytime.',
    ResumeReady: 'Resume is ready to download.',
    TipsForResume: 'Tip: Keep it short and focused.',
    RequestSuccess: 'Request completed successfully.',
  },

  Warning: {
    IncompleteFields: 'Fill all required fields before submitting.',
    UnsavedChanges: 'You have unsaved changes. Continue?',
    FileSizeExceeded: 'File exceeds maximum allowed size.',
    RetryNetwork: 'Retrying due to network issues.',
    ErrorOccured:'Error occured!',
    WrongCredential:'Wrong email or password',
    EmailAlreadyRegistered:'Email is already register with us',
    InvalidVerificationCode:'Invalid verification code',
    InvalidCredentials:'Incorrect username or password. Please try again.',
    VerificationCodeSent:'A verification code has been sent to your email.',
    ForgotPassword:`We’ve sent password reset instructions to your email. Please check your inbox or spam folder`,
    EmailNotRegistered:'This email is not registered with us. Please sign up to continue.'
  },

  Error: {
    SaveFailed: 'Error while saving resume. Try again.',
    SubmitFailed: 'Submission failed. Check your connection.',
    UploadFailed: 'File upload failed. Please retry.',
    NetworkError: 'Network error occurred. Please check your connection.',
    Unauthorized: 'Unauthorized access. Please log in again.',
    ServerError: 'An unexpected server error occurred. Please try again later.',
    BadRequest: 'Bad request. Please check the entered data.',
    NotFound: 'Resource not found.',
    ValidationError: 'There was a validation error. Please check the form.',
  },

  Confirm: {
    DeleteSection: 'Delete this section from your resume?',
    SubmitResume: 'Submit your resume now?',
    Logout: 'Are you sure you want to logout?',
    Reset: 'Reset your resume? This cannot be undone.',
  }
};
