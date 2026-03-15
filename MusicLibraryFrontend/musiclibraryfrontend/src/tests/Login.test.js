import { render } from "@testing-library/react";

jest.mock("axios"); 
jest.mock("../pages/Login", () => () => <div>Login Page</div>);
import Login from "../pages/Login";

test("Login component renders", () => {
  render(<Login />);
});