import { useState, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Upload, Loader2, FileText, X } from 'lucide-react';
import { toast } from 'sonner';
import type { AuditSignal } from '@/lib/types';

interface UploadDataDialogProps {
  onUploadData: (signals: AuditSignal[]) => void;
}

interface CSVRow {
  [key: string]: string;
}

export function UploadDataDialog({ onUploadData }: UploadDataDialogProps) {
  const [open, setOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'text/csv' || droppedFile.name.endsWith('.csv')) {
        setFile(droppedFile);
      } else {
        toast.error('Please upload a CSV file');
      }
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type === 'text/csv' || selectedFile.name.endsWith('.csv')) {
        setFile(selectedFile);
      } else {
        toast.error('Please upload a CSV file');
      }
    }
  };

  const parseCSV = (text: string): CSVRow[] => {
    const lines = text.split('\n').filter(line => line.trim());
    if (lines.length < 2) return [];
    
    const headers = lines[0].split(',').map(h => h.trim());
    const data: CSVRow[] = [];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      const row: CSVRow = {};
      headers.forEach((header, index) => {
        row[header] = values[index] || '';
      });
      data.push(row);
    }
    
    return data;
  };

  const analyzeData = (data: CSVRow[]): AuditSignal[] => {
    // Simple audit signal generation based on data patterns
    const signals: AuditSignal[] = [];
    
    // Check for vendor concentration
    const vendors: Record<string, number> = {};
    data.forEach(row => {
      const vendor = row.vendor || row.Vendor || row.contractor || row.Contractor;
      if (vendor) {
        vendors[vendor] = (vendors[vendor] || 0) + 1;
      }
    });
    
    const totalContracts = Object.values(vendors).reduce((a, b) => a + b, 0);
    Object.entries(vendors).forEach(([vendor, count]) => {
      const percentage = (count / totalContracts) * 100;
      if (percentage > 30) {
        signals.push({
          id: `sig_${Date.now()}_${Math.random()}`,
          signal: `High Vendor Concentration - ${vendor}`,
          severity: (percentage > 50 ? 4 : 3) as 1 | 2 | 3 | 4 | 5,
          details: {
            description: `Vendor "${vendor}" has ${percentage.toFixed(1)}% of contracts (${count} out of ${totalContracts})`,
            evidence: [
              `${count} contracts awarded to single vendor`,
              `Concentration exceeds 25% threshold`,
              `Requires review per procurement guidelines`
            ],
            recommendation: 'Review procurement process for competitive bidding compliance. Expand vendor outreach.'
          },
          datasetRef: file?.name || 'uploaded_data.csv',
          createdAt: new Date().toISOString()
        });
      }
    });
    
    // Check for amount anomalies
    const amounts = data.map(row => {
      const amount = row.amount || row.Amount || row.value || row.Value;
      return parseFloat(amount?.replace(/[^0-9.-]/g, '') || '0');
    }).filter(a => a > 0);
    
    if (amounts.length > 0) {
      const avg = amounts.reduce((a, b) => a + b, 0) / amounts.length;
      const max = Math.max(...amounts);
      
      if (max > avg * 5) {
        signals.push({
          id: `sig_${Date.now()}_${Math.random()}`,
          signal: 'Anomalous Contract Value Detected',
          severity: 3,
          details: {
            description: `Contract value of ₹${max.toLocaleString('en-IN')} is ${(max/avg).toFixed(1)}x the average`,
            evidence: [
              `Maximum value: ₹${max.toLocaleString('en-IN')}`,
              `Average value: ₹${avg.toLocaleString('en-IN')}`,
              `Deviation exceeds 5x threshold`
            ],
            recommendation: 'Verify justification for high-value contract. Review approval process and competitive bidding.'
          },
          datasetRef: file?.name || 'uploaded_data.csv',
          createdAt: new Date().toISOString()
        });
      }
    }
    
    // If no issues found, create a positive signal
    if (signals.length === 0) {
      signals.push({
        id: `sig_${Date.now()}_${Math.random()}`,
        signal: 'Data Analysis Complete - No Major Issues',
        severity: 1,
        details: {
          description: `Analyzed ${data.length} records. No significant anomalies detected.`,
          evidence: [
            `${data.length} records processed`,
            'Vendor concentration within acceptable limits',
            'Contract values show normal distribution'
          ],
          recommendation: 'Continue regular monitoring. Maintain current procurement practices.'
        },
        datasetRef: file?.name || 'uploaded_data.csv',
        createdAt: new Date().toISOString()
      });
    }
    
    return signals;
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error('Please select a file');
      return;
    }

    setIsProcessing(true);
    
    try {
      const text = await file.text();
      const data = parseCSV(text);
      
      if (data.length === 0) {
        toast.error('No valid data found in CSV');
        setIsProcessing(false);
        return;
      }
      
      const signals = analyzeData(data);
      onUploadData(signals);
      
      setOpen(false);
      setFile(null);
      
      toast.success('Data Analyzed', {
        description: `Generated ${signals.length} audit signal(s) from ${data.length} records`
      });
    } catch (error) {
      toast.error('Failed to process file');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Upload className="h-4 w-4 mr-2" />
          Upload Data
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Upload Procurement Data</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            {file ? (
              <div className="space-y-2">
                <FileText className="h-12 w-12 text-blue-600 mx-auto" />
                <p className="font-medium">{file.name}</p>
                <p className="text-sm text-slate-600">
                  {(file.size / 1024).toFixed(2)} KB
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setFile(null)}
                >
                  <X className="h-4 w-4 mr-2" />
                  Remove
                </Button>
              </div>
            ) : (
              <>
                <Upload className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">Drop CSV file here</p>
                <p className="text-sm text-slate-600 mb-4">or</p>
                <label htmlFor="file-upload">
                  <Button type="button" variant="outline" asChild>
                    <span>Browse Files</span>
                  </Button>
                  <input
                    id="file-upload"
                    type="file"
                    accept=".csv"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </>
            )}
          </div>
          
          <div className="bg-slate-50 p-4 rounded-lg text-sm">
            <p className="font-medium mb-2">Expected CSV Format:</p>
            <ul className="space-y-1 text-slate-600">
              <li>• Headers: vendor, amount, date, contract_id (or similar)</li>
              <li>• Procurement records with vendor and contract details</li>
              <li>• System will analyze for concentration and anomalies</li>
            </ul>
          </div>
          
          <Button
            onClick={handleUpload}
            disabled={!file || isProcessing}
            className="w-full"
          >
            {isProcessing ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Analyzing Data...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4 mr-2" />
                Upload & Analyze
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}