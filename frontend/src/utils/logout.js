export const logout = () => {
  localStorage.removeItem("user");
  sessionStorage.removeItem("user");
  window.location.href = "/login"; // redirects to login
};