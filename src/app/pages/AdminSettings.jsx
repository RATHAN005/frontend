import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { Label } from '../components/ui/label.jsx';
import { Switch } from '../components/ui/switch.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs.jsx';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog.jsx';
import { Building, MapPin, Briefcase, Plus, Edit, Trash } from 'lucide-react';
import { toast } from 'sonner';
import { mockDepartments } from '../data/mockData.js';

export const AdminSettings = () => {
  const [systemSettings, setSystemSettings] = useState({
    emailNotifications: true,
    autoApproval: false,
    twoFactorAuth: true,
    maintenanceMode: false,
  });

  const [departments, setDepartments] = useState(mockDepartments);
  const [isDeptDialogOpen, setIsDeptDialogOpen] = useState(false);
  const [newDept, setNewDept] = useState({ name: '', manager: '' });

  const designations = [
    { id: 1, name: 'Senior Developer', level: 'Senior', department: 'Engineering' },
    { id: 2, name: 'UI/UX Designer', level: 'Mid', department: 'Design' },
    { id: 3, name: 'HR Manager', level: 'Manager', department: 'HR' },
    { id: 4, name: 'Sales Executive', level: 'Junior', department: 'Sales' },
  ];

  const locations = [
    { id: 1, name: 'New York', country: 'USA', employees: 45 },
    { id: 2, name: 'San Francisco', country: 'USA', employees: 32 },
    { id: 3, name: 'London', country: 'UK', employees: 28 },
    { id: 4, name: 'Singapore', country: 'Singapore', employees: 13 },
  ];

  const handleAddDepartment = () => {
    if (!newDept.name || !newDept.manager) {
      toast.error("Please fill in all fields");
      return;
    }
    const dept = {
      id: departments.length + 1,
      name: newDept.name,
      manager: newDept.manager,
      headCount: 0
    };
    setDepartments([...departments, dept]);
    toast.success("Department added successfully!");
    setIsDeptDialogOpen(false);
    setNewDept({ name: '', manager: '' });
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl">Admin Configuration Panel</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Manage system settings, departments, and organizational structure
        </p>
      </div>

      <Tabs defaultValue="departments" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="designations">Designations</TabsTrigger>
          <TabsTrigger value="locations">Locations</TabsTrigger>
          <TabsTrigger value="system">System Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="departments" className="space-y-4">
          <div className="flex justify-end">
            <Dialog open={isDeptDialogOpen} onOpenChange={setIsDeptDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Add Department
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Department</DialogTitle>
                  <DialogDescription>
                    Create a new department in the organization
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label>Department Name</Label>
                    <Input
                      placeholder="e.g., Engineering"
                      value={newDept.name}
                      onChange={(e) => setNewDept({ ...newDept, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Department Head</Label>
                    <Input
                      placeholder="Manager name"
                      value={newDept.manager}
                      onChange={(e) => setNewDept({ ...newDept, manager: e.target.value })}
                    />
                  </div>
                  <Button className="w-full" onClick={handleAddDepartment}>Create Department</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {departments.map((dept) => (
              <Card key={dept.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-lg bg-teal-50 dark:bg-teal-900/20 flex items-center justify-center">
                      <Building className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <h3>{dept.name}</h3>
                  <p className="text-sm text-gray-500">Manager: {dept.manager}</p>
                  <p className="text-sm text-gray-500">
                    {dept.headCount} Employees
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="designations">
          <div className="flex justify-end mb-4">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Add Designation
            </Button>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="divide-y dark:divide-gray-800">
                {designations.map((designation) => (
                  <div
                    key={designation.id}
                    className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-900"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center">
                        <Briefcase className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <p>{designation.name}</p>
                        <p className="text-sm text-gray-500">
                          {designation.department} • {designation.level} Level
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="locations">
          <div className="flex justify-end mb-4">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Add Location
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {locations.map((location) => (
              <Card key={location.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-1">
                  <h3>{location.name}</h3>
                  <p className="text-sm text-gray-500">{location.country}</p>
                  <p className="text-sm text-gray-500">
                    {location.employees} Employees
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="system">
          <Card>
            <CardHeader>
              <CardTitle>System Configuration</CardTitle>
              <CardDescription>
                Manage system-wide settings and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <Label className="text-base">Email Notifications</Label>
                  <p className="text-sm text-gray-500">
                    Send email notifications for important events
                  </p>
                </div>
                <Switch
                  checked={systemSettings.emailNotifications}
                  onCheckedChange={(checked) =>
                    setSystemSettings({ ...systemSettings, emailNotifications: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <Label className="text-base">Auto Approval</Label>
                  <p className="text-sm text-gray-500">
                    Automatically approve certain document types
                  </p>
                </div>
                <Switch
                  checked={systemSettings.autoApproval}
                  onCheckedChange={(checked) =>
                    setSystemSettings({ ...systemSettings, autoApproval: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <Label className="text-base">Two-Factor Authentication</Label>
                  <p className="text-sm text-gray-500">
                    Require 2FA for all admin users
                  </p>
                </div>
                <Switch
                  checked={systemSettings.twoFactorAuth}
                  onCheckedChange={(checked) =>
                    setSystemSettings({ ...systemSettings, twoFactorAuth: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <Label className="text-base">Maintenance Mode</Label>
                  <p className="text-sm text-gray-500">
                    Put system in maintenance mode
                  </p>
                </div>
                <Switch
                  checked={systemSettings.maintenanceMode}
                  onCheckedChange={(checked) =>
                    setSystemSettings({ ...systemSettings, maintenanceMode: checked })
                  }
                />
              </div>

              <div className="pt-4 border-t dark:border-gray-800">
                <Button>Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
