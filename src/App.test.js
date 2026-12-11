import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("renders two initial counters", () => {
  render(<App />);

  expect(
    screen.getAllByRole("button", { name: "Reset" })
  ).toHaveLength(2);
});

test("adds a new counter", () => {
  render(<App />);

  fireEvent.click(
    screen.getByRole("button", { name: "Add Counter" })
  );

  expect(
    screen.getAllByRole("button", { name: "Reset" })
  ).toHaveLength(3);
});

test("increments the first counter independently", () => {
  render(<App />);

  fireEvent.click(
    screen.getAllByRole("button", { name: "+" })[0]
  );

  expect(screen.getByText("1")).toBeInTheDocument();
  expect(screen.getByText("4")).toBeInTheDocument();
});

test("resets the second counter", () => {
  render(<App />);

  fireEvent.click(
    screen.getAllByRole("button", { name: "Reset" })[1]
  );

  expect(screen.getAllByText("0")).toHaveLength(2);
  expect(screen.queryByText("4")).not.toBeInTheDocument();
});
