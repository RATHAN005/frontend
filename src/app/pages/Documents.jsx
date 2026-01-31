import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Input } from '../components/ui/input.jsx';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog.jsx';
import { Label } from '../components/ui/label.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select.jsx';
import { Upload, Eye, Download, FileText, Search, Filter, X } from 'lucide-react';
import { mockDocuments } from '../data/mockData.js';
import { toast } from 'sonner';

export const Documents = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewingDocument, setViewingDocument] = useState(null);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

  const getStatusBadge = (status) => {
    const variants = {
      verified: 'bg-green-50 text-green-700 border-green-200',
      pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      rejected: 'bg-red-50 text-red-700 border-red-200',
    };
    return variants[status] || variants.pending;
  };

  const filteredDocuments = mockDocuments.filter((doc) =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleView = (doc) => {
    setViewingDocument(doc);
  };

  const handleDownload = (doc) => {
    toast.success(`Downloading ${doc.name}...`);
    // Simulate download
    setTimeout(() => {
      toast.success('Download completed!');
    }, 1500);
  };

  const handleUpload = () => {
    toast.success('Document uploaded successfully!');
    setUploadDialogOpen(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl">Document Management</h1>
        <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Upload className="w-4 h-4" />
              Upload Document
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload New Document</DialogTitle>
              <DialogDescription>
                Add a new document to your profile
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="docType">Document Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select document type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="id">ID Proof</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="nda">NDA</SelectItem>
                    <SelectItem value="certificate">Certificate</SelectItem>
                    <SelectItem value="experience">Experience Letter</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="file">Choose File</Label>
                <div className="mt-2 border-2 border-dashed rounded-lg p-8 text-center hover:border-teal-300 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm text-gray-500">
                    Drag & drop files here or click to browse
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Supported formats: PDF, JPG, PNG (Max 10MB)
                  </p>
                </div>
              </div>
              <Button className="w-full" onClick={handleUpload}>Upload Document</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search documents..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDocuments.map((doc) => (
          <Card key={doc.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-lg bg-teal-50 dark:bg-teal-900/20 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                </div>
                <Badge variant="outline" className={getStatusBadge(doc.status)}>
                  {doc.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm truncate">{doc.name}</p>
                <p className="text-xs text-gray-500">{doc.type}</p>
              </div>
              <div className="text-xs text-gray-500">
                <p>Uploaded: {new Date(doc.uploadDate).toLocaleDateString()}</p>
                {doc.expiryDate && (
                  <p className="text-orange-600">
                    Expires: {new Date(doc.expiryDate).toLocaleDateString()}
                  </p>
                )}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 gap-1" onClick={() => handleView(doc)}>
                  <Eye className="w-3 h-3" />
                  View
                </Button>
                <Button variant="outline" size="sm" className="flex-1 gap-1" onClick={() => handleDownload(doc)}>
                  <Download className="w-3 h-3" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDocuments.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 mx-auto text-gray-400 mb-3" />
          <p className="text-gray-500">No documents found</p>
        </div>
      )}

      {/* Document Viewer Dialog */}
      <Dialog open={!!viewingDocument} onOpenChange={() => setViewingDocument(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>{viewingDocument?.name}</span>
              <Button variant="ghost" size="icon" onClick={() => setViewingDocument(null)}>
                <X className="w-4 h-4" />
              </Button>
            </DialogTitle>
            <DialogDescription>
              {viewingDocument?.type} - Uploaded on {viewingDocument && new Date(viewingDocument.uploadDate).toLocaleDateString()}
            </DialogDescription>
          </DialogHeader>
          <div className="border rounded-lg bg-gray-50 dark:bg-gray-900 p-8 min-h-[500px] flex items-center justify-center">
            <div className="text-center space-y-4">
              <FileText className="w-24 h-24 mx-auto text-gray-400" />
              <div>
                <p className="text-lg mb-2">{viewingDocument?.name}</p>
                <p className="text-sm text-gray-500">Document Preview</p>
                <p className="text-xs text-gray-400 mt-2">
                  In a real application, this would display the actual document content
                </p>
              </div>
              <div className="flex gap-2 justify-center pt-4">
                <Button onClick={() => viewingDocument && handleDownload(viewingDocument)} className="gap-2">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
                <Button variant="outline" onClick={() => setViewingDocument(null)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
