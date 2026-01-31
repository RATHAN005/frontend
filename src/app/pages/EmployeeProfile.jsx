import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs.jsx';
import { Mail, Phone, MapPin, Calendar, Briefcase, Edit } from 'lucide-react';
import { mockEmployees } from '../data/mockData.js';

export const EmployeeProfile = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Use logged-in user data or fallback to mock
  const employee = user ? {
    ...mockEmployees[0],
    name: user.name,
    email: user.email,
    employeeId: user.employeeId,
    department: user.department,
    designation: user.designation,
  } : mockEmployees[0];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl">My Profile</h1>
        <Button className="gap-2" onClick={() => navigate('/edit-profile')}>
          <Edit className="w-4 h-4" />
          Edit Profile
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-32 h-32 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center">
              <span className="text-4xl text-teal-600 dark:text-teal-400">
                {employee.name.charAt(0)}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl">{employee.name}</h2>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  {employee.status}
                </Badge>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{employee.designation}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Mail className="w-4 h-4" />
                  {employee.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Phone className="w-4 h-4" />
                  {employee.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Briefcase className="w-4 h-4" />
                  {employee.department}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <MapPin className="w-4 h-4" />
                  {employee.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Calendar className="w-4 h-4" />
                  Joined {new Date(employee.joiningDate).toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="personal">Personal Info</TabsTrigger>
          <TabsTrigger value="emergency">Emergency Contact</TabsTrigger>
          <TabsTrigger value="banking">Banking Info</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500">Employee ID</label>
                <p className="mt-1">{employee.employeeId}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Department</label>
                <p className="mt-1">{employee.department}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Designation</label>
                <p className="mt-1">{employee.designation}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Manager</label>
                <p className="mt-1">{employee.manager}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Location</label>
                <p className="mt-1">{employee.location}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Joining Date</label>
                <p className="mt-1">{new Date(employee.joiningDate).toLocaleDateString()}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Skills & Qualifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {employee.skills?.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="emergency">
          <Card>
            <CardHeader>
              <CardTitle>Emergency Contact</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {employee.emergencyContact && (
                <>
                  <div>
                    <label className="text-sm text-gray-500">Contact Name</label>
                    <p className="mt-1">{employee.emergencyContact.name}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Relationship</label>
                    <p className="mt-1">{employee.emergencyContact.relationship}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Phone Number</label>
                    <p className="mt-1">{employee.emergencyContact.phone}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="banking">
          <Card>
            <CardHeader>
              <CardTitle>Banking Information</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {employee.bankInfo && (
                <>
                  <div>
                    <label className="text-sm text-gray-500">Bank Name</label>
                    <p className="mt-1">{employee.bankInfo.bankName}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Account Number</label>
                    <p className="mt-1">{employee.bankInfo.accountNumber}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">IFSC Code</label>
                    <p className="mt-1">{employee.bankInfo.ifsc}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline">
          <Card>
            <CardHeader>
              <CardTitle>Employment Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative pl-8 space-y-6 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-gray-200 dark:before:bg-gray-800">
                <div className="relative">
                  <div className="absolute -left-5 w-2 h-2 bg-teal-600 rounded-full"></div>
                  <p className="text-sm">Started as {employee.designation}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(employee.joiningDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="relative">
                  <div className="absolute -left-5 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <p className="text-sm">Completed Probation</p>
                  <p className="text-xs text-gray-500">March 15, 2022</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
