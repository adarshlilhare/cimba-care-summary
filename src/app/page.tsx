"use client";

import { useState } from "react";
import { 
  FileText, 
  Upload, 
  Activity, 
  Pill, 
  ClipboardList, 
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  ZoomIn
} from "lucide-react";

export default function Home() {
  const [view, setView] = useState<"dashboard" | "verification">("dashboard");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-blue-100">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold tracking-tight text-blue-900">CareSummary</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">Patient: Ramesh Sharma</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === "dashboard" ? <DashboardView setView={setView} /> : <VerificationView setView={setView} />}
      </main>
    </div>
  );
}

function DashboardView({ setView }: { setView: (v: "dashboard" | "verification") => void }) {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Health Snapshot</h1>
          <p className="text-gray-500 mt-1">Last updated: Today, 10:45 AM</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-xl font-medium shadow-sm hover:bg-gray-50 transition-colors">
            <Upload className="w-4 h-4" />
            Share with Doctor
          </button>
          <button 
            onClick={() => setView("verification")}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl font-medium shadow-sm hover:bg-blue-700 transition-colors"
          >
            <FileText className="w-4 h-4" />
            Upload New Report
            <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[11px] font-bold text-white">1</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Vitals Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4 text-blue-800">
            <Activity className="w-5 h-5" />
            <h2 className="font-semibold">Recent Vitals</h2>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-gray-50 pb-3">
              <span className="text-gray-500">Blood Pressure</span>
              <span className="font-medium text-gray-900">130/85</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-50 pb-3">
              <span className="text-gray-500">HbA1c</span>
              <span className="font-medium text-gray-900">6.4%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Heart Rate</span>
              <span className="font-medium text-gray-900">72 bpm</span>
            </div>
          </div>
        </div>

        {/* Medications Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-blue-800">
              <Pill className="w-5 h-5" />
              <h2 className="font-semibold">Current Medications</h2>
            </div>
          </div>
          
          <div className="space-y-3">
            {[
              { name: "Metformin", dosage: "500mg", freq: "Twice daily (after meals)", doc: "Dr. Singh (Endo)" },
              { name: "Atorvastatin", dosage: "20mg", freq: "Once daily (night)", doc: "Dr. Patel (Cardio)" },
              { name: "Telmisartan", dosage: "10mg", freq: "Once daily", doc: "Dr. Patel (Cardio)" }
            ].map((med, i) => (
              <div key={i} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-gray-900">{med.name}</p>
                    <span className="text-sm font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">{med.dosage}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">{med.freq}</p>
                </div>
                <div className="text-right text-sm text-gray-400">
                  Prescribed by<br/>{med.doc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5 flex gap-4 items-start">
        <AlertTriangle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-orange-800">Action Required</h3>
          <p className="text-orange-700 text-sm mt-1">You have 1 newly uploaded document that requires human verification before it is added to the patient snapshot.</p>
          <button onClick={() => setView("verification")} className="mt-3 text-sm font-semibold bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors">
            Verify Now
          </button>
        </div>
      </div>
    </div>
  );
}

function VerificationView({ setView }: { setView: (v: "dashboard" | "verification") => void }) {
  const [dosage, setDosage] = useState("100mg");
  const [status, setStatus] = useState<"pending" | "saving" | "done">("pending");

  const handleSave = () => {
    setStatus("saving");
    setTimeout(() => {
      setStatus("done");
      setTimeout(() => setView("dashboard"), 1500);
    }, 1000);
  };

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 mb-6">
        <button onClick={() => setView("dashboard")} className="text-gray-500 hover:text-gray-900">
          Dashboard
        </button>
        <ChevronRight className="w-4 h-4 text-gray-400" />
        <span className="font-medium text-gray-900">Verify Extraction</span>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200 p-4 bg-gray-50 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-blue-600" />
            <h2 className="font-semibold text-gray-800">Verify New Prescription</h2>
          </div>
          <span className="text-sm text-gray-500">Uploaded: Today, 10:42 AM</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Image Crop */}
          <div className="p-6 bg-gray-100 border-r border-gray-200 flex flex-col items-center justify-center">
            <div className="w-full max-w-sm relative group">
              <div className="absolute top-2 right-2 bg-black/50 text-white p-1.5 rounded-lg backdrop-blur-sm">
                <ZoomIn className="w-4 h-4" />
              </div>
              {/* Simulated cropped image of messy handwriting */}
              <div className="w-full h-48 bg-white border-2 border-dashed border-gray-300 rounded-xl shadow-inner flex items-center justify-center overflow-hidden relative">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
                <div className="text-center transform -rotate-2">
                  <p className="font-[cursive] text-3xl text-blue-900/80 tracking-wide select-none">
                    Telmisartan 
                  </p>
                  <p className="font-[cursive] text-4xl text-blue-900/80 tracking-widest select-none mt-2">
                    <span className="border-b-2 border-red-400/50">10 mg</span> OD
                  </p>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-4 text-center">Original Image Crop (Dr. Patel's Prescription)</p>
          </div>

          {/* Right: Extracted Data */}
          <div className="p-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Medication Name</label>
                <div className="flex items-center gap-2">
                  <input type="text" disabled value="Telmisartan" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-600" />
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Dosage</label>
                <div className="relative">
                  <input 
                    type="text" 
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                    className="w-full bg-yellow-50 border-2 border-yellow-400 rounded-lg px-3 py-2 text-yellow-900 font-semibold focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all" 
                  />
                  <AlertTriangle className="absolute right-3 top-2.5 w-5 h-5 text-yellow-600" />
                </div>
                <p className="text-xs text-yellow-700 mt-2 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full inline-block"></span>
                  Low Confidence (42%). Please verify this value against the image.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Frequency</label>
                <div className="flex items-center gap-2">
                  <input type="text" disabled value="Once daily (OD)" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-600" />
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-3 pt-6 border-t border-gray-100">
              <button onClick={() => setView("dashboard")} className="px-5 py-2.5 font-medium text-gray-700 hover:bg-gray-100 rounded-xl transition-colors">
                Cancel
              </button>
              <button 
                onClick={handleSave}
                disabled={status !== "pending"}
                className="flex-1 bg-blue-600 text-white px-5 py-2.5 font-semibold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
              >
                {status === "saving" ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Saving...</>
                ) : status === "done" ? (
                  <><CheckCircle2 className="w-5 h-5" /> Saved & Updated</>
                ) : (
                  "Confirm & Update Profile"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
