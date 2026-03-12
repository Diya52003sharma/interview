import { NextRequest, NextResponse } from "next/server";
import { readFileSync } from "fs";
import { join } from "path";
import { Patient } from "@/types";
let cachedData: Patient[] | null = null;

function getData(): Patient[] {
  if (cachedData) return cachedData;
  const filePath = join(process.cwd(), "data", "MOCK_DATA.json");
  const raw = readFileSync(filePath, "utf-8");
  cachedData = JSON.parse(raw) as Patient[];
  return cachedData;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search") || "";
    const medicalIssue = searchParams.get("medicalIssue") || "";
    const ageRange = searchParams.get("ageRange") || "";
    const sortField = searchParams.get("sortField") || "patient_id";
    const sortOrder = searchParams.get("sortOrder") || "asc";

    let patients = getData();
    if (search.trim()) {
      const q = search.toLowerCase();
      patients = patients.filter(
        (p) =>
          p.patient_name.toLowerCase().includes(q) ||
          p.medical_issue.toLowerCase().includes(q) ||
          p.contact[0]?.email?.toLowerCase().includes(q) ||
          p.contact[0]?.address?.toLowerCase().includes(q)
      );
    }
    if (medicalIssue) {
      patients = patients.filter(
        (p) => p.medical_issue.toLowerCase() === medicalIssue.toLowerCase()
      );
    }
    if (ageRange) {
      const ranges: Record<string, [number, number]> = {
        "0-18": [0, 18],
        "19-35": [19, 35],
        "36-60": [36, 60],
        "61-80": [61, 80],
        "81+": [81, 200],
      };
      const range = ranges[ageRange];
      if (range) {
        patients = patients.filter((p) => p.age >= range[0] && p.age <= range[1]);
      }
    }
    patients = [...patients].sort((a, b) => {
      let valA: string | number = "";
      let valB: string | number = "";

      if (sortField === "patient_name") {
        valA = a.patient_name.toLowerCase();
        valB = b.patient_name.toLowerCase();
      } else if (sortField === "age") {
        valA = a.age;
        valB = b.age;
      } else if (sortField === "medical_issue") {
        valA = a.medical_issue.toLowerCase();
        valB = b.medical_issue.toLowerCase();
      } else {
        valA = a.patient_id;
        valB = b.patient_id;
      }

      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
    const total = patients.length;
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;
    const paginated = patients.slice(offset, offset + limit);

    return NextResponse.json({
      data: paginated,
      total,
      page,
      limit,
      totalPages,
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch patients" },
      { status: 500 }
    );
  }
}
