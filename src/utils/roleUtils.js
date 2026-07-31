import { toast } from "react-toastify";

export function getLoggedInUser() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch (error) {
    console.error("Failed to parse user from localStorage", error);
    return null;
  }
}

export function isAdminUser() {
  return getLoggedInUser()?.role === "Admin";
}

export function isRecruiterUser() {
  return getLoggedInUser()?.role === "Recruiter";
}

export function handleAdminAccessDenied({ navigate, shouldRedirect = true, delay = 1800 }) {
  toast.error("Access Denied! Only Admins can perform this action.");

  if (!shouldRedirect) {
    return;
  }

  setTimeout(() => {
    navigate("/");
  }, delay);
}
