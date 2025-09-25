import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FileText, Camera, Link, Upload, File } from "lucide-react";

export const UploadCard = ({ onUpload }) => {
  const [activeTab, setActiveTab] = useState('url');
  const [urlInput, setUrlInput] = useState('');
  const [textInput, setTextInput] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef();
  const photoInputRef = useRef();

  const handleUpload = () => {
    if (activeTab === 'url' && urlInput.trim()) {
      onUpload('url', urlInput);
    } else if (activeTab === 'text' && textInput.trim()) {
      onUpload('text', textInput);
    } else if ((activeTab === 'file' || activeTab === 'photo') && selectedFile) {
      onUpload('file', selectedFile);
    }
  };

  const uploadMethods = [
    { id: 'url', label: 'Website Link', icon: Link, desc: 'Paste a medical website URL' },
    { id: 'photo', label: 'Take Photo', icon: Camera, desc: 'Scan medical documents' },
    { id: 'file', label: 'Upload File', icon: FileText, desc: 'PDF or Word documents' },
    { id: 'text', label: 'Paste Text', icon: File, desc: 'Copy and paste content' },
  ];

  return (
    <Card className="w-full max-w-lg mx-auto shadow-card hover:shadow-hover transition-all duration-300 animate-slide-up">
      <CardContent className="p-6">
        <div className="text-center mb-6">
          <div className="bg-gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Upload className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Upload Medical Content</h2>
          <p className="text-muted-foreground text-sm">Choose how you'd like to add your medical content for simplification</p>
        </div>

        {/* Upload Method Tabs */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {uploadMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setActiveTab(method.id)}
              className={`p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                activeTab === method.id
                  ? 'border-primary bg-primary-light text-primary-foreground'
                  : 'border-border hover:border-primary/50 hover:bg-secondary'
              }`}
            >
              <method.icon className={`w-5 h-5 mb-2 ${activeTab === method.id ? 'text-primary-foreground' : 'text-primary'}`} />
              <div className="text-sm font-medium">{method.label}</div>
              <div className={`text-xs ${activeTab === method.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                {method.desc}
              </div>
            </button>
          ))}
        </div>

        {/* Upload Content */}
        <div className="space-y-4">
          {activeTab === 'url' && (
            <div className="space-y-3">
              <Label htmlFor="url-input">Medical Website URL</Label>
              <Input
                id="url-input"
                type="url"
                placeholder="https://example.com/medical-info"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className="h-12"
              />
            </div>
          )}

          {activeTab === 'photo' && (
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">Take a photo of your medical document</p>
              <input
                ref={photoInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                style={{ display: 'none' }}
                onChange={e => setSelectedFile(e.target.files[0])}
              />
              <Button variant="outline" className="w-full" onClick={() => photoInputRef.current.click()}>
                <Camera className="w-4 h-4 mr-2" />
                {selectedFile ? selectedFile.name : 'Open Camera'}
              </Button>
            </div>
          )}

          {activeTab === 'file' && (
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">Upload PDF, Word documents, or photo</p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,image/*"
                style={{ display: 'none' }}
                onChange={e => setSelectedFile(e.target.files[0])}
              />
              <Button variant="outline" className="w-full" onClick={() => fileInputRef.current.click()}>
                <Upload className="w-4 h-4 mr-2" />
                {selectedFile ? selectedFile.name : 'Choose File'}
              </Button>
            </div>
          )}

          {activeTab === 'text' && (
            <div className="space-y-3">
              <Label htmlFor="text-input">Medical Text Content</Label>
              <Textarea
                id="text-input"
                placeholder="Paste your medical content here..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                className="min-h-[120px] resize-none"
              />
            </div>
          )}

          <Button 
            onClick={handleUpload}
            className="w-full h-12 bg-gradient-primary hover:shadow-hover transition-all duration-200"
            disabled={
              (activeTab === 'url' && !urlInput.trim()) ||
              (activeTab === 'text' && !textInput.trim()) ||
              ((activeTab === 'photo' || activeTab === 'file') && !selectedFile)
            }
          >
            Process Content
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};







