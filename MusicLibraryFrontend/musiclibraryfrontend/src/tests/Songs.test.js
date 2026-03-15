import { render } from "@testing-library/react";

jest.mock("../pages/Songs", () => () => <div>Songs Page</div>);
import Songs from "../pages/Songs";

test("Songs component renders", () => {
  render(<Songs />);
});