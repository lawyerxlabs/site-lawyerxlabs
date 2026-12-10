import { Navigate, Route, Routes, useLocation } from "react-router-dom"
import App from "./App"
import { Shell } from "./components/Shell"
import { JobPlayground } from "./pages/JobPlayground"
import { Commitments } from "./pages/Commitments"
import { PublicPage } from "./pages/PublicPage"
import { Playground } from "./pages/Playground"
import { AccessPending, Login } from "./pages/Auth"
import { surface } from "./surface"
import { TierProvider } from "./lib/useTier"
import type { WorkflowId } from "./lib/workflows"
import { AboutCompany, CompareCosts, AliaserPage, CompanyHome, CompanyNotFound, LawLibraryPage, LegalXPage, LinchPinPage, LaunchMCPPage, LawyerLabPage, McpLanding, OurApproach, SetupPage } from "./pages/Umbrella"

function RedirectToOurApproach() {
  const { hash } = useLocation()
  return <Navigate to={`/our-approach/${hash}`} replace />
}

function Mvp() {
  return <App />
}

export function AppRoutes() {
  // One auth owner for the whole route tree, so logout gates every mounted flow at once.
  return <TierProvider><Routes>
    <Route path="/" element={surface.id === "lawyerlab" ? <CompanyHome /> : <Navigate to={surface.home} replace />} />
    <Route path="/linchpin/" element={<LinchPinPage />} />
    <Route path="/legalx/" element={<LegalXPage />} />
    <Route path="/aliaser/" element={<AliaserPage />} />
    <Route path="/lawlibrarymcp/" element={<LawLibraryPage />} />
    <Route path="/draftsperson/" element={<Navigate to="/#products" replace />} />
    <Route path="/launchmcp/" element={<LaunchMCPPage />} />
    <Route path="/lawyerlab/" element={<LawyerLabPage />} />
    <Route path="/mcp/" element={<McpLanding />} />
    <Route path="/products/" element={<Navigate to="/#products" replace />} />
    <Route path="/products/linchpin/" element={<Navigate to="/linchpin/" replace />} />
    <Route path="/products/legalx/" element={<Navigate to="/legalx/" replace />} />
    <Route path="/products/aliaser/" element={<Navigate to="/aliaser/" replace />} />
    <Route path="/products/lawlibrarymcp/" element={<Navigate to="/lawlibrarymcp/" replace />} />
    <Route path="/products/draftsperson/" element={<Navigate to="/#products" replace />} />
    <Route path="/products/launchmcp/" element={<Navigate to="/launchmcp/" replace />} />
    <Route path="/products/lawyerlab/" element={<Navigate to="/lawyerlab/" replace />} />
    <Route path="/products/mcp/" element={<Navigate to="/mcp/" replace />} />
    <Route path="/our-approach/" element={<OurApproach />} />
    <Route path="/compare-costs/" element={<CompareCosts />} />
    <Route path="/data-and-costs/" element={<RedirectToOurApproach />} />
    <Route path="/setup/" element={<SetupPage />} />
    <Route path="/about/" element={<AboutCompany />} />
    {surface.id === "lawyerlab" && <>
      <Route path="/example/" element={<PublicPage page="example" />} />
      <Route path="/faq/" element={<PublicPage page="faq" />} />
      <Route path="/privacy/" element={<PublicPage page="privacy" />} />
      <Route path="/terms/" element={<PublicPage page="terms" />} />
    </>}
    <Route path="/login/" element={<Login />} />
    <Route path="/access-pending/" element={<AccessPending />} />
    <Route path="/commitments/" element={surface.id === "lawyerlab" ? <Commitments /> : <Navigate to={surface.home} replace />} />
    <Route path="/work-with-us/" element={surface.id === "lawyerlab" ? <Navigate to="/setup/" replace /> : <Navigate to={surface.home} replace />} />
    <Route path="/mvp/" element={surface.id === "lawyerlab" ? <Mvp /> : <Navigate to={surface.home} replace />} />
    <Route path="/mvp/transaction-intake" element={<LegacyWorkflowRedirect id="term-isolation" />} />
    <Route path="/playground/" element={<Playground />} />
    <Route path="/playground/transaction-intake" element={<LegacyWorkflowRedirect id="term-isolation" />} />
    <Route path="/playground/jobs/:jobId" element={<JobPlayground />} />
    <Route path="/playground/hr/hiring" element={<LegacyWorkflowRedirect id="hr-hiring" />} />
    <Route path="/mvp/hr/hiring" element={<LegacyWorkflowRedirect id="hr-hiring" />} />
    <Route path="/app/" element={surface.id === "lawyerlab" ? <Navigate to="/mvp/" replace /> : <Navigate to={surface.home} replace />} />
    <Route path="/app/jobs/:jobId" element={<LegacyJobRedirect />} />
    <Route path="*" element={surface.id === "lawyerlab" ? <CompanyNotFound /> : <Shell><NotFound /></Shell>} />
  </Routes></TierProvider>
}

// Legacy workflow links only land on a workflow the active surface owns; otherwise the surface home.
function LegacyWorkflowRedirect({ id }: { id: WorkflowId }) {
  const owned = surface.workflows.includes(id)
  return <Navigate to={owned ? `/playground/?workflow=${id}` : surface.home} replace />
}

function LegacyJobRedirect() {
  return <Navigate to={`/playground/jobs/${window.location.pathname.split("/").pop()}`} replace />
}

function NotFound() {
  return <section className="playground-empty"><h1>Page not found</h1><p>Return to the MVP upload or playground.</p></section>
}
