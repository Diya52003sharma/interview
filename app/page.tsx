"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { Patient, PatientsApiResponse, FilterState, SortField, SortOrder } from "@/types";
import { useDebounce } from "@/hooks/useDebounce";
import TableView from "@/components/TableView";
import CardView from "@/components/CardView";
import Pagination from "@/components/Pagination";
import { Search, Filter, Download, LayoutGrid, List, SlidersHorizontal, ChevronDown, X } from "lucide-react";

const MEDICAL_ISSUES = [
  "fever", "headache", "sore throat", "sprained ankle",
  "rash", "ear infection", "sinusitis", "allergic reaction",
];
const AGE_RANGES = ["0-18", "19-35", "36-60", "61-80", "81+"];
const SORT_OPTIONS: { value: SortField; label: string }[] = [
  { value: "patient_id", label: "ID" },
  { value: "patient_name", label: "Name" },
  { value: "age", label: "Age" },
  { value: "medical_issue", label: "Medical Issue" },
];

export default function PatientDirectoryPage() {
  const [activeView, setActiveView] = useState<"table" | "card">("table");
  const [patients, setPatients] = useState<Patient[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 400);

  const [filters, setFilters] = useState<FilterState>({ medicalIssue: "", ageRange: "" });
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  const [sortField, setSortField] = useState<SortField>("patient_id");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [sortField2, setSortField2] = useState<SortField>("patient_name");
  const [sortOrder2, setSortOrder2] = useState<SortOrder>("asc");

  const [page, setPage] = useState(1);
  const LIMIT = 10;

  const activeFilters: { key: keyof FilterState; label: string }[] = [];
  if (filters.medicalIssue) activeFilters.push({ key: "medicalIssue", label: filters.medicalIssue });
  if (filters.ageRange) activeFilters.push({ key: "ageRange", label: `Age: ${filters.ageRange}` });

  const removeFilter = (key: keyof FilterState) => {
    setFilters((prev) => ({ ...prev, [key]: "" }));
    setPage(1);
  };

  const fetchPatients = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(LIMIT),
        search: debouncedSearch,
        medicalIssue: filters.medicalIssue,
        ageRange: filters.ageRange,
        sortField,
        sortOrder,
      });

      const res = await fetch(`/api/patients?${params}`);
      if (!res.ok) throw new Error("Failed to fetch");

      const data: PatientsApiResponse = await res.json();
      setPatients(data.data);
      setTotal(data.total);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, filters, sortField, sortOrder]);

  useEffect(() => { fetchPatients(); }, [fetchPatients]);
  useEffect(() => { setPage(1); }, [debouncedSearch, filters]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setShowFilterPanel(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] text-slate-900 font-sans pb-12">
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/80 border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">Patient Directory</h1>
            <p className="text-xs font-medium text-blue-600 uppercase tracking-wider">{total} Total Records</p>
          </div>
          
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setActiveView("table")}
              className={`flex items-center gap-2 px-4 py-1.5 text-sm font-semibold rounded-lg transition-all ${
                activeView === "table" ? "bg-white shadow-sm text-blue-600" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <List size={16} /> Table
            </button>
            <button
              onClick={() => setActiveView("card")}
              className={`flex items-center gap-2 px-4 py-1.5 text-sm font-semibold rounded-lg transition-all ${
                activeView === "card" ? "bg-white shadow-sm text-blue-600" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <LayoutGrid size={16} /> Cards
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 mt-8">
        {/* ── Action Bar ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6">
          {/* Search Box */}
          <div className="lg:col-span-7 relative" ref={filterRef}>
            <div className="flex items-center bg-white border border-slate-200 rounded-2xl shadow-sm focus-within:ring-4 focus-within:ring-blue-500/10 focus-within:border-blue-500 transition-all overflow-hidden">
              <Search className="ml-4 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search by name, ID or issue..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full px-4 py-3.5 text-sm outline-none bg-transparent placeholder:text-slate-400"
              />
              <button
                onClick={() => setShowFilterPanel(!showFilterPanel)}
                className={`flex items-center gap-2 px-5 py-3.5 border-l border-slate-100 font-semibold text-sm transition-colors ${
                  showFilterPanel ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Filter size={16} />
                Filters
              </button>
            </div>
            {showFilterPanel && (
              <div className="absolute top-full left-0 right-0 mt-2 z-50 bg-white border border-slate-200 rounded-2xl shadow-xl p-6 animate-in fade-in slide-in-from-top-2">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">Condition</label>
                    <select
                      value={filters.medicalIssue}
                      onChange={(e) => { setFilters((f) => ({ ...f, medicalIssue: e.target.value })); setPage(1); }}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
                    >
                      <option value="">All Conditions</option>
                      {MEDICAL_ISSUES.map((issue) => (
                        <option key={issue} value={issue} className="capitalize">{issue}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">Age Range</label>
                    <div className="flex flex-wrap gap-2">
                      {AGE_RANGES.map((range) => (
                        <button
                          key={range}
                          onClick={() => { setFilters((f) => ({ ...f, ageRange: f.ageRange === range ? "" : range })); setPage(1); }}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                            filters.ageRange === range
                              ? "bg-blue-600 border-blue-600 text-white"
                              : "bg-white border-slate-200 text-slate-600 hover:border-blue-500 hover:text-blue-600"
                          }`}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={() => { setFilters({ medicalIssue: "", ageRange: "" }); setPage(1); setShowFilterPanel(false); }}
                      className="text-sm font-bold text-red-500 hover:text-red-600"
                    >
                      Reset Filters
                    </button>
                </div>
              </div>
            )}
          </div>
          <div className="lg:col-span-5 flex items-center gap-3">
            <div className="flex-1 flex items-center bg-white border border-slate-200 rounded-2xl px-4 py-2 shadow-sm">
                <SlidersHorizontal size={14} className="text-slate-400 mr-2" />
                <select
                    value={sortField}
                    onChange={(e) => { setSortField(e.target.value as SortField); setPage(1); }}
                    className="flex-1 bg-transparent text-sm font-semibold outline-none cursor-pointer"
                >
                    {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <button  onClick={() => { setSortOrder((p) => p === "asc" ? "desc" : "asc"); setPage(1); }} className="p-1.5 hover:bg-slate-50 rounded-lg text-blue-600">
                    <ChevronDown className={`transition-transform duration-300 ${sortOrder === 'desc' ? 'rotate-180' : ''}`} size={18} />
                </button>
            </div>
            
            <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all active:scale-95">
              <Download size={18} />
              Export
            </button>
          </div>
        </div>
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {activeFilters.map((f) => (
              <span key={f.key} className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-xs font-bold text-blue-700">
                {f.label}
                <button onClick={() => removeFilter(f.key)} className="hover:text-blue-900">
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
        )}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden min-h-[500px] flex flex-col">
          {loading ? (
            <div className="flex-1 flex flex-col justify-center items-center gap-4 py-24">
              <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
              <p className="text-slate-400 text-sm font-medium animate-pulse">Updating directory...</p>
            </div>
          ) : error ? (
            <div className="flex-1 flex flex-col justify-center items-center py-24">
              <div className="bg-red-50 p-4 rounded-full mb-4">
                <X className="text-red-500" size={32} />
              </div>
              <p className="text-slate-700 font-bold mb-2">{error}</p>
              <button onClick={fetchPatients} className="text-blue-600 font-semibold hover:underline">Try Refreshing</button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-x-auto">
                {activeView === "table"
                  ? <TableView patients={patients} sortField={sortField} sortOrder={sortOrder} onSort={handleSort} />
                  : <div className="p-6"><CardView patients={patients} /></div>
                }
              </div>

              <div className="border-t border-slate-100 p-6 bg-slate-50/50">
                <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}