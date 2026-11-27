import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { Providers } from "./SiteShell";
import Landing from "./Component/Landing/Landing";
import About from "./Component/About/About";
import Projects from "./Component/Projects/Projects";
import HRMSPage from "./Component/Projects/HRMS/hrms";
import Career from "./Component/Career/Career";
import Contact from "./Component/Contact/Contact";
import NotFound from "./screens/NotFound";
import Legal from "./screens/Legal";
import AdminLogin from "./screens/AdminLogin";
import Admin from "./screens/Admin";
import userEvent from "@testing-library/user-event";

function Routed() {
  const pathname = usePathname();
  if (pathname === "/about") return <About />;
  if (pathname === "/projects") return <Projects />;
  if (pathname === "/projects/hrms") return <HRMSPage />;
  if (pathname === "/career") return <Career />;
  if (pathname === "/contact") return <Contact />;
  if (pathname === "/privacy") return <Legal kind="privacy" />;
  if (pathname === "/terms") return <Legal kind="terms" />;
  if (pathname === "/cookies") return <Legal kind="cookies" />;
  if (pathname === "/admin-login") return <AdminLogin />;
  if (pathname === "/admin") return <Admin />;
  if (pathname === "/") return <Landing />;
  return <NotFound />;
}

const renderAt = (path) => {
  window.history.pushState({}, "", path);
  return render(
    <Providers>
      <Routed />
    </Providers>
  );
};

describe("app shell", () => {
  test("renders without crashing", () => {
    renderAt("/");
    expect(document.body).toBeInTheDocument();
  });
});

describe("pages", () => {
  test("404 page renders a way home", () => {
    renderAt("/nope");
    expect(screen.getByText(/page not found/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /back to home/i })).toBeInTheDocument();
  });

  test.each([
    ["/privacy", /privacy policy/i],
    ["/terms", /terms of service/i],
    ["/cookies", /cookie policy/i],
  ])("legal page: %s", (path, heading) => {
    renderAt(path);
    expect(screen.getByRole("heading", { level: 1, name: heading })).toBeInTheDocument();
  });
});

describe("admin gate", () => {
  beforeEach(() => localStorage.clear());

  test("wrong password shows an inline error and does not log in", async () => {
    renderAt("/admin-login");
    await userEvent.type(screen.getByPlaceholderText(/enter password/i), "wrong");
    await userEvent.click(screen.getByRole("button", { name: /login/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/invalid password/i);
    expect(localStorage.getItem("admin")).toBeNull();
  });

  test("correct password logs in and opens the dashboard", async () => {
    renderAt("/admin-login");
    await userEvent.type(screen.getByPlaceholderText(/enter password/i), "aimantra123");
    await userEvent.click(screen.getByRole("button", { name: /login/i }));
    expect(await screen.findByText(/admin dashboard/i)).toBeInTheDocument();
    expect(localStorage.getItem("admin")).toBe("true");
  });

  test("dashboard redirects visitors who are not logged in", async () => {
    renderAt("/admin");
    expect(await screen.findByText(/admin login/i)).toBeInTheDocument();
  });
});

describe("every route renders real content", () => {
  test.each([
    ["/", /./],
    ["/about", /./],
    ["/projects", /./],
    ["/projects/hrms", /./],
    ["/career", /./],
    ["/contact", /start a conversation/i],
    ["/privacy", /privacy policy/i],
    ["/this-route-does-not-exist", /page not found/i],
  ])("%s", async (path, expected) => {
    const { container } = renderAt(path);
    expect(container.querySelector("main, section, div")).toBeTruthy();
    expect((await screen.findAllByText(expected)).length).toBeGreaterThan(0);
    expect(container.querySelector("hrms")).toBeNull();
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
    await userEvent.click(screen.getByRole("button", { name: /send message ↗/i }));

    expect(await screen.findByText(/message received/i)).toBeInTheDocument();
    expect(spy).toHaveBeenCalledWith(
      "contact",
      expect.objectContaining({ name: "Test User", email: "test@example.com" })
    );
    spy.mockRestore();
  });
});
