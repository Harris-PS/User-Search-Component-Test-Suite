import { render, screen } from "@testing-library/react";
import { fireEvent } from "@testing-library/react";
import TableData from "./TableData.jsx"

test("typing updates the input", () => {
  render(<TableData />);

  const input = screen.getByPlaceholderText("Enter the name");

  fireEvent.change(input, { target: { value: "john" } });

  expect(input.value).toBe("john");
});


test("filtering logic", () => {
  const users = ["John", "Alice", "Bob"];
  const search = "jo";

  const filtered = users.filter(name =>
    name.toLowerCase().includes(search.toLowerCase())
  );

  expect(filtered).toEqual(["John"]);
});