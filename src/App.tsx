import { useState, useMemo } from "react";
import Header from "./components/Header";
import TabNavigation from "./components/TabNavigation";
import StatCard from "./components/StatCard";
import PatientList from "./components/PatientList";
import AppointmentList from "./components/AppointmentList";
import TestResultList from "./components/TestResultList";
import LoadingSpinner from "./components/LoadingSpinner";
import VitalsChart from "./components/VitalsChart";
import AppointmentChart from "./components/AppointmentChart";
import TestStatusChart from "./components/TestStatusChart";
import FilterBar from "./components/FilterBar";
import ExportButtons from "./components/ExportButtons";
import {
  usePatients,
  useAppointments,
  useTestResults,
} from "./hooks/useFirebase";
import {
  filterAndSortAppointments,
  filterAndSortTests,
  filterAndSortPatients,
} from "./utils/filters";
import {
  exportPatientsToCSV,
  exportPatientsToPDF,
  exportAppointmentsToCSV,
  exportAppointmentsToPDF,
  exportTestResultsToCSV,
  exportTestResultsToPDF,
} from "./utils/exportData";

function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const { patients, loading: patientsLoading } = usePatients();
  const { appointments, loading: appointmentsLoading } = useAppointments();
  const { tests, loading: testsLoading } = useTestResults();

  // Filter and sort state
  const [appointmentSearch, setAppointmentSearch] = useState("");
  const [appointmentStatus, setAppointmentStatus] = useState("all");
  const [appointmentType, setAppointmentType] = useState("all");
  const [appointmentSort, setAppointmentSort] = useState("date");
  const [appointmentSortOrder, setAppointmentSortOrder] = useState<
    "asc" | "desc"
  >("desc");

  const [testSearch, setTestSearch] = useState("");
  const [testStatus, setTestStatus] = useState("all");
  const [testType, setTestType] = useState("all");
  const [testSort, setTestSort] = useState("date");
  const [testSortOrder, setTestSortOrder] = useState<"asc" | "desc">("desc");

  const [patientSearch, setPatientSearch] = useState("");
  const [patientSort, setPatientSort] = useState("name");
  const [patientSortOrder, setPatientSortOrder] = useState<"asc" | "desc">(
    "asc"
  );

  // Filtered and sorted data
  const filteredAppointments = useMemo(
    () =>
      filterAndSortAppointments(
        appointments,
        appointmentSearch,
        appointmentStatus,
        appointmentType,
        appointmentSort,
        appointmentSortOrder
      ),
    [
      appointments,
      appointmentSearch,
      appointmentStatus,
      appointmentType,
      appointmentSort,
      appointmentSortOrder,
    ]
  );

  const filteredTests = useMemo(
    () =>
      filterAndSortTests(
        tests,
        testSearch,
        testStatus,
        testType,
        testSort,
        testSortOrder
      ),
    [tests, testSearch, testStatus, testType, testSort, testSortOrder]
  );

  const filteredPatients = useMemo(
    () =>
      filterAndSortPatients(
        patients,
        patientSearch,
        patientSort,
        patientSortOrder
      ),
    [patients, patientSearch, patientSort, patientSortOrder]
  );

  // Calculate stats
  const todayAppointments = appointments.filter((apt) => {
    const today = new Date();
    const aptDate = new Date(apt.date);
    return aptDate.toDateString() === today.toDateString();
  }).length;

  const pendingTests = tests.filter((test) => test.status === "pending").length;
  const criticalAlerts = tests.filter(
    (test) =>
      test.status === "completed" &&
      test.result.toLowerCase().includes("abnormal")
  ).length;

  // Prepare chart data
  const vitalsData = {
    dates: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    heartRate: [72, 75, 71, 78, 74, 73, 76],
    bloodPressure: [120, 118, 122, 119, 121, 120, 118],
    temperature: [98.6, 98.4, 98.7, 98.5, 98.6, 98.5, 98.6],
  };

  const appointmentChartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    scheduled:
      appointments.filter((apt) => apt.status === "scheduled").length > 0
        ? [3, 5, 4, 6, 5]
        : [0, 0, 0, 0, 0],
    completed:
      appointments.filter((apt) => apt.status === "completed").length > 0
        ? [2, 4, 3, 5, 4]
        : [0, 0, 0, 0, 0],
    cancelled:
      appointments.filter((apt) => apt.status === "cancelled").length > 0
        ? [1, 0, 1, 0, 1]
        : [0, 0, 0, 0, 0],
  };

  const testStatusData = {
    pending: tests.filter((test) => test.status === "pending").length,
    completed: tests.filter((test) => test.status === "completed").length,
    reviewed: tests.filter((test) => test.status === "reviewed").length,
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "patients", label: "Patients", icon: "👥" },
    { id: "appointments", label: "Appointments", icon: "📅" },
    { id: "tests", label: "Test Results", icon: "🧪" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <TabNavigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "overview" && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard
                title="Total Patients"
                value={patients.length}
                icon={<span className="text-2xl">👥</span>}
                color="blue"
                trend={{ value: 12, isPositive: true }}
              />
              <StatCard
                title="Today's Appointments"
                value={todayAppointments}
                icon={<span className="text-2xl">📅</span>}
                color="green"
              />
              <StatCard
                title="Pending Tests"
                value={pendingTests}
                icon={<span className="text-2xl">🧪</span>}
                color="yellow"
              />
              <StatCard
                title="Critical Alerts"
                value={criticalAlerts}
                icon={<span className="text-2xl">⚠️</span>}
                color="red"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Recent Appointments
                </h2>
                {appointmentsLoading ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  <AppointmentList appointments={appointments.slice(0, 3)} />
                )}
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Recent Test Results
                </h2>
                {testsLoading ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  <div className="space-y-3">
                    {tests.slice(0, 5).map((test) => (
                      <div
                        key={test.id}
                        className="border-l-4 border-blue-500 pl-4 py-2"
                      >
                        <div className="font-medium text-gray-900">
                          {test.testName}
                        </div>
                        <div className="text-sm text-gray-600">
                          {test.patientName}
                        </div>
                        <div className="text-xs text-gray-500">
                          {new Date(test.date).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <VitalsChart data={vitalsData} />
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <AppointmentChart data={appointmentChartData} />
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <TestStatusChart data={testStatusData} />
              </div>
            </div>
          </div>
        )}

        {activeTab === "patients" && (
          <div>
            <FilterBar
              searchQuery={patientSearch}
              onSearchChange={setPatientSearch}
              statusFilter="all"
              onStatusChange={() => {}}
              sortBy={patientSort}
              onSortChange={setPatientSort}
              sortOrder={patientSortOrder}
              onSortOrderChange={setPatientSortOrder}
              statusOptions={[]}
            />
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">
                  All Patients
                </h2>
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-gray-600">
                    Showing: {filteredPatients.length} of {patients.length}
                  </div>
                  <ExportButtons
                    onExportCSV={() => exportPatientsToCSV(filteredPatients)}
                    onExportPDF={() => exportPatientsToPDF(filteredPatients)}
                  />
                </div>
              </div>
              {patientsLoading ? (
                <LoadingSpinner />
              ) : (
                <PatientList patients={filteredPatients} />
              )}
            </div>
          </div>
        )}

        {activeTab === "appointments" && (
          <div>
            <FilterBar
              searchQuery={appointmentSearch}
              onSearchChange={setAppointmentSearch}
              statusFilter={appointmentStatus}
              onStatusChange={setAppointmentStatus}
              typeFilter={appointmentType}
              onTypeChange={setAppointmentType}
              sortBy={appointmentSort}
              onSortChange={setAppointmentSort}
              sortOrder={appointmentSortOrder}
              onSortOrderChange={setAppointmentSortOrder}
              statusOptions={[
                "scheduled",
                "confirmed",
                "in-progress",
                "completed",
                "cancelled",
              ]}
              typeOptions={[
                "checkup",
                "follow-up",
                "emergency",
                "consultation",
                "procedure",
              ]}
            />
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">
                  All Appointments
                </h2>
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-gray-600">
                    Showing: {filteredAppointments.length} of{" "}
                    {appointments.length}
                  </div>
                  <ExportButtons
                    onExportCSV={() =>
                      exportAppointmentsToCSV(filteredAppointments)
                    }
                    onExportPDF={() =>
                      exportAppointmentsToPDF(filteredAppointments)
                    }
                  />
                </div>
              </div>
              {appointmentsLoading ? (
                <LoadingSpinner />
              ) : (
                <AppointmentList appointments={filteredAppointments} />
              )}
            </div>
          </div>
        )}

        {activeTab === "tests" && (
          <div>
            <FilterBar
              searchQuery={testSearch}
              onSearchChange={setTestSearch}
              statusFilter={testStatus}
              onStatusChange={setTestStatus}
              typeFilter={testType}
              onTypeChange={setTestType}
              sortBy={testSort}
              onSortChange={setTestSort}
              sortOrder={testSortOrder}
              onSortOrderChange={setTestSortOrder}
              statusOptions={["pending", "completed", "reviewed"]}
              typeOptions={["blood", "urine", "imaging", "biopsy", "other"]}
            />
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">
                  Test Results
                </h2>
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-gray-600">
                    Showing: {filteredTests.length} of {tests.length}
                  </div>
                  <ExportButtons
                    onExportCSV={() => exportTestResultsToCSV(filteredTests)}
                    onExportPDF={() => exportTestResultsToPDF(filteredTests)}
                  />
                </div>
              </div>
              {testsLoading ? (
                <LoadingSpinner />
              ) : (
                <TestResultList tests={filteredTests} />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
