import React from 'react';
import {
  Activity,
  Shield,
  MapPin,
  FileText,
  CheckCircle,
  TrendingUp,
  Car,
  QrCode,
  Send,
  Radar,
  MousePointerClick,
  Bluetooth,
  Cpu
} from 'lucide-react';
import type { Project } from '../../types';

interface ProjectMockupProps {
  project: Project;
}

export const ProjectMockup: React.FC<ProjectMockupProps> = ({ project }) => {
  // 1. TestLync
  if (project.id === 'testlync') {
    return (
      <div className="w-full h-full min-h-[340px] sm:min-h-[400px] p-4 sm:p-6 bg-gradient-to-br from-[#0c121d] via-[#090e18] to-[#06080d] flex flex-col justify-between select-none font-sans">
        {/* Window Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-red-500/80" />
            <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-yellow-500/80" />
            <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-emerald-500/80" />
            <span className="text-[11px] font-mono text-neutral-400 ml-1 truncate">testlync.app // diagnostic-engine</span>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-sky-500/20 text-sky-300 border border-sky-500/30">
            FLUTTER · SUPABASE · SQL
          </span>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 flex-1 items-stretch">
          <div className="sm:col-span-7 p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-neutral-400">PATIENT BOOKING PIPELINE</span>
                <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-mono">
                  <CheckCircle className="w-3 h-3" /> Live Sync
                </span>
              </div>
              <div className="space-y-2">
                <div className="p-2.5 rounded-lg bg-sky-950/30 border border-sky-500/20 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-sky-400" />
                    <div>
                      <div className="text-xs font-semibold text-white">Comprehensive Diagnostic Panel</div>
                      <div className="text-[10px] text-neutral-400">Apollo Clinical Lab #04 · Home Collection</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-sky-300">CONFIRMED</span>
                </div>

                <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    <div>
                      <div className="text-xs font-semibold text-white">Technician Dispatched</div>
                      <div className="text-[10px] text-neutral-400">Field Phlebotomist En Route (ETA 12m)</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-emerald-400">IN-TRANSIT</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-neutral-400">
              <span>Barcode: #TL-9842-HEX</span>
              <span className="text-sky-400">Cold Chain: 4.2°C Verified</span>
            </div>
          </div>

          <div className="sm:col-span-5 p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-neutral-400">DIGITAL REPORT</span>
                <Shield className="w-3.5 h-3.5 text-indigo-400" />
              </div>
              <div className="p-3 rounded-lg bg-neutral-900/60 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-xs text-white font-medium">
                  <FileText className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Verified Pathology Record</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full w-[94%]" />
                </div>
                <div className="text-[10px] font-mono text-neutral-400 flex justify-between">
                  <span>Sign-off: MD Pathologist</span>
                  <span className="text-indigo-300">Encrypted PDF</span>
                </div>
              </div>
            </div>

            <div className="mt-4 p-2.5 rounded-lg bg-indigo-950/20 border border-indigo-500/20 text-[10px] font-mono text-indigo-300/90 leading-tight">
              Row Level Security (RLS) active. Strict HIPAA compliance on medical records.
            </div>
          </div>
        </div>

        <div className="mt-4 pt-2.5 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-500">
          <span>SUPABASE REALTIME WORKFLOWS // CONNECTED</span>
          <span className="text-emerald-400">LATENCY 28MS</span>
        </div>
      </div>
    );
  }

  // 2. Tesla-BEV-Hazard-Perception
  if (project.id === 'tesla-bev-hazard') {
    return (
      <div className="w-full h-full min-h-[340px] sm:min-h-[400px] p-4 sm:p-6 bg-gradient-to-br from-[#07151a] via-[#050d12] to-[#030608] flex flex-col justify-between select-none font-sans">
        {/* Window Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[11px] font-mono text-cyan-400 truncate">TESLA-BEV // TENSORRT 11.5 (RTX 5050)</span>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            C++17 · 50.43 FPS · 19.83 MS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 flex-1 items-stretch">
          {/* Terminal Telemetry */}
          <div className="sm:col-span-7 min-w-0 p-4 rounded-xl bg-black/60 border border-white/10 flex flex-col justify-between font-mono">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-neutral-400 mb-2">
                <span className="break-all">./build/bev_perception rfdetr_rtx5050.engine</span>
                <span className="text-emerald-400 shrink-0">enqueueV3</span>
              </div>
              <div className="space-y-1 text-[10px] leading-relaxed break-words">
                <div className="text-cyan-300">[3D HAZARD] Class 2 (97.1%) -&gt; BEV X=19.77m, Y=6.46m</div>
                <div className="text-neutral-300">[3D HAZARD] Class 0 (89.4%) -&gt; BEV X=10.97m, Y=-5.50m</div>
                <div className="text-neutral-300">[3D HAZARD] Class 0 (91.1%) -&gt; BEV X=25.44m, Y=-10.35m</div>
                <div className="text-neutral-400">[INFO] Projected 12 hazards into 3D BEV space.</div>
                <div className="text-emerald-400 font-semibold">[BENCHMARK] Mean Latency: 19.83 ms (50.43 FPS)</div>
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] text-neutral-400">
              <span>6 Surround Cameras (~118.98 ms)</span>
              <span className="text-cyan-300 font-semibold">4.5x Speedup</span>
            </div>
          </div>

          {/* BEV Radar & Metrics */}
          <div className="sm:col-span-5 p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-neutral-400">CODA 29-CLASS BEV</span>
                <Radar className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between p-2 rounded bg-white/[0.02] border border-white/5">
                  <span className="text-neutral-400">mAP @ 50:</span>
                  <span className="text-cyan-300 font-bold">58.55%</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-white/[0.02] border border-white/5">
                  <span className="text-neutral-400">mAP @ 75:</span>
                  <span className="text-white font-bold">44.56%</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-white/[0.02] border border-white/5">
                  <span className="text-neutral-400">Projection:</span>
                  <span className="text-emerald-400 font-bold">Z = 0 Plane</span>
                </div>
              </div>
            </div>

            <div className="mt-3 p-2 rounded-lg bg-cyan-950/30 border border-cyan-500/20 text-[10px] font-mono text-cyan-200 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 shrink-0 text-cyan-400" />
              <span>RF-DETR (bfloat16) → ONNX → TensorRT 11.5</span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-2.5 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-500">
          <span>NUSCENES EXTRINSIC [R|t] + INTRINSIC K</span>
          <span className="text-cyan-400">3D VELOCITY TRACKER ACTIVE</span>
        </div>
      </div>
    );
  }

  // 3. Skin Cancer Diagnostic CNN
  if (project.id === 'skin-cancer-cnn') {
    return (
      <div className="w-full h-full min-h-[340px] sm:min-h-[400px] p-4 sm:p-6 bg-gradient-to-br from-[#0c0f1d] via-[#090b14] to-[#05060a] flex flex-col justify-between select-none font-sans">
        {/* Window Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-indigo-500" />
            <span className="text-[11px] font-mono text-indigo-400 truncate">HAM10000 // EFFICIENTNET-B0 + ATTENTION</span>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            MATLAB GUI · 89% ACCURACY
          </span>
        </div>

        {/* CNN Classifier Visual Inspector */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 flex-1 items-stretch">
          {/* Dermoscopic Sample & Prediction Heatmap */}
          <div className="sm:col-span-6 p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 mb-2">
              <span>DERMOSCOPIC SCAN #4029</span>
              <span className="text-indigo-400 font-bold">MELANOMA (MEL)</span>
            </div>

            {/* Visual Heatmap representation */}
            <div className="h-28 rounded-lg bg-gradient-to-br from-indigo-950/40 via-purple-950/30 to-black border border-indigo-500/30 p-3 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.25)_0%,transparent_70%)]" />
              <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-neutral-300">
                <span>Channel-Attention Mask: ACTIVE</span>
                <span className="text-indigo-300">Confidence: 94.6%</span>
              </div>
              <div className="relative z-10 text-xs font-mono text-indigo-200 bg-black/60 px-2 py-1 rounded w-fit border border-white/10">
                Prediction: Melanocytic Nevi (nv)
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-neutral-400">
              <span>Input: 10,015 HAM10000 Images</span>
              <span className="text-emerald-400">ResNet-50 vs EfficientNet-B0</span>
            </div>
          </div>

          {/* Model Metrics Card */}
          <div className="sm:col-span-6 p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-neutral-400 block mb-2">EVALUATION METRICS</span>
              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between p-2 rounded bg-white/[0.02] border border-white/5">
                  <span className="text-neutral-400">Validation Accuracy:</span>
                  <span className="text-indigo-300 font-bold">~89.2%</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-white/[0.02] border border-white/5">
                  <span className="text-neutral-400">F1-Score (Macro):</span>
                  <span className="text-emerald-400 font-bold">0.874</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-white/[0.02] border border-white/5">
                  <span className="text-neutral-400">Lesion Classes:</span>
                  <span className="text-white font-bold">7 Categories</span>
                </div>
              </div>
            </div>

            <div className="mt-3 p-2 rounded-lg bg-indigo-950/20 border border-indigo-500/20 text-[10px] font-mono text-indigo-300">
              MATLAB GUI enables one-click image upload, feature saliency, and diagnostic breakdown.
            </div>
          </div>
        </div>

        <div className="mt-4 pt-2.5 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-500">
          <span>ACADEMIC RESEARCH PROJECT // PYTHON + MATLAB</span>
          <span className="text-indigo-400">CONFUSION MATRIX VERIFIED</span>
        </div>
      </div>
    );
  }

  // 3. Algorithmic Options Trading Engine
  if (project.id === 'algorithmic-options-trading') {
    return (
      <div className="w-full h-full min-h-[340px] sm:min-h-[400px] p-4 sm:p-6 bg-gradient-to-br from-[#0c1813] via-[#08120d] to-[#040806] flex flex-col justify-between select-none font-sans">
        {/* Window Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-mono text-emerald-400 truncate">NIFTY OPTIONS // GROWW API LIVE ENGINE</span>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            ATR/VIX SL/TSL · TELEGRAM ALERTS
          </span>
        </div>

        {/* Quant Dashboard */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 flex-1 items-stretch">
          {/* Signal & Execution Feed */}
          <div className="sm:col-span-7 p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-neutral-400">MULTI-TIMEFRAME SIGNAL PIPELINE</span>
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> India VIX: 13.4
                </span>
              </div>

              <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 space-y-1.5 mb-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white font-bold">NIFTY 24500 CE (Weekly)</span>
                  <span className="text-emerald-400 font-bold">BUY FILLED</span>
                </div>
                <div className="flex justify-between text-[11px] font-mono text-neutral-400">
                  <span>Entry: ₹142.50 · Qty: 300</span>
                  <span className="text-emerald-300">Current: ₹168.20 (+18%)</span>
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden mt-1">
                  <div className="bg-emerald-400 h-full w-[72%]" />
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-neutral-400">
              <span>Trailing Stop-Loss: Dynamic ATR</span>
              <span className="text-emerald-400">EOD Auto Square-off: 15:15 IST</span>
            </div>
          </div>

          {/* Alerting & Risk Controls */}
          <div className="sm:col-span-5 p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-neutral-400 block mb-2">RISK LIMITS & TELEGRAM</span>
              <div className="p-2.5 rounded-lg bg-neutral-900/60 border border-white/5 space-y-2 text-xs font-mono">
                <div className="flex items-center gap-1.5 text-sky-400">
                  <Send className="w-3 h-3" />
                  <span className="text-[11px] text-white">Telegram Notification Sent</span>
                </div>
                <p className="text-[10px] text-neutral-400 leading-tight">
                  "Target 1 Hit. Trailing SL adjusted to ₹158.00. Risk exposure reduced."
                </p>
              </div>
            </div>

            <div className="mt-3 p-2 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-[10px] font-mono text-emerald-300">
              P&L tracking, slippage analysis, and automated token refresh via Groww API.
            </div>
          </div>
        </div>

        <div className="mt-4 pt-2.5 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-500">
          <span>PYTHON · PANDAS · PANDAS-TA</span>
          <span className="text-emerald-400">PAPER & LIVE ENGINES</span>
        </div>
      </div>
    );
  }

  // 5. m-Use Bluetooth HID Mouse & Trackpad
  if (project.id === 'm-use') {
    return (
      <div className="w-full h-full min-h-[340px] sm:min-h-[400px] p-4 sm:p-6 bg-gradient-to-br from-[#120b1f] via-[#090611] to-[#040307] flex flex-col justify-between select-none font-sans">
        {/* Window Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-purple-500 animate-pulse" />
            <span className="text-[11px] font-mono text-purple-300 truncate">M-USE // ANDROID BLUETOOTH HID PROFILE</span>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-500/20 text-purple-200 border border-purple-500/30">
            ZERO DRIVERS · 0 PKTS IDLE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 flex-1 items-stretch">
          {/* Obsidian OLED Trackpad Surface */}
          <div className="sm:col-span-7 p-4 rounded-xl bg-black/70 border border-purple-500/20 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-neutral-400">OBSIDIAN OLED TRACKPAD</span>
              <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                <Bluetooth className="w-3 h-3" /> Paired: Windows Host
              </span>
            </div>

            <div className="flex-1 min-h-[120px] rounded-xl bg-[#070709] border border-white/10 p-3 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between text-[10px] font-mono text-purple-300">
                <span>Sub-Pixel Residual Tracking</span>
                <span>0.35x Sniper Mode</span>
              </div>
              <div className="flex items-center justify-center py-4">
                <div className="w-12 h-12 rounded-full bg-purple-500/15 border border-purple-400/40 flex items-center justify-center">
                  <MousePointerClick className="w-5 h-5 text-purple-300" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-[10px] font-mono text-center">
                <div className="py-1.5 rounded bg-white/[0.04] border border-white/10 text-neutral-200">L-Click</div>
                <div className="py-1.5 rounded bg-white/[0.04] border border-white/10 text-neutral-200">M-Click</div>
                <div className="py-1.5 rounded bg-white/[0.04] border border-white/10 text-neutral-200">R-Click</div>
              </div>
            </div>
          </div>

          {/* HID Polling Profiles & Compatibility */}
          <div className="sm:col-span-5 p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-neutral-400 block mb-2">HID POLLING PROFILES</span>
              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between p-2 rounded bg-white/[0.02] border border-white/5">
                  <span className="text-neutral-400">Ultra Eco:</span>
                  <span className="text-neutral-200">45 Hz</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-white/[0.02] border border-white/5">
                  <span className="text-neutral-400">Balanced:</span>
                  <span className="text-neutral-200">62 Hz</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-purple-500/15 border border-purple-500/30">
                  <span className="text-purple-200">Pro Burst:</span>
                  <span className="text-purple-300 font-bold">125 Hz</span>
                </div>
              </div>
            </div>

            <div className="mt-3 p-2 rounded-lg bg-purple-950/30 border border-purple-500/20 text-[10px] font-mono text-purple-200">
              Works natively on Windows, macOS, Linux, ChromeOS &amp; iPadOS.
            </div>
          </div>
        </div>

        <div className="mt-4 pt-2.5 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-500">
          <span>ANDROID 9.0+ (API 28) // ADAPTIVE LAYOUT</span>
          <span className="text-purple-400">GITHUB ACTIONS APK CI</span>
        </div>
      </div>
    );
  }

  // 6. ParkMySlot
  return (
    <div className="w-full h-full min-h-[340px] sm:min-h-[400px] p-4 sm:p-6 bg-gradient-to-br from-[#181308] via-[#100c05] to-[#070502] flex flex-col justify-between select-none font-sans">
      {/* Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-amber-500" />
          <span className="text-[11px] font-mono text-amber-400 truncate">PARKMYSLOT // SMART PARKING MARKETPLACE</span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/30">
          REACT · NODE.JS · POSTGRESQL
        </span>
      </div>

      {/* Marketplace Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 flex-1 items-stretch">
        {/* Parking Discovery & Slot Map */}
        <div className="sm:col-span-7 p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-neutral-400">ACTIVE PARKING RESERVATION</span>
              <span className="text-xs font-mono text-amber-400 flex items-center gap-1">
                <Car className="w-3.5 h-3.5" /> Slot #B-14
              </span>
            </div>

            <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-500/20 space-y-1.5 mb-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white font-bold">Visakhapatnam Hub Parking Space</span>
                <span className="text-amber-300 font-bold">₹60 / hr</span>
              </div>
              <div className="flex justify-between text-[11px] font-mono text-neutral-400">
                <span>Duration: 2 hrs · Floor 2</span>
                <span className="text-emerald-400">Check-In Confirmed</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-neutral-400">
            <span>Dynamic Pricing Engine: Active</span>
            <span className="text-amber-400">PostgreSQL Transactional</span>
          </div>
        </div>

        {/* QR / OTP Verification Card */}
        <div className="sm:col-span-5 p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono text-neutral-400 block mb-2">CONTACTLESS CHECK-IN</span>
            <div className="p-3 rounded-lg bg-neutral-900/60 border border-white/5 flex flex-col items-center justify-center text-center">
              <QrCode className="w-10 h-10 text-amber-400 mb-1" />
              <span className="text-[11px] font-mono text-white font-bold">PASSCODE: #892-410</span>
              <span className="text-[10px] font-mono text-neutral-400">QR / OTP Verified Gate Access</span>
            </div>
          </div>

          <div className="mt-3 p-2 rounded-lg bg-amber-950/20 border border-amber-500/20 text-[10px] font-mono text-amber-300">
            JWT Role-based access control (Driver, Space Host, Admin) + automated payouts.
          </div>
        </div>
      </div>

      <div className="mt-4 pt-2.5 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-500">
        <span>FULL-STACK REST ARCHITECTURE // REACT 19</span>
        <span className="text-amber-400">JWT AUTHENTICATION SECURED</span>
      </div>
    </div>
  );
};
