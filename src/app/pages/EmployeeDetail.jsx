import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs.jsx';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Briefcase, MessageCircle } from 'lucide-react';
import { mockEmployees } from '../data/mockData.js';
import { toast } from 'sonner';

export const EmployeeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const employee = mockEmployees.find((emp) => emp.id === id);

  if (!employee) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-gray-500">Employee not found</p>
            <Button onClick={() => navigate('/directory')} className="mt-4">
              Back to Directory
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSendMessage = () => {
    toast.success(`Message sent to ${employee.name}`);
  };

  const handleSendEmail = () => {
    window.location.href = `mailto:${employee.email}`;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/directory')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl">Employee Profile</h1>
          <p className="text-sm text-gray-500">View employee information</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSendEmail} className="gap-2">
            <Mail className="w-4 h-4" />
            Send Email
          </Button>
          <Button onClick={handleSendMessage} className="gap-2">
            <MessageCircle className="w-4 h-4" />
            Message
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-32 h-32 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center flex-shrink-0">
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
          <TabsTrigger value="performance">Performance</TabsTrigger>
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
              {employee.salary && (
                <div>
                  <label className="text-sm text-gray-500">Salary</label>
                  <p className="mt-1">${employee.salary.toLocaleString()}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {employee.skills && employee.skills.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Skills & Expertise</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {employee.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="emergency">
          <Card>
            <CardHeader>
              <CardTitle>Emergency Contact</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {employee.emergencyContact ? (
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
              ) : (
                <p className="text-gray-500">No emergency contact information available</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-teal-50 dark:bg-teal-900/20">
                  <p className="text-sm text-gray-500 mb-1">Overall Rating</p>
                  <p className="text-2xl">4.5/5</p>
                </div>
                <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                  <p className="text-sm text-gray-500 mb-1">Projects Completed</p>
                  <p className="text-2xl">23</p>
                </div>
                <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                  <p className="text-sm text-gray-500 mb-1">Attendance</p>
                  <p className="text-2xl">98%</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-2">Recent Achievements</p>
                <ul className="space-y-2">
                  <li className="text-sm">✓ Completed major project ahead of schedule</li>
                  <li className="text-sm">✓ Mentored 3 junior developers</li>
                  <li className="text-sm">✓ Received client appreciation award</li>
                </ul>
              </div>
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
                  <p className="text-sm">Completed Probation Period</p>
                  <p className="text-xs text-gray-500">
                    {new Date(new Date(employee.joiningDate).setMonth(new Date(employee.joiningDate).getMonth() + 3)).toLocaleDateString()}
                  </p>
                </div>
                <div className="relative">
                  <div className="absolute -left-5 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <p className="text-sm">Annual Performance Review</p>
                  <p className="text-xs text-gray-500">
                    {new Date(new Date(employee.joiningDate).setFullYear(new Date(employee.joiningDate).getFullYear() + 1)).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
