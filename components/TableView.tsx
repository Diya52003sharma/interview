"use client";

import React from "react";
import { Patient, SortField, SortOrder } from "@/types";
import Avatar from "./Avatar";
import MedicalBadge from "./MedicalBadge";

interface TableViewProps {
  patients: Patient[];
  sortField: SortField;
  sortOrder: SortOrder;
  onSort: (field: SortField) => void;
}

const COLUMNS: { key: SortField | null; label: string }[] = [
  { key: "patient_id", label: "ID" },
  { key: "patient_name", label: "Name" },
  { key: "age", label: "Age" },
  { key: "medical_issue", label: "Medical Issue" },
  { key: null, label: "Address" },
  { key: null, label: "Phone Number" },
  { key: null, label: "Email ID" },
];

function SortIcon({ field, active, order }: { field: SortField | null; active: boolean; order: SortOrder }) {
  if (!field) return null;
  return (
    <span className="ml-1 inline-flex flex-col" style={{ lineHeight: 1 }}>
      <svg
        className={`w-2.5 h-2.5 ${active && order === "asc" ? "text-blue-600" : "text-gray-300"}`}
        viewBox="0 0 10 6" fill="currentColor"
      >
        <path d="M5 0L10 6H0z" />
      </svg>
      <svg
        className={`w-2.5 h-2.5 ${active && order === "desc" ? "text-blue-600" : "text-gray-300"}`}
        viewBox="0 0 10 6" fill="currentColor"
      >
        <path d="M5 6L0 0h10z" />
      </svg>
    </span>
  );
}

export default function TableView({ patients, sortField, sortOrder, onSort }: TableViewProps) {
  const formatId = (id: number) => `ID-${String(id).padStart(4, "0")}`;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            {COLUMNS.map((col) => (
              <th
                key={col.label}
                className={`text-left py-3 px-4 font-semibold text-blue-500 whitespace-nowrap ${
                  col.key ? "cursor-pointer select-none hover:text-blue-700" : ""
                }`}
                onClick={() => col.key && onSort(col.key)}
              >
                <span className="inline-flex items-center gap-1">
                  {col.label}
                  <SortIcon
                    field={col.key}
                    active={sortField === col.key}
                    order={sortOrder}
                  />
                </span>
              </th>
            ))}
            <th className="w-8" />
          </tr>
        </thead>
        <tbody>
          {patients.length === 0 ? (
            <tr>
              <td colSpan={8} className="text-center py-16 text-gray-400">
                No patients found
              </td>
            </tr>
          ) : (
            patients.map((patient) => {
              const contact = patient.contact[0];
              return (
                <tr
                  key={patient.patient_id}
                  className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors"
                >
                  <td className="py-3 px-4 text-gray-500 font-mono text-xs">
                    {formatId(patient.patient_id)}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={patient.patient_name} photoUrl={patient.photo_url} size={34} />
                      <span className="font-medium text-gray-800">{patient.patient_name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-700">{patient.age}</td>
                  <td className="py-3 px-4">
                    <MedicalBadge issue={patient.medical_issue} />
                  </td>
                  <td className="py-3 px-4 text-gray-600 max-w-[160px] truncate">
                    {contact?.address || (
                      <span className="text-red-400 font-medium">N/A</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    {contact?.number || (
                      <span className="text-red-400 font-medium">N/A</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-gray-600 max-w-[180px] truncate">
                    {contact?.email || (
                      <span className="text-red-400 font-medium">N/A</span>
                    )}
                  </td>
                  <td className="py-3 px-2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
