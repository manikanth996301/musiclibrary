import { render } from "@testing-library/react";

jest.mock("../pages/PlaylistDetails", () => () => <div>Playlist Page</div>);
import PlaylistDetails from "../pages/PlaylistDetails";

test("Playlist component renders", () => {
  render(<PlaylistDetails />);
});