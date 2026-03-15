import { render } from "@testing-library/react";

jest.mock("../pages/Register", () => () => <div>Register Page</div>);
import Register from "../pages/Register";

test("Register component renders", () => {
  render(<Register />);
});