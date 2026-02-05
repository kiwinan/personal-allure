import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Layers, Activity, ScanFace } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ProfessionalsOptionsDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onThreeDClick: () => void;
    onPhotoClick: () => void;
}

const ProfessionalsOptionsDialog = ({
    open,
    onOpenChange,
    onThreeDClick,
    onPhotoClick,
}: ProfessionalsOptionsDialogProps) => {
    const { toast } = useToast();

    const handleDentalClick = () => {
        toast({
            title: "Feature Coming Soon!",
            description: "Dental Analysis reports are currently under development.",
            variant: "default",
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl text-center mb-2">Professional Tools</DialogTitle>
                    <DialogDescription className="text-center mb-6">
                        Select an analysis tool for your clinical practice
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button
                        variant="outline"
                        className="h-auto py-8 flex flex-col gap-4 hover:border-primary hover:bg-primary/5"
                        onClick={() => {
                            onOpenChange(false);
                            onThreeDClick();
                        }}
                    >
                        <div className="p-3 bg-indigo-50 dark:bg-indigo-950/30 rounded-full">
                            <Layers className="h-6 w-6 text-indigo-600" />
                        </div>
                        <div className="text-center">
                            <span className="font-semibold block mb-1">Upload 3D</span>
                            <span className="text-xs text-muted-foreground">Volumetric Analysis</span>
                        </div>
                    </Button>

                    <Button
                        variant="outline"
                        className="h-auto py-8 flex flex-col gap-4 hover:border-primary hover:bg-primary/5"
                        onClick={handleDentalClick}
                    >
                        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-full">
                            <Activity className="h-6 w-6 text-emerald-600" />
                        </div>
                        <div className="text-center">
                            <span className="font-semibold block mb-1">Dental Analysis</span>
                            <span className="text-xs text-muted-foreground">Treatment Reports</span>
                        </div>
                    </Button>

                    <Button
                        variant="outline"
                        className="h-auto py-8 flex flex-col gap-4 hover:border-primary hover:bg-primary/5"
                        onClick={() => {
                            onOpenChange(false);
                            onPhotoClick();
                        }}
                    >
                        <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-full">
                            <ScanFace className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="text-center">
                            <span className="font-semibold block mb-1">Face Analysis</span>
                            <span className="text-xs text-muted-foreground">Symmetry & Esthetics</span>
                        </div>
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default ProfessionalsOptionsDialog;
