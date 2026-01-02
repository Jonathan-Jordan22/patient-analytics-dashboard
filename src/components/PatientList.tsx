import React from "react";
import type { Patient } from "../types";

interface PatientListProps {
  patients: Patient[];
  loading?: boolean;
}

const PatientList: React.FC<PatientListProps> = ({ patients, loading }) => {
  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 bg-gray-200 rounded"></div>
        ))}
      </div>
    );
  }

  if (patients.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No patients found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {patients.map((patient) => (
        <div
          key={patient.id}
          className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900">
                {patient.firstName} {patient.lastName}
              </h3>
              <div className="mt-2 space-y-1 text-sm text-gray-600">
                <div>
                  <span className="font-medium">DOB:</span>{" "}
                  {new Date(patient.dateOfBirth).toLocaleDateString()}
                </div>
                <div>
                  <span className="font-medium">Gender:</span>{" "}
                  <span className="capitalize">{patient.gender}</span>
                </div>
                <div>
                  <span className="font-medium">Email:</span> {patient.email}
                </div>
                <div>
                  <span className="font-medium">Phone:</span> {patient.phone}
                </div>
              </div>
            </div>
            <div className="ml-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">👤</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PatientList;
