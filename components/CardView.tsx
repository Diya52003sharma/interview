"use client";

import React from "react";
import { Patient } from "@/types";
import Avatar from "./Avatar";
import MedicalBadge from "./MedicalBadge";

interface CardViewProps {
  patients: Patient[];
}
export default function CardView({ patients }: CardViewProps) {
  const formatId = (id: number) => `ID-${String(id).padStart(4, "0")}`;
  if (patients.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">No patients found</div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
      {patients.map((patient) => {
        const contact = patient.contact[0];
        return (
          <div
            key={patient.patient_id}
            className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <Avatar name={patient.patient_name} photoUrl={patient.photo_url} size={40} />
                <div>
                  <p className="font-semibold text-gray-800 text-sm leading-tight">
                    {patient.patient_name}
                  </p>
                  <p className="text-xs text-gray-400 font-mono">{formatId(patient.patient_id)}</p>
                </div>
              </div>
              <svg
                className="w-4 h-4 text-gray-300 group-hover:text-blue-500 transition-colors mt-0.5"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>

            {/* Badge + Age */}
            <div className="flex items-center justify-between mb-3">
              <MedicalBadge issue={patient.medical_issue} />
              <span className="text-sm text-gray-500">Age: <strong className="text-gray-700">{patient.age}</strong></span>
            </div>
            <div className="space-y-1.5 text-xs text-gray-500">
              <div className="flex items-start gap-1.5">
                <svg className="w-3.5 h-3.5 mt-0.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="truncate">
                  {contact?.address || <span className="text-red-400">N/A</span>}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{contact?.number || <span className="text-red-400">N/A</span>}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="truncate">
                  {contact?.email || <span className="text-red-400">N/A</span>}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
