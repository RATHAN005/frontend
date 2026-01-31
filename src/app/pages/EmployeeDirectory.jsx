import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Card, CardContent } from '../components/ui/card.jsx';
import { Input } from '../components/ui/input.jsx';
import { Button } from '../components/ui/button.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs.jsx';
import { Search, Filter, Mail, Phone, MapPin, User, Edit, Trash } from 'lucide-react';
import { mockEmployees } from '../data/mockData.js';
import { toast } from 'sonner';

export const EmployeeDirectory = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');

  const filteredEmployees = mockEmployees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = selectedDept === 'all' || emp.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  const departments = Array.from(new Set(mockEmployees.map((e) => e.department)));

  const handleViewProfile = (employeeId) => {
    navigate(`/directory/employee/${employeeId}`);
  };

  const handleSendEmail = (email) => {
    window.location.href = `mailto:${email}`;
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl">Employee Directory</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Browse and search through all employees
        </p>
      </div>

      <Tabs defaultValue="directory" className="w-full">
        <TabsList>
          <TabsTrigger value="directory">Directory</TabsTrigger>
          <TabsTrigger value="orgchart">Org Chart</TabsTrigger>
        </TabsList>

        <TabsContent value="directory" className="space-y-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search employees..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={selectedDept} onValueChange={setSelectedDept}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Departments" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map((dept) => (
                  <SelectItem key={dept} value={dept}>
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              More Filters
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEmployees.map((emp) => (
              <Card key={emp.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center flex-shrink-0">
                      <span className="text-xl text-teal-600 dark:text-teal-400">
                        {emp.name.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="truncate">{emp.name}</h3>
                      <p className="text-sm text-gray-500 truncate">{emp.designation}</p>
                      <Badge variant="outline" className="mt-2 text-xs">
                        {emp.employeeId}
                      </Badge>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Mail className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{emp.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Phone className="w-4 h-4 flex-shrink-0" />
                      {emp.phone}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      {emp.location}
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => handleViewProfile(emp.id)}>
                      View Profile
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleSendEmail(emp.email)}>
                      <Mail className="w-4 h-4" />
                    </Button>
                    {['hr', 'admin', 'manager'].includes(user?.role) && (
                      <>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 text-blue-600" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash className="w-4 h-4 text-red-600" />
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="orgchart">
          <Card>
            <CardContent className="p-8">
              <div className="space-y-8">
                <div className="flex justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mb-3">
                      <User className="w-12 h-12 text-purple-600 dark:text-purple-400" />
                    </div>
                    <p>CEO</p>
                    <p className="text-sm text-gray-500">Sarah Wilson</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {['Engineering Manager', 'HR Manager', 'Sales Manager'].map((role, idx) => (
                    <div key={idx} className="text-center">
                      <div className="w-24 h-24 mx-auto rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center mb-3">
                        <User className="w-8 h-8 text-teal-600 dark:text-teal-400" />
                      </div>
                      <p className="text-sm">{role}</p>
                      <p className="text-xs text-gray-500">
                        {idx === 0 ? 'Jane Smith' : idx === 1 ? 'Linda Martinez' : 'Tom Wilson'}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-8">
                  {mockEmployees.slice(0, 6).map((emp) => (
                    <div key={emp.id} className="text-center">
                      <div className="w-16 h-16 mx-auto rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {emp.name.charAt(0)}
                        </span>
                      </div>
                      <p className="text-xs truncate">{emp.name}</p>
                      <p className="text-xs text-gray-500 truncate">{emp.designation}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
