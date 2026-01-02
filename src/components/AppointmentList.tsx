import React from "react";
import type { Appointment } from "../types";

interface AppointmentListProps {
  appointments: Appointment[];
  loading?: boolean;
}

const statusColors = {
  scheduled: "bg-blue-100 text-blue-800",
  confirmed: "bg-green-100 text-green-800",
  "in-progress": "bg-yellow-100 text-yellow-800",
  completed: "bg-gray-100 text-gray-800",
  cancelled: "bg-red-100 text-red-800",
};

const AppointmentList: React.FC<AppointmentListProps> = ({
  appointments,
  loading,
}) => {
  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 bg-gray-200 rounded"></div>
        ))}
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No appointments found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {appointments.map((appointment) => (
        <div
          key={appointment.id}
          className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3">
                <h3 className="text-lg font-semibold text-gray-900">
                  {appointment.patientName}
                </h3>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    statusColors[appointment.status]
                  }`}
                >
                  {appointment.status}
                </span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                  <span className="font-medium">Date:</span>{" "}
                  {new Date(appointment.date).toLocaleDateString()}
                </div>
                <div>
                  <span className="font-medium">Time:</span> {appointment.time}
                </div>
                <div>
                  <span className="font-medium">Type:</span>{" "}
                  <span className="capitalize">{appointment.type}</span>
                </div>
                <div>
                  <span className="font-medium">Provider:</span>{" "}
                  {appointment.provider}
                </div>
              </div>
              {appointment.notes && (
                <p className="mt-2 text-sm text-gray-500 italic">
                  {appointment.notes}
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AppointmentList;
