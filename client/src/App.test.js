/**
 * @jest-environment jsdom
 */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Landing from "./Component/Landing/Landing";
import AboutPage from "./screens/About/AboutPage";
import ServicesPage from "./screens/Services/ServicesPage";
import Projects from "./Component/Projects/Projects";
import Career from "./Component/Career/Career";
import Contact from "./Component/Contact/Contact";
import AdminLogin from "./screens/AdminLogin";
import AdminDashboard from "./screens/admin/AdminDashboard";
import Legal from "./screens/Legal";
import HRMS from "./Component/Projects/HRMS/hrms";
import { ThemeProvider } from "./theme/ThemeContext";

function renderAt(pathname) {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[pathname]}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/hrms" element={<HRMS />} />
          <Route path="/career" element={<Career />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
          <Route path="/cookies" element={<Legal kind="cookies" />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </MemoryRouter>
    </ThemeProvider>
  );
}

beforeEach(() => {
  localStorage.clear();
  jest.restoreAllMocks();
});

describe("admin gate", () => {
  test("wrong credentials show an inline error and do not log in", async () => {
    const axiosModule = require("./axios");
    jest.spyOn(axiosModule, "login").mockRejectedValue({
      response: { data: { detail: "Invalid credentials." } },
    });

    renderAt("/admin-login");
    await userEvent.type(screen.getByLabelText(/username/i), "admin");
    await userEvent.type(screen.getByLabelText(/^password$/i), "wrong");
    await userEvent.click(screen.getByRole("button", { name: /login/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/invalid/i);
    expect(localStorage.getItem("aimantra_admin_token")).toBeNull();
  });

  test("dashboard redirects visitors who are not logged in", async () => {
    renderAt("/admin");
    expect(await screen.findByText(/admin login/i)).toBeInTheDocument();
  });
});

describe("contact form", () => {
  test("submits through sendLead and shows the success state", async () => {
    const axiosModule = require("./axios");
    const spy = jest.spyOn(axiosModule, "sendLead").mockResolvedValue({ mode: "api" });

    renderAt("/contact");

    await userEvent.type(screen.getByPlaceholderText("Jane Smith"), "Test User");
    await userEvent.type(screen.getByPlaceholderText("jane@company.com"), "test@example.com");
    await userEvent.type(
      screen.getByPlaceholderText(/tell us about your project/i),
      "We need an HRMS."
    );
    await userEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/message received|thank you/i)).toBeInTheDocument();
    expect(spy).toHaveBeenCalledWith(
      "contact",
      expect.objectContaining({ name: "Test User", email: "test@example.com" })
    );
  });
});
