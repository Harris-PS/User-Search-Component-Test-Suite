import { render, screen } from "@testing-library/react";
import TableData from "./TableData";

test("renders search input", () => {
  render(<TableData />);

  const input = screen.getByPlaceholderText("Enter the name");

  expect(input).toBeInTheDocument();
});