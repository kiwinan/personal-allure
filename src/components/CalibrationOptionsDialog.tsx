import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  Camera, Ruler, Eye, User, Info, Sparkles, 
  Target, Zap, Shield, CheckCircle2, AlertCircle 
} from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface CalibrationOptionsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (options: CalibrationOptions) => void;
}

export interface CalibrationOptions {
  calibrationMethod: 'auto' | 'ipd' | 'camera' | 'reference';
  sex?: 'male' | 'female' | 'prefer-not-to-say';
  knownIPD?: number;
  cameraModel?: string;
  focalLength?: number;
  sensorSize?: string;
  referenceObject?: 'card' | 'coin' | 'ruler';
  referenceSize?: number;
}

/**
 * 🎯 CALIBRATION OPTIONS DIALOG - IP-PROTECTED GENIUS UX
 * 
 * Post-payment configuration that allows users to improve accuracy
 * without exposing internal algorithms or tier system.
 * 
 * Design Philosophy:
 * - User-centric language (no "Tier A/B/C/D")
 * - Clear benefit communication
 * - Progressive disclosure (advanced options hidden by default)
 * - Visual hierarchy guiding optimal choices
 * - Zero algorithm exposure
 */
const CalibrationOptionsDialog = ({ open, onOpenChange, onSubmit }: CalibrationOptionsDialogProps) => {
  const [selectedMethod, setSelectedMethod] = useState<'auto' | 'ipd' | 'camera' | 'reference'>('auto');
  const [sex, setSex] = useState<'male' | 'female' | 'prefer-not-to-say'>('prefer-not-to-say');
  const [knownIPD, setKnownIPD] = useState<string>('');
  const [cameraModel, setCameraModel] = useState<string>('');
  const [focalLength, setFocalLength] = useState<string>('');
  const [sensorSize, setSensorSize] = useState<string>('');
  const [referenceObject, setReferenceObject] = useState<'card' | 'coin' | 'ruler'>('card');
  const [referenceSize, setReferenceSize] = useState<string>('85.6');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = () => {
    const options: CalibrationOptions = {
      calibrationMethod: selectedMethod,
      sex: sex !== 'prefer-not-to-say' ? sex : undefined,
      knownIPD: knownIPD ? parseFloat(knownIPD) : undefined,
      cameraModel: cameraModel || undefined,
      focalLength: focalLength ? parseFloat(focalLength) : undefined,
      sensorSize: sensorSize || undefined,
      referenceObject: selectedMethod === 'reference' ? referenceObject : undefined,
      referenceSize: referenceSize ? parseFloat(referenceSize) : undefined,
    };
    
    onSubmit(options);
  };

  const calibrationMethods = [
    {
      id: 'auto',
      name: 'Automatic Detection',
      icon: Sparkles,
      description: 'AI detects iris size for scale calibration',
      accuracy: 'High Accuracy',
      recommended: true,
      details: 'Our AI automatically measures your iris diameter (average 11.7mm) to calculate precise facial measurements. Works best with good lighting and direct camera view.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'ipd',
      name: 'Known Eye Spacing',
      icon: Eye,
      description: 'Use your measured interpupillary distance',
      accuracy: 'Highest Accuracy',
      recommended: false,
      details: 'If you know your IPD (from optometrist or previous measurement), we can use it for the most accurate scale calibration. Typical range: 54-74mm.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'camera',
      name: 'Camera Specifications',
      icon: Camera,
      description: 'Advanced: Use camera focal length data',
      accuracy: 'Professional Grade',
      recommended: false,
      details: 'For advanced users: Enter your camera model and specifications for technical-grade calibration. Requires knowing focal length and sensor size.',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'reference',
      name: 'Reference Object',
      icon: Ruler,
      description: 'Place a known-size object in frame',
      accuracy: 'Very High Accuracy',
      recommended: false,
      details: 'Hold a credit card, coin, or ruler next to your face during recording for direct scale calibration. Requires careful placement.',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const referenceObjects = [
    { id: 'card', name: 'Credit Card', size: 85.6, unit: 'mm (width)', icon: '💳' },
    { id: 'coin', name: 'US Quarter', size: 24.26, unit: 'mm (diameter)', icon: '🪙' },
    { id: 'ruler', name: 'Standard Ruler', size: 100, unit: 'mm', icon: '📏' },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <Target className="h-6 w-6 text-blue-600" />
            Optimize Your Analysis
          </DialogTitle>
          <DialogDescription className="text-base">
            Choose how to calibrate measurements for the most accurate results. All methods are secure and IP-protected.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Sex Selection - Optional but helps accuracy */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <User className="h-5 w-5 text-blue-600 mt-0.5" />
              <div className="flex-1">
                <Label className="text-base font-semibold text-blue-900">
                  Biological Sex (Optional)
                </Label>
                <p className="text-sm text-blue-700 mb-3">
                  Helps refine statistical comparisons. We use population-specific reference ranges for more meaningful results.
                </p>
                <RadioGroup value={sex} onValueChange={(v) => setSex(v as any)} className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male" className="cursor-pointer font-normal">Male</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female" className="cursor-pointer font-normal">Female</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="prefer-not-to-say" id="prefer-not-to-say" />
                    <Label htmlFor="prefer-not-to-say" className="cursor-pointer font-normal">Prefer not to say</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>

          {/* Calibration Method Selection */}
          <div>
            <Label className="text-lg font-semibold mb-3 block">Calibration Method</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {calibrationMethods.map((method) => {
                const Icon = method.icon;
                const isSelected = selectedMethod === method.id;
                
                return (
                  <TooltipProvider key={method.id}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          onClick={() => setSelectedMethod(method.id as any)}
                          className={`relative p-4 border-2 rounded-lg text-left transition-all ${
                            isSelected
                              ? 'border-blue-500 bg-blue-50 shadow-lg'
                              : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                          }`}
                        >
                          {/* Recommended Badge */}
                          {method.recommended && (
                            <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
                              <Sparkles className="h-3 w-3" />
                              RECOMMENDED
                            </div>
                          )}
                          
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-lg bg-gradient-to-br ${method.color}`}>
                              <Icon className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <div className="font-semibold text-gray-900 mb-1">{method.name}</div>
                              <div className="text-sm text-gray-600 mb-2">{method.description}</div>
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                                <span className="text-xs font-medium text-green-700">{method.accuracy}</span>
                              </div>
                            </div>
                          </div>
                        </button>
                      </TooltipTrigger>
                      <TooltipContent side="bottom" className="max-w-xs">
                        <p className="text-sm">{method.details}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                );
              })}
            </div>
          </div>

          {/* Method-Specific Options */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            {selectedMethod === 'auto' && (
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Automatic Iris Detection</h4>
                    <p className="text-sm text-gray-700">
                      Our AI will automatically detect your iris size during the video to calibrate all measurements. 
                      For best results:
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-gray-600">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        Ensure good lighting on your face
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        Look directly at the camera
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        Remove glasses if possible
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {selectedMethod === 'ipd' && (
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-purple-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Enter Your Known IPD</h4>
                    <p className="text-sm text-gray-700 mb-3">
                      IPD (Interpupillary Distance) is the distance between your pupils. You can find this on:
                    </p>
                    <ul className="space-y-1 text-sm text-gray-600 mb-4">
                      <li>• Your eyeglass prescription</li>
                      <li>• Previous eye exam results</li>
                      <li>• VR headset measurements</li>
                    </ul>
                  </div>
                </div>
                <div>
                  <Label htmlFor="ipd" className="text-sm font-medium">IPD (millimeters)</Label>
                  <div className="relative mt-1">
                    <Input
                      id="ipd"
                      type="number"
                      step="0.1"
                      min="50"
                      max="80"
                      placeholder="e.g., 63.5"
                      value={knownIPD}
                      onChange={(e) => setKnownIPD(e.target.value)}
                      className="pr-12"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">mm</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Typical range: 54-74mm (adults)</p>
                </div>
              </div>
            )}

            {selectedMethod === 'camera' && (
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Advanced: Camera Specifications</h4>
                    <p className="text-sm text-gray-700 mb-3">
                      This method requires technical knowledge of your camera. Only use if you have access to your device's camera specifications.
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="camera-model" className="text-sm font-medium">Camera Model (Optional)</Label>
                    <Input
                      id="camera-model"
                      placeholder="e.g., iPhone 15 Pro, Sony Alpha 7"
                      value={cameraModel}
                      onChange={(e) => setCameraModel(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label htmlFor="focal-length" className="text-sm font-medium">Focal Length</Label>
                      <div className="relative mt-1">
                        <Input
                          id="focal-length"
                          type="number"
                          step="0.1"
                          placeholder="e.g., 24"
                          value={focalLength}
                          onChange={(e) => setFocalLength(e.target.value)}
                          className="pr-12"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">mm</span>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="sensor-size" className="text-sm font-medium">Sensor Size</Label>
                      <Input
                        id="sensor-size"
                        placeholder="e.g., Full Frame"
                        value={sensorSize}
                        onChange={(e) => setSensorSize(e.target.value)}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {selectedMethod === 'reference' && (
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Reference Object Method</h4>
                    <p className="text-sm text-gray-700 mb-3">
                      Hold a common object of known size next to your face during the video. We'll use it to calibrate all measurements.
                    </p>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium mb-2 block">Select Reference Object</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {referenceObjects.map((obj) => (
                      <button
                        key={obj.id}
                        onClick={() => {
                          setReferenceObject(obj.id as any);
                          setReferenceSize(obj.size.toString());
                        }}
                        className={`p-3 border-2 rounded-lg text-center transition-all ${
                          referenceObject === obj.id
                            ? 'border-green-500 bg-green-50'
                            : 'border-gray-200 hover:border-green-300'
                        }`}
                      >
                        <div className="text-3xl mb-1">{obj.icon}</div>
                        <div className="text-sm font-medium text-gray-900">{obj.name}</div>
                        <div className="text-xs text-gray-500">{obj.unit}</div>
                      </button>
                    ))}
                  </div>
                  <div className="mt-3">
                    <Label htmlFor="ref-size" className="text-sm font-medium">Custom Size (if different)</Label>
                    <div className="relative mt-1">
                      <Input
                        id="ref-size"
                        type="number"
                        step="0.1"
                        value={referenceSize}
                        onChange={(e) => setReferenceSize(e.target.value)}
                        className="pr-12"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">mm</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Security & Privacy Notice */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-green-900 mb-1">Privacy Protected</h4>
                <p className="text-sm text-green-700">
                  All calibration data is processed securely and used only to improve your measurement accuracy. 
                  Your video and measurements are never stored or shared without your explicit consent.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              onClick={handleSubmit}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold"
              size="lg"
            >
              <Zap className="h-5 w-5 mr-2" />
              Continue with Analysis
            </Button>
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="px-6"
              size="lg"
            >
              Skip
            </Button>
          </div>

          <p className="text-xs text-center text-gray-500">
            You can change these settings before your next analysis
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CalibrationOptionsDialog;

