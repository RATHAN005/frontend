import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { Label } from '../components/ui/label.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs.jsx';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select.jsx';
import { Progress } from '../components/ui/progress.jsx';
import { UserCircle, Plus, CheckCircle, Clock, X } from 'lucide-react';
import { toast } from 'sonner';
import { mockEmployees } from '../data/mockData.js';

export const HRManagement = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [employees, setEmployees] = useState(mockEmployees);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    department: '',
    designation: '',
    manager: '',
    joiningDate: '',
    salary: '',
    currency: 'USD'
  });

  const probationEmployees = employees.filter((e) => e.status === 'probation');
  const totalSteps = 3; // Corrected from 5 based on actual steps

  const exitChecklistItems = [
    { id: 1, title: 'Exit Interview Completed', done: true },
    { id: 2, title: 'Assets Returned', done: true },
    { id: 3, title: 'Access Revoked', done: false },
    { id: 4, title: 'Final Settlement', done: false },
    { id: 5, title: 'Experience Letter Issued', done: false },
  ];

  const handleInputChange = (field, value) => {
    setNewEmployee(prev => ({ ...prev, [field]: value }));
  };

  const handleOnboard = () => {
    const emp = {
      id: employees.length + 1,
      ...newEmployee,
      status: 'probation', // Default to probation
      employeeId: `EMP${1000 + employees.length + 1}`
    };
    setEmployees([...employees, emp]);
    toast.success("Employee onboarded successfully!");
    setIsDialogOpen(false);
    setCurrentStep(1);
    setNewEmployee({
      name: '', email: '', phone: '', dob: '', department: '', designation: '', manager: '', joiningDate: '', salary: '', currency: 'USD'
    });
  };

  const handleConfirmProbation = (id) => {
    setEmployees(employees.map(emp =>
      emp.id === id ? { ...emp, status: 'Active' } : emp
    ));
    toast.success("Employee probation confirmed!");
  };

  const handleReviewProbation = (name) => {
    toast.info(`Review process started for ${name}`);
  };

  const handleAcceptResignation = () => {
    toast.success("Resignation accepted. Exit process initiated.");
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">HR Management Console</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Manage onboarding, probation, and exit processes
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Onboard Employee
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Employee Onboarding Wizard</DialogTitle>
              <DialogDescription>
                Step {currentStep} of {totalSteps}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <Progress value={(currentStep / totalSteps) * 100} />

              {currentStep === 1 && (
                <div className="space-y-4">
                  <h3>Personal Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Full Name</Label>
                      <Input
                        placeholder="Enter full name"
                        value={newEmployee.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input
                        type="email"
                        placeholder="Enter email"
                        value={newEmployee.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Phone</Label>
                      <Input
                        placeholder="Enter phone number"
                        value={newEmployee.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Date of Birth</Label>
                      <Input
                        type="date"
                        value={newEmployee.dob}
                        onChange={(e) => handleInputChange('dob', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <h3>Job Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Department</Label>
                      <Select onValueChange={(v) => handleInputChange('department', v)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Engineering">Engineering</SelectItem>
                          <SelectItem value="HR">Human Resources</SelectItem>
                          <SelectItem value="Sales">Sales</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Designation</Label>
                      <Input
                        placeholder="Enter designation"
                        value={newEmployee.designation}
                        onChange={(e) => handleInputChange('designation', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Reporting Manager</Label>
                      <Select onValueChange={(v) => handleInputChange('manager', v)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select manager" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Jane Smith">Jane Smith</SelectItem>
                          <SelectItem value="Bob Williams">Bob Williams</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Joining Date</Label>
                      <Input
                        type="date"
                        value={newEmployee.joiningDate}
                        onChange={(e) => handleInputChange('joiningDate', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <h3>Compensation</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Annual Salary</Label>
                      <Input
                        type="number"
                        placeholder="Enter salary"
                        value={newEmployee.salary}
                        onChange={(e) => handleInputChange('salary', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Currency</Label>
                      <Select defaultValue="USD" onValueChange={(v) => handleInputChange('currency', v)}>
                        <SelectTrigger>
                          <SelectValue placeholder="USD" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="USD">USD</SelectItem>
                          <SelectItem value="EUR">EUR</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                >
                  Previous
                </Button>
                <Button
                  onClick={() => {
                    if (currentStep === totalSteps) {
                      handleOnboard();
                    } else {
                      setCurrentStep(Math.min(totalSteps, currentStep + 1));
                    }
                  }}
                >
                  {currentStep === totalSteps ? 'Complete' : 'Next'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="probation" className="w-full">
        <TabsList>
          <TabsTrigger value="probation">Probation Tracking</TabsTrigger>
          <TabsTrigger value="resignation">Resignation Processing</TabsTrigger>
          <TabsTrigger value="exit">Exit Checklist</TabsTrigger>
        </TabsList>

        <TabsContent value="probation" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {probationEmployees.length === 0 ? (
              <div className="col-span-full p-4 text-center text-gray-500 border rounded-lg bg-slate-50 dark:bg-slate-900/50">
                No employees currently on probation.
              </div>
            ) : (
              probationEmployees.map((emp) => (
                <Card key={emp.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900 flex items-center justify-center">
                        <UserCircle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                      </div>
                      <div>
                        <CardTitle className="text-sm">{emp.name}</CardTitle>
                        <p className="text-xs text-gray-500">{emp.designation}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>Probation Progress</span>
                        <span>75%</span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                    <div className="text-xs text-gray-500">
                      <p>Started: {emp.joiningDate ? new Date(emp.joiningDate).toLocaleDateString() : 'N/A'}</p>
                      <p>Expected Confirmation: 45 days remaining</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleReviewProbation(emp.name)}
                      >
                        Review
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => handleConfirmProbation(emp.id)}
                      >
                        Confirm
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="resignation">
          <Card>
            <CardHeader>
              <CardTitle>Resignation Processing Workflow</CardTitle>
              <CardDescription>Active resignation cases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border rounded-lg p-4 dark:border-gray-800">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                        <span className="text-sm">RD</span>
                      </div>
                      <div>
                        <p>Robert Davis</p>
                        <p className="text-sm text-gray-500">Engineering Manager</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                      Notice Period
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-500 space-y-1">
                    <p>Resignation Date: Jan 10, 2024</p>
                    <p>Last Working Day: Feb 10, 2024</p>
                    <p>Notice Period: 30 days (Standard)</p>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleAcceptResignation}
                    >
                      Accept Resignation
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exit">
          <Card>
            <CardHeader>
              <CardTitle>Exit Checklist</CardTitle>
              <CardDescription>Complete all steps for employee exit</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {exitChecklistItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-3 border rounded-lg dark:border-gray-800"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${item.done
                        ? 'bg-green-100 dark:bg-green-900'
                        : 'bg-gray-100 dark:bg-gray-800'
                      }`}>
                      {item.done ? (
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                      ) : (
                        <Clock className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                    <span className="flex-1">{item.title}</span>
                    {!item.done && (
                      <Button size="sm" variant="ghost">
                        Mark Complete
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
