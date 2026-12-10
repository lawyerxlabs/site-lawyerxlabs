import { useState } from "react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type FieldDef = readonly [key: Field, label: string, help: string]
type Field =
  | "users"
  | "practice"
  | "currentAi"
  | "email"
  | "retained"
  | "setup"
  | "hosting"
  | "ai"
  | "support"
  | "modules"

const currentFields: readonly FieldDef[] = [
  ["users", "Number of users", "Include everyone whose software costs you are comparing."],
  ["practice", "Practice management / month", "Your firm’s current total for matters, tasks, billing and related tools."],
  ["currentAi", "AI tools / month", "Your firm’s current AI subscriptions and usage charges."],
  ["email", "Email and contact management / month", "Your firm’s current email, contacts and CRM costs. Count bundled tools only once."],
]

const proposedFields: readonly FieldDef[] = [
  ["retained", "Subscriptions you will keep / month", "Include tools the proposed setup will not replace (for example, email)."],
  ["setup", "Setup, migration and training / once", "Include provider fees and the cost of your team’s time."],
  ["hosting", "Hosting and backups / month", "Include server infrastructure, storage and backup services."],
  ["ai", "AI usage / month", "Estimate direct AI usage across the firm, including any AI seats."],
  ["support", "Maintenance and support / month", "Include updates, your chosen IT provider and internal administration."],
  ["modules", "Paid software and modules / month", "Include any separate licence charges for optional modules you choose."],
]

const allFields: readonly FieldDef[] = [...currentFields, ...proposedFields]

const emptyValues: Record<Field, string> = {
  users: "5",
  practice: "",
  currentAi: "",
  email: "",
  retained: "",
  setup: "",
  hosting: "",
  ai: "",
  support: "",
  modules: "",
}

// Editable illustrative assumptions for a 5-lawyer firm (CAD, before tax) — never a quote.
const exampleValues: Record<Field, string> = {
  users: "5",
  practice: "600",
  currentAi: "250",
  email: "150",
  retained: "150",
  setup: "3500",
  hosting: "120",
  ai: "150",
  support: "150",
  modules: "0",
}

const money = (value: number) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 2 }).format(value)

export function CostCalculator({ showDiscussLink = false }: { showDiscussLink?: boolean }) {
  const [values, setValues] = useState<Record<Field, string>>(emptyValues)
  const [usingExample, setUsingExample] = useState(false)

  const valid = allFields.every(
    ([key]) =>
      values[key].trim() !== "" &&
      Number.isFinite(Number(values[key])) &&
      Number(values[key]) >= (key === "users" ? 1 : 0) &&
      (key !== "users" || Number.isInteger(Number(values[key]))),
  )

  const currentAnnual = (Number(values.practice) + Number(values.currentAi) + Number(values.email)) * 12
  const ongoing =
    (Number(values.retained) + Number(values.hosting) + Number(values.ai) + Number(values.support) + Number(values.modules)) * 12
  const firstYear = ongoing + Number(values.setup)
  const difference = (cost: number) =>
    cost === currentAnnual
      ? "Same estimated cost"
      : `${money(Math.abs(currentAnnual - cost))} ${cost < currentAnnual ? "lower" : "higher"} than current spending`

  const updateField = (key: Field, next: string) => {
    setUsingExample(false)
    setValues(prev => ({ ...prev, [key]: next }))
  }

  const renderGroup = (title: string, note: string, group: readonly FieldDef[]) => (
    <fieldset className="cost-calculator-group">
      <legend>{title}</legend>
      <p className="cost-calculator-group-note">{note}</p>
      <div className="cost-calculator-group-fields">
        {group.map(([key, label, help]) => (
          <div key={key} className="cost-calculator-field">
            <Label htmlFor={`cost-${key}`}>{label}</Label>
            <Input
              id={`cost-${key}`}
              type="number"
              min={key === "users" ? 1 : 0}
              step={key === "users" ? 1 : "0.01"}
              required
              value={values[key]}
              aria-describedby={`cost-${key}-help`}
              onChange={event => updateField(key, event.target.value)}
            />
            <p id={`cost-${key}-help`}>{help}</p>
          </div>
        ))}
      </div>
    </fieldset>
  )

  return (
    <div className="cost-calculator">
      <div className="cost-calculator-toolbar">
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            setValues(exampleValues)
            setUsingExample(true)
          }}
        >
          Load 5-lawyer example
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            setValues(emptyValues)
            setUsingExample(false)
          }}
        >
          Clear amounts
        </Button>
        {usingExample && (
          <p className="cost-calculator-example-note">
            Showing an editable 5-lawyer illustration (CAD, before tax). Replace any figure with your firm’s actual bills or quotes.
          </p>
        )}
      </div>

      <div className="cost-calculator-groups">
        {renderGroup("1. Current monthly tools", "Enter whole-firm monthly totals for the software you pay for today.", currentFields)}
        {renderGroup("2. Estimated firm-owned setup", "Estimate the setup, hosting, AI and support costs of running your own stack.", proposedFields)}
      </div>

      <div className="cost-calculator-results" role="status" aria-live="polite" aria-atomic="true">
        <h3>Estimated cost</h3>
        {valid ? (
          <>
            <dl className="company-costs cost-calculator-summary">
              <div>
                <dt>Current annual spending</dt>
                <dd>{money(currentAnnual)}</dd>
              </div>
              <div>
                <dt>Estimated first-year cost</dt>
                <dd>
                  <strong>{money(firstYear)}</strong>
                  <br />
                  {difference(firstYear)}
                </dd>
              </div>
              <div>
                <dt>Estimated ongoing annual cost</dt>
                <dd>
                  <strong>{money(ongoing)}</strong>
                  <br />
                  {difference(ongoing)}
                </dd>
              </div>
              <div>
                <dt>Ongoing cost per user / month</dt>
                <dd>{money(ongoing / 12 / Number(values.users))}</dd>
              </div>
            </dl>
            <p className="cost-calculator-footnote">
              Assumes flat monthly spending for 12 months, before tax. First year includes the one-time setup amount; later years exclude it.
            </p>
          </>
        ) : (
          <p>
            Enter every amount to see the comparison, or select <strong>Load 5-lawyer example</strong> to start from editable assumptions. Use 0 only where you expect no cost. Users must be a whole number of at least 1; costs must be zero or greater.
          </p>
        )}
      </div>

      {showDiscussLink && (
        <div className="cost-calculator-next">
          <Button asChild>
            <Link to="/setup/">Discuss your estimate</Link>
          </Button>
          <p>Optional—nothing you enter above is saved or sent. We can review your assumptions and scope together on a call.</p>
        </div>
      )}
    </div>
  )
}
