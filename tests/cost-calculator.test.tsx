// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { CostCalculator } from "@/components/CostCalculator"

afterEach(cleanup)

function fill() {
  const amounts = [5, 600, 300, 100, 200, 3000, 100, 150, 50, 0]
  screen.getAllByRole("spinbutton").forEach((input, index) => fireEvent.change(input, { target: { value: String(amounts[index]) } }))
}

it("requires explicit costs and includes retained subscriptions and setup in the correct periods", () => {
  render(<CostCalculator />)
  expect(screen.getByRole("status")).toHaveTextContent("Enter every amount")
  fill()
  const result = screen.getByRole("status")
  expect(result).toHaveTextContent("$12,000.00")
  expect(result).toHaveTextContent("$9,000.00")
  expect(result).toHaveTextContent("$6,000.00")
  expect(result).toHaveTextContent("$100.00")
  expect(result).toHaveTextContent("$3,000.00 lower")
  expect(result).toHaveTextContent("$6,000.00 lower")
})

it("reports higher costs and equal costs without promising savings", () => {
  render(<CostCalculator />)
  fill()
  fireEvent.change(screen.getByLabelText("Setup, migration and training / once"), { target: { value: "6000" } })
  expect(screen.getByRole("status")).toHaveTextContent("Same estimated cost")
  fireEvent.change(screen.getByLabelText("Hosting and backups / month"), { target: { value: "1100" } })
  expect(screen.getByRole("status")).toHaveTextContent("higher than current spending")
})

it("withholds results for missing, negative or fractional user inputs and allows explicit zero costs", () => {
  render(<CostCalculator />)
  fill()
  const users = screen.getByLabelText("Number of users")
  for (const value of ["0", "1.5", "-1", ""]) {
    fireEvent.change(users, { target: { value } })
    expect(screen.getByRole("status")).toHaveTextContent("Enter every amount")
  }
  fireEvent.change(users, { target: { value: "1" } })
  const hosting = screen.getByLabelText("Hosting and backups / month")
  for (const value of ["-1", ""]) {
    fireEvent.change(hosting, { target: { value } })
    expect(screen.getByRole("status")).toHaveTextContent("Enter every amount")
  }
  screen.getAllByRole("spinbutton").slice(1).forEach(input => fireEvent.change(input, { target: { value: "0" } }))
  expect(screen.getByRole("status")).toHaveTextContent("Same estimated cost")
})

it("loads and clears an editable 5-lawyer example without hiding assumptions", () => {
  render(<CostCalculator />)
  fireEvent.click(screen.getByRole("button", { name: "Load 5-lawyer example" }))
  expect(screen.getByText(/editable 5-lawyer illustration/i)).toBeTruthy()
  const result = screen.getByRole("status")
  expect(result).toHaveTextContent("$12,000.00")
  expect(result).toHaveTextContent("$10,340.00")
  expect(result).toHaveTextContent("$6,840.00")
  expect(result).toHaveTextContent("$114.00")
  fireEvent.click(screen.getByRole("button", { name: "Clear amounts" }))
  expect(screen.getByRole("status")).toHaveTextContent("Enter every amount")
})
