import { useState, useRef, useCallback, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Upload, Video, Loader2, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import CheckoutDialog from "./CheckoutDialog";

// Gateway URL for WebSocket and API calls
const GATEWAY_URL = import.meta.env.VITE_GATEWAY_URL || 'https://gateway-wb70.onrender.com';
const WS_URL = GATEWAY_URL.replace(/^http/, 'ws') + '/api/ws/realtime';
const PAYMENT_SERVICE_URL =
  import.meta.env.VITE_PAYMENT_SERVICE_URL || "https://payment-service-6pxg.onrender.com";

interface VideoAnalysisDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// NOTE: Production returns PresentationReportV1 (UI-native, IP-safe) from face-recognition.
// Keep this typing intentionally flexible to avoid runtime breakage if schema evolves.
type AnalysisReport = any;

type PresentationMeasurementItem = {
  id?: string;
  label?: string;
  value?: number | string | null;
  unit?: string | null;
  reliability?: "high" | "medium" | "low" | string;
  notes?: string | null;
};

function asArray<T = any>(v: any): T[] {
  return Array.isArray(v) ? v : [];
}

function asString(v: any): string {
  return typeof v === "string" ? v : "";
}

function asNumber(v: any): number | null {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

const VideoAnalysisDialog = ({ open, onOpenChange }: VideoAnalysisDialogProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<string | null>(null);
  const [analysisReport, setAnalysisReport] = useState<AnalysisReport | null>(null);
  const [progress, setProgress] = useState<{ current: number; total: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const { toast } = useToast();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [receiptData, setReceiptData] = useState<{ email: string; transactionId: string; date: string } | null>(null);

  const refreshPaymentTokenIfNeeded = useCallback(async () => {
    // If token is expired, refresh it using stored Tap charge id (no re-payment).
    const token = localStorage.getItem("access_token");
    if (!token) {
      // Clear old receipt data if no token
      localStorage.removeItem("payment_charge_id");
      localStorage.removeItem("payment_timestamp");
      setReceiptData(null);
      return;
    }

    // Quick validation: verify-token
    try {
      const vr = await fetch(`${PAYMENT_SERVICE_URL}/api/v1/payments/verify-token`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (vr.ok) {
        const vrData = await vr.json();
        if (vrData?.valid === true) {
          return; // token still valid
        }
      }
    } catch {
      // ignore and attempt refresh below
    }

    // Token is invalid/expired - try to refresh using persisted charge id
    const chargeId = localStorage.getItem("payment_charge_id");
    if (!chargeId) {
      // No charge ID to refresh with - clear everything
      localStorage.removeItem("access_token");
      localStorage.removeItem("payment_charge_id");
      localStorage.removeItem("payment_timestamp");
      setReceiptData(null);
      setIsPaid(false);
      return;
    }

    try {
      const refresh = await fetch(
        `${PAYMENT_SERVICE_URL}/api/v1/payments/verify?tap_id=${encodeURIComponent(chargeId)}`
      );
      if (!refresh.ok) {
        // Refresh failed - clear old data
        localStorage.removeItem("access_token");
        localStorage.removeItem("payment_charge_id");
        localStorage.removeItem("payment_timestamp");
        setReceiptData(null);
        setIsPaid(false);
        return;
      }

      const data = await refresh.json();
      if (data?.status === "completed" && data?.access_token) {
        // Successfully refreshed
        localStorage.setItem("access_token", data.access_token);
        localStorage.setItem("payment_timestamp", new Date().toISOString());
      } else {
        // Payment not completed or no token - clear old data
        localStorage.removeItem("access_token");
        localStorage.removeItem("payment_charge_id");
        localStorage.removeItem("payment_timestamp");
        setReceiptData(null);
        setIsPaid(false);
      }
    } catch {
      // Network error - clear old data to be safe
      localStorage.removeItem("access_token");
      localStorage.removeItem("payment_charge_id");
      localStorage.removeItem("payment_timestamp");
      setReceiptData(null);
      setIsPaid(false);
    }
  }, []);

  const fetchWsToken = useCallback(async (): Promise<string> => {
    const res = await fetch(`${GATEWAY_URL}/api/v1/ws-token`, { method: "POST" });
    if (!res.ok) throw new Error(`ws-token failed: ${res.status}`);
    const json = await res.json();
    const tok = typeof json?.token === "string" ? json.token : "";
    if (!tok) throw new Error("ws-token missing token");
    return tok;
  }, []);

  // ✅ Resume paid state after Tap redirect / page reload
  // Payment verification stores `access_token` in localStorage; do NOT force the user to pay again.
  useEffect(() => {
    if (!open) return;
    try {
      const token = localStorage.getItem('access_token');
      const paid = !!token;
      setIsPaid(paid);

      // Best-effort receipt display (optional)
      if (paid && !receiptData) {
        const email = sessionStorage.getItem('userEmail') || '';
        const chargeId = localStorage.getItem('payment_charge_id') || '';
        const ts = localStorage.getItem('payment_timestamp');
        setReceiptData({
          email: email || '—',
          transactionId: chargeId || '—',
          date: ts ? new Date(ts).toLocaleString() : new Date().toLocaleString(),
        });
      }
    } catch {
      // ignore storage errors
    }
    // Best-effort: if token exists but is expired (5 minutes), refresh it using Tap charge id.
    refreshPaymentTokenIfNeeded()
      .then(() => {
        try {
          const token = localStorage.getItem("access_token");
          const isPaidNow = !!token;
          setIsPaid(isPaidNow);
          
          // Only show receipt if token is valid
          if (!isPaidNow && receiptData) {
            setReceiptData(null);
          } else if (isPaidNow && !receiptData) {
            // Refresh receipt data if token is valid
            const email = sessionStorage.getItem('userEmail') || '';
            const chargeId = localStorage.getItem('payment_charge_id') || '';
            const ts = localStorage.getItem('payment_timestamp');
            if (chargeId || ts) {
              setReceiptData({
                email: email || '—',
                transactionId: chargeId || '—',
                date: ts ? new Date(ts).toLocaleString() : new Date().toLocaleString(),
              });
            }
          }
        } catch {
          // ignore
        }
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, refreshPaymentTokenIfNeeded]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("video/")) {
        toast({
          title: "Invalid File",
          description: "Please select a video file (MP4, MOV, AVI)",
          variant: "destructive",
        });
        return;
      }

      if (file.size > 100 * 1024 * 1024) {
        toast({
          title: "File Too Large",
          description: "Please select a video under 100MB",
          variant: "destructive",
        });
        return;
      }

      // Revoke previous URL to prevent memory leak
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }

      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setAnalysisResults(null);
    }
  };

  // Extract frames from video (robust across browsers / short clips).
  // IMPORTANT: Over-downscaling can cause face/iris detection failure in production.
  const extractFrames = async (
    video: HTMLVideoElement,
    maxFrames = 30
  ): Promise<{ frames: Blob[]; width: number; height: number }> => {
    // Ensure metadata is loaded (videoWidth/videoHeight/duration)
    if (Number.isNaN(video.duration) || !Number.isFinite(video.duration) || video.duration === 0) {
      await new Promise<void>((resolve, reject) => {
        const onLoaded = () => resolve();
        const onError = () => reject(new Error("Video metadata failed to load"));
        video.addEventListener("loadedmetadata", onLoaded, { once: true });
        video.addEventListener("error", onError, { once: true });
      });
    }

    const srcW = video.videoWidth || 640;
    const srcH = video.videoHeight || 480;

    // Keep enough resolution for face/iris detection; cap to reduce load.
    const maxDim = 960;
    const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
    const outW = Math.max(320, Math.round(srcW * scale));
    const outH = Math.max(240, Math.round(srcH * scale));

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) throw new Error("Canvas not supported");
    canvas.width = outW;
    canvas.height = outH;

    const duration = video.duration;
    const framesToGrab = Math.min(maxFrames, Math.max(5, Math.floor(duration * 3))); // ~3 fps, min 5
    const interval = duration / framesToGrab;

    const seekTo = (t: number) =>
      new Promise<void>((resolve, reject) => {
        const timeout = window.setTimeout(() => reject(new Error("Seek timeout")), 2000);
        const onSeeked = () => {
          window.clearTimeout(timeout);
          resolve();
        };
        video.addEventListener("seeked", onSeeked, { once: true });
        video.currentTime = Math.min(Math.max(t, 0), Math.max(0, duration - 0.01));
      });

    const blobFromCanvas = () =>
      new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("Failed to create JPEG blob"))),
          "image/jpeg",
          0.9
        );
      });

    const frames: Blob[] = [];
    for (let i = 0; i < framesToGrab; i++) {
      await seekTo(i * interval);
      // Ensure we have current frame data
      if (video.readyState < 2) {
        await new Promise((r) => setTimeout(r, 50));
      }
      ctx.drawImage(video, 0, 0, outW, outH);
      frames.push(await blobFromCanvas());
    }

    if (frames.length === 0) {
      throw new Error("No frames could be extracted from this video");
    }

    return { frames, width: outW, height: outH };
  };

  // Fetch sealed report from gateway
  const fetchReport = async (analysisId: string): Promise<AnalysisReport> => {
    const token = localStorage.getItem('access_token');
    const res = await fetch(`${GATEWAY_URL}/api/v1/analyses/${analysisId}/report`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) throw new Error(`Report fetch failed: ${res.status}`);
    return res.json();
  };

  const handleAnalyze = async () => {
    if (!selectedFile || !videoRef.current) return;

    setIsAnalyzing(true);
    setProgress(null);
    setAnalysisReport(null);
    setAnalysisResults(null);

    const requestId = crypto.randomUUID();
    const paymentToken = localStorage.getItem('access_token') || '';

    try {
      // 1. Extract frames from video
      toast({ title: "Extracting frames...", description: "Processing your video" });
      const extracted = await extractFrames(videoRef.current, 30);
      const frames = extracted.frames;
      const analysisFrameWidth = extracted.width;
      const analysisFrameHeight = extracted.height;
      setProgress({ current: 0, total: frames.length });

      // 2. Open WebSocket to gateway (public=1 enforced by gateway)
      // Prefer short-lived ws-token minted by gateway; fallback to payment token for backwards compatibility.
      let wsAuthToken = paymentToken;
      try {
        wsAuthToken = await fetchWsToken();
      } catch {
        // keep fallback
      }
      const wsUrl = `${WS_URL}?public=1&token=${encodeURIComponent(wsAuthToken)}&locale=en`;
      console.log('[VideoAnalysis] Connecting to:', WS_URL);
      
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      const analysisPromise = new Promise<string>((resolve, reject) => {
        let configAcked = false;
        let framesSent = 0;

        ws.onopen = () => {
          console.log('[VideoAnalysis] WebSocket connected');
          // Send config message
          ws.send(JSON.stringify({
            type: 'config',
            client: 'irisathena-web',
            timestamp: Date.now(),
          }));
        };

        ws.onmessage = async (event) => {
          try {
            const msg = JSON.parse(event.data);
            console.log('[VideoAnalysis] Received:', msg.type);

            // Handle config acknowledgement
            if (!configAcked && (msg.type === 'config_ack' || msg.type === 'config_acknowledged' || msg.type === 'connected')) {
              configAcked = true;
              console.log('[VideoAnalysis] Config acknowledged, sending frames...');
              
              // Send frames sequentially
              for (let i = 0; i < frames.length; i++) {
                // Send frame metadata first
                ws.send(JSON.stringify({
                  type: 'frame_metadata',
                  requestId,
                  correlationId: `${requestId}_${i}`,
                  settings: { frameIndex: i, analysis_frame_width: analysisFrameWidth, analysis_frame_height: analysisFrameHeight },
                  _received_at: Date.now() / 1000,
                }));
                
                // Small delay then send binary frame
                await new Promise(r => setTimeout(r, 50));
                ws.send(frames[i]);
                
                framesSent++;
                setProgress({ current: framesSent, total: frames.length });
              }
              
              // Send end of stream
              console.log('[VideoAnalysis] All frames sent, sending EOS');
              ws.send(JSON.stringify({
                type: 'end_of_stream',
                requestId,
                totalFrames: frames.length,
              }));
            }

            // Handle progress updates
            if (msg.type === 'frame_progress') {
              setProgress(prev => prev ? { ...prev, current: (msg.frameIndex || 0) + 1 } : null);
            }

            // Handle analysis complete - THE KEY MESSAGE
            if (msg.type === 'analysis_complete') {
              const analysisId = msg.analysis_id || msg.requestId || requestId;
              console.log('[VideoAnalysis] Analysis complete! ID:', analysisId);
              resolve(analysisId);
            }

            // Handle errors
            if (msg.type === 'error') {
              console.error('[VideoAnalysis] Server error:', msg.message);
              reject(new Error(msg.message || 'Analysis failed'));
            }
          } catch (e) {
            console.error('[VideoAnalysis] Message parse error:', e);
          }
        };

        ws.onerror = (e) => {
          console.error('[VideoAnalysis] WebSocket error:', e);
          reject(new Error('Connection failed'));
        };

        ws.onclose = (e) => {
          console.log('[VideoAnalysis] WebSocket closed:', e.code, e.reason);
          if (!configAcked) {
            reject(new Error('Connection closed before analysis started'));
          }
        };

        // Timeout after 2 minutes
        setTimeout(() => reject(new Error('Analysis timeout')), 120000);
      });

      // 3. Wait for analysis_complete
      const analysisId = await analysisPromise;
      
      // 4. Fetch the sealed report
      toast({ title: "Fetching report...", description: "Retrieving your analysis results" });
      const report = await fetchReport(analysisId);
      
      // 5. Store and display results
      setAnalysisReport(report);
      // Keep a text fallback for quick debugging if UI fields change
      setAnalysisResults(typeof report?.header?.title === "string" ? report.header.title : JSON.stringify(report, null, 2));
      
      toast({
        title: "Analysis Complete",
        description: "Your video analysis is ready.",
      });

    } catch (error) {
      console.error('[VideoAnalysis] Error:', error);
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Please try again or contact support.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    }
  };

  const handleClose = () => {
    // Clean up WebSocket if still open
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    // Clean up object URL to prevent memory leak
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(null);
    setAnalysisResults(null);
    setAnalysisReport(null);
    setProgress(null);
    setReceiptData(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Video className="h-6 w-6 text-primary" />
            Video Analysis
          </DialogTitle>
          <DialogDescription>
            Upload a video showing facial expressions and smile for dynamic analysis
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-6">
            {!selectedFile ? (
              <div className="relative">
                <input
                  type="file"
                  accept="video/mp4,video/quicktime,video/x-msvideo"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  onChange={handleFileSelect}
                  ref={fileInputRef}
                />
                <div
                  className="border-2 border-dashed rounded-lg p-12 text-center hover:bg-accent/50 transition-colors"
                >
                  <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-lg font-medium mb-2">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-muted-foreground">
                    MP4, MOV, or AVI (max 100MB, 10-30 seconds recommended)
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="aspect-video bg-black rounded-lg overflow-hidden relative">
                  {previewUrl && (
                    <video
                      ref={videoRef}
                      src={previewUrl}
                      className="w-full h-full object-contain"
                      controls
                      crossOrigin="anonymous"
                    />
                  )}
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg bg-card">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <Video className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium truncate max-w-[200px]">
                        {selectedFile.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {(selectedFile.size / (1024 * 1024)).toFixed(1)} MB
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedFile(null);
                      setPreviewUrl(null);
                    }}
                  >
                    Change
                  </Button>
                </div>

                {!isPaid ? (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <h3 className="font-semibold text-amber-800 flex items-center gap-2">
                      <span className="bg-amber-600 text-white text-xs px-2 py-0.5 rounded-full">PRO FEATURE</span>
                      Unlock Full Analysis
                    </h3>
                    <p className="text-sm text-amber-700 mt-1 mb-3">
                      Get a comprehensive video analysis report, including smile dynamics and facial expression metrics, for just <strong>$20.00</strong>.
                    </p>
                    <Button
                      className="w-full bg-amber-600 hover:bg-amber-700"
                      size="lg"
                      onClick={() => setCheckoutOpen(true)}
                    >
                      Unlock & Analyze Video
                    </Button>
                  </div>
                ) : (
                  <>
                    <Button
                      className="w-full"
                      size="lg"
                      onClick={handleAnalyze}
                      disabled={isAnalyzing}
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          {progress ? `Analyzing... ${progress.current}/${progress.total} frames` : 'Connecting...'}
                        </>
                      ) : analysisReport ? (
                        <>
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Analysis Complete - Run Again
                        </>
                      ) : (
                        "Run Full Analysis"
                      )}
                    </Button>

                    {/* Analysis Report Display (PresentationReportV1) */}
                    {analysisReport && (
                      <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4 space-y-4">
                        <h4 className="font-semibold text-green-800 text-lg flex items-center gap-2">
                          <CheckCircle className="h-5 w-5" />
                          Analysis Results (Sealed)
                        </h4>

                        {/* Header */}
                        {analysisReport.header && (
                          <div className="bg-white rounded p-3 space-y-1">
                            <div className="text-sm font-semibold text-gray-900">
                              {analysisReport.header.title || "Clinical Report"}
                            </div>
                            <div className="text-xs text-gray-500">
                              ID: {analysisReport.header.analysis_id || "—"} • Generated: {analysisReport.header.generated_at || "—"}
                            </div>
                            {analysisReport.header.banner?.message && (
                              <div className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded p-2">
                                {analysisReport.header.banner.message}
                              </div>
                            )}
                            {analysisReport.tier_policy?.tier && (
                              <div className="text-xs text-gray-600">
                                Tier: <span className="font-semibold">{analysisReport.tier_policy.tier}</span>
                                {analysisReport.tier_policy?.visibility && (
                                  <>
                                    {" "}• Measurements:{" "}
                                    <span className="font-semibold">
                                      {analysisReport.tier_policy.visibility.measurements_enabled ? "enabled" : "disabled"}
                                    </span>
                                  </>
                                )}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Processing Proof (server-derived) */}
                        {analysisReport.qc_decisions && (
                          <div className="bg-white rounded p-3 space-y-2">
                            <h5 className="font-medium text-gray-800">Processing Proof</h5>
                            <div className="grid grid-cols-2 gap-2 text-xs text-gray-700">
                              <div className="flex items-center justify-between border rounded p-2">
                                <span className="text-gray-600">frames_processed</span>
                                <span className="font-semibold text-gray-900">
                                  {analysisReport.qc_decisions.frames_processed ?? "—"}
                                </span>
                              </div>
                              <div className="flex items-center justify-between border rounded p-2">
                                <span className="text-gray-600">frames_with_detections</span>
                                <span className="font-semibold text-gray-900">
                                  {analysisReport.qc_decisions.frames_with_detections ?? "—"}
                                </span>
                              </div>
                              <div className="flex items-center justify-between border rounded p-2">
                                <span className="text-gray-600">total_frames</span>
                                <span className="font-semibold text-gray-900">
                                  {analysisReport.qc_decisions.total_frames ?? "—"}
                                </span>
                              </div>
                              <div className="flex items-center justify-between border rounded p-2">
                                <span className="text-gray-600">frames_seen</span>
                                <span className="font-semibold text-gray-900">
                                  {analysisReport.qc_decisions.frames_seen ?? "—"}
                                </span>
                              </div>
                            </div>
                            <div className="text-[11px] text-gray-500">
                              These counters are generated server-side from the realtime aggregate and are not editable by the browser.
                            </div>
                          </div>
                        )}

                        {/* Top cards */}
                        {analysisReport.top_cards?.clinical_summary && (
                          <div className="bg-white rounded p-3 space-y-2">
                            <h5 className="font-medium text-gray-800">Clinical Summary</h5>
                            <div className="text-sm text-gray-700">
                              {analysisReport.top_cards.clinical_summary.takeaway}
                            </div>
                            <div className="text-xs text-gray-500">
                              Reliability: {analysisReport.top_cards.clinical_summary.reliability} • Status: {analysisReport.top_cards.clinical_summary.status}
                            </div>
                          </div>
                        )}

                        {analysisReport.top_cards?.clinical_usability && (
                          <div className="bg-white rounded p-3 space-y-2">
                            <h5 className="font-medium text-gray-800">Clinical Usability</h5>
                            <div className="grid grid-cols-1 gap-2 text-sm">
                              {asArray<string>(analysisReport.top_cards.clinical_usability.can_support).length > 0 && (
                                <div>
                                  <div className="text-xs font-semibold text-gray-600 mb-1">Can support</div>
                                  <ul className="list-disc ml-5 text-gray-800">
                                    {asArray<string>(analysisReport.top_cards.clinical_usability.can_support).slice(0, 5).map((x, i) => (
                                      <li key={i}>{x}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {asArray<string>(analysisReport.top_cards.clinical_usability.cannot_support).length > 0 && (
                                <div>
                                  <div className="text-xs font-semibold text-gray-600 mb-1">Cannot support</div>
                                  <ul className="list-disc ml-5 text-gray-800">
                                    {asArray<string>(analysisReport.top_cards.clinical_usability.cannot_support).slice(0, 5).map((x, i) => (
                                      <li key={i}>{x}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {analysisReport.top_cards.clinical_usability.recommended_next && (
                                <div className="text-xs text-gray-500">
                                  Recommended next: {analysisReport.top_cards.clinical_usability.recommended_next}
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Primary findings */}
                        {asArray<any>(analysisReport.primary_findings).length > 0 && (
                          <div className="bg-white rounded p-3 space-y-2">
                            <h5 className="font-medium text-gray-800">Primary Findings</h5>
                            <div className="space-y-2 text-sm">
                              {asArray<any>(analysisReport.primary_findings).slice(0, 5).map((f, i) => (
                                <div key={i} className="border rounded p-2">
                                  <div className="font-semibold text-gray-900">{f.title}</div>
                                  <div className="text-xs text-gray-500">
                                    Priority: {f.priority} • Reliability: {f.reliability}
                                  </div>
                                  {f.anchor?.text && <div className="text-sm text-gray-700 mt-1">{f.anchor.text}</div>}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* ═══════════════════════════════════════════════════════════════════
                            OMEGA: Reasoning Layer (Clinical Interpretation)
                            Shows ALL claims from the reasoning service
                        ═══════════════════════════════════════════════════════════════════ */}
                        {analysisReport.reasoning && (
                          <div className="bg-indigo-50 rounded p-3 border border-indigo-200">
                            <h5 className="font-semibold text-indigo-900 mb-2">🧠 Clinical Reasoning</h5>
                            
                            {/* Clinical Summary */}
                            {analysisReport.reasoning.clinical_summary && (
                              <div className="mb-3 p-2 bg-white rounded">
                                <div className="text-xs font-medium text-indigo-700 mb-1">Clinical Summary</div>
                                <div className="text-sm text-gray-800">{analysisReport.reasoning.clinical_summary}</div>
                              </div>
                            )}
                            
                            {/* Interpretation */}
                            {analysisReport.reasoning.interpretation && (
                              <div className="mb-3 p-2 bg-white rounded">
                                <div className="text-xs font-medium text-indigo-700 mb-1">Interpretation</div>
                                <div className="text-sm text-gray-700 whitespace-pre-wrap">{analysisReport.reasoning.interpretation}</div>
                              </div>
                            )}
                            
                            {/* Claims */}
                            {asArray<any>(analysisReport.reasoning.claims).length > 0 && (
                              <div className="space-y-2">
                                <div className="text-xs font-medium text-indigo-700">Clinical Findings ({asArray<any>(analysisReport.reasoning.claims).length})</div>
                                {asArray<any>(analysisReport.reasoning.claims).map((claim: any, idx: number) => (
                                  <div key={claim?.claim_id || idx} className="p-2 bg-white rounded border-l-2 border-indigo-400">
                                    <div className="text-sm font-medium text-gray-900">{claim?.title || 'Finding'}</div>
                                    <div className="text-xs text-gray-600 mt-1">{claim?.sentence}</div>
                                    <div className="flex gap-2 mt-1 text-xs">
                                      <span className={`px-1 rounded ${claim?.clinical_grade === 'planning_grade' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                        {claim?.clinical_grade || 'screening'}
                                      </span>
                                      <span className="text-gray-500">Confidence: {((claim?.confidence || 0) * 100).toFixed(0)}%</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* ═══════════════════════════════════════════════════════════════════
                            OMEGA: Lab Metrics with Ranges and Status
                            Shows ALL metrics with normal ranges and interpretation
                        ═══════════════════════════════════════════════════════════════════ */}
                        {analysisReport.lab_metrics && (
                          <div className="bg-emerald-50 rounded p-3 border border-emerald-200">
                            <h5 className="font-semibold text-emerald-900 mb-2">📊 Lab Metrics Analysis</h5>
                            
                            {/* Summary */}
                            {analysisReport.lab_metrics.summary && (
                              <div className="flex gap-3 mb-3 text-xs">
                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded">
                                  ✅ {analysisReport.lab_metrics.summary.within_normal} Normal
                                </span>
                                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded">
                                  ⬇️ {analysisReport.lab_metrics.summary.below_normal} Below
                                </span>
                                <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded">
                                  ⬆️ {analysisReport.lab_metrics.summary.above_normal} Above
                                </span>
                              </div>
                            )}
                            
                            {/* Disclaimer */}
                            {analysisReport.lab_metrics.disclaimer && (
                              <div className="text-xs text-emerald-700 mb-3 p-2 bg-white rounded">
                                ℹ️ {analysisReport.lab_metrics.disclaimer}
                              </div>
                            )}
                            
                            {/* Categories */}
                            {asArray<any>(analysisReport.lab_metrics.categories).map((cat: any, ci: number) => (
                              <div key={cat?.id || ci} className="mb-3 border rounded bg-white">
                                <div className="text-sm font-semibold text-emerald-800 p-2 bg-emerald-100">
                                  {cat?.title || cat?.id || "Category"}
                                </div>
                                <div className="p-2 space-y-2">
                                  {asArray<any>(cat?.rows).map((row: any, ri: number) => {
                                    const statusColors: Record<string, string> = {
                                      within: 'text-green-600',
                                      below: 'text-yellow-600',
                                      above: 'text-orange-600',
                                      likely_below: 'text-yellow-500',
                                      likely_above: 'text-orange-500',
                                      screening: 'text-gray-500',
                                      unknown: 'text-gray-400',
                                    };
                                    const statusEmoji: Record<string, string> = {
                                      within: '✅',
                                      below: '⬇️',
                                      above: '⬆️',
                                      likely_below: '↓',
                                      likely_above: '↑',
                                      screening: '🔍',
                                      unknown: '❓',
                                    };
                                    return (
                                      <div key={`lab-${ci}-${ri}`} className="border-b pb-2 last:border-0">
                                        <div className="flex justify-between items-center">
                                          <span className="text-sm text-gray-700">{row?.name}</span>
                                          <span className={`font-medium ${statusColors[row?.status] || 'text-gray-600'}`}>
                                            {statusEmoji[row?.status] || ''} {row?.value ?? '—'} {row?.unit}
                                          </span>
                                        </div>
                                        <div className="text-xs text-gray-500 flex justify-between mt-1">
                                          <span>Range: {row?.range_low} – {row?.range_high} {row?.unit}</span>
                                          <span className={statusColors[row?.status] || ''}>{row?.status_label}</span>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* ═══════════════════════════════════════════════════════════════════
                            Measurements (ALL categories, ALL rows - no limits)
                        ═══════════════════════════════════════════════════════════════════ */}
                        {asArray<any>(analysisReport.measurements?.categories).length > 0 && (
                          <div className="bg-white rounded p-3">
                            <h5 className="font-medium text-gray-800 mb-2">📐 All Measurements</h5>
                            <div className="space-y-3">
                              {/* OMEGA: Show ALL categories, ALL rows - no slice limits */}
                              {asArray<any>(analysisReport.measurements.categories).map((cat: any, ci: number) => (
                                <div key={cat?.id || ci} className="border rounded p-2">
                                  <div className="text-sm font-semibold text-gray-900 mb-1">
                                    {cat?.title || cat?.id || "Category"}
                                  </div>
                                  <div className="grid grid-cols-1 gap-2 text-sm">
                                    {/* OMEGA: Show ALL rows - no slice limit */}
                                    {asArray<any>(cat?.rows).map((row: any, ri: number) => {
                                      const label = asString(row?.label) || "metric";
                                      const unit = asString(row?.unit);
                                      const value = row?.value ?? "—";
                                      return (
                                        <div key={`${ci}-${ri}`} className="flex items-center justify-between border-b pb-1">
                                          <span className="text-gray-700">{label}</span>
                                          <span className="font-medium text-gray-900">
                                            {value}{unit ? ` ${unit}` : ""}
                                          </span>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Fallback */}
                        {!analysisReport.top_cards && !analysisReport.measurements && !analysisReport.lab_metrics && (
                          <div className="bg-white rounded p-3">
                            <h5 className="font-medium text-gray-800 mb-2">Raw Sealed Report (fallback)</h5>
                            <pre className="text-xs whitespace-pre-wrap break-words text-gray-700">{analysisResults}</pre>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Receipt Display */}
                    {receiptData && (
                      <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
                        <h4 className="font-semibold text-green-800 text-sm mb-2">✓ Payment Receipt</h4>
                        <div className="text-xs text-green-700 space-y-1">
                          <p><strong>Transaction ID:</strong> {receiptData.transactionId}</p>
                          <p><strong>Email:</strong> {receiptData.email}</p>
                          <p><strong>Date:</strong> {receiptData.date}</p>
                          <p><strong>Amount:</strong> $20.00 USD</p>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </DialogContent>

      <CheckoutDialog
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        price="$20.00"
        productName="Video Analysis Report"
        onPaymentComplete={useCallback(() => {
          // Payment succeeded - unlock video analysis immediately
          console.log('[VideoAnalysis] Payment completed, unlocking analysis');
          setIsPaid(true);
          
          // Generate receipt (email will be added when user provides it)
          const userEmail = sessionStorage.getItem('userEmail') || '';
          const txnId = 'TXN-' + (crypto.randomUUID ? crypto.randomUUID().substring(0, 13).toUpperCase() : Date.now().toString(36).toUpperCase());
          
          if (userEmail) {
            setReceiptData({
              email: userEmail,
              transactionId: txnId,
              date: new Date().toLocaleString(),
            });
          }
          
          toast({
            title: "Payment Successful!",
            description: "Video analysis unlocked. Please complete email registration.",
            duration: 4000,
          });
        }, [toast])}
      />
    </Dialog>
  );
};

export default VideoAnalysisDialog;
