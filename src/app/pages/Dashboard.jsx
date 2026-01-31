import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Users, FileText, TrendingUp, Clock, Calendar, Briefcase } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { mockEmployees, mockDocuments, analyticsData } from '../data/mockData.js';

const COLORS = ['#0d9488', '#14b8a6', '#2dd4bf', '#5eead4'];

export const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const stats = [
    {
      title: 'Total Employees',
      value: mockEmployees.length.toString(),
      icon: Users,
      trend: '+12%',
      color: 'text-teal-600',
      bg: 'bg-teal-50 dark:bg-teal-900/20',
      link: '/directory',
    },
    {
      title: 'Pending Documents',
      value: mockDocuments.filter((d) => d.status === 'pending').length.toString(),
      icon: FileText,
      trend: '-3%',
      color: 'text-blue-600',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      link: '/documents',
    },
    {
      title: 'Active Projects',
      value: '24',
      icon: Briefcase,
      trend: '+8%',
      color: 'text-purple-600',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
      link: '/hr-management',
    },
    {
      title: 'Avg. Tenure',
      value: '2.5 yrs',
      icon: Clock,
      trend: '+15%',
      color: 'text-orange-600',
      bg: 'bg-orange-50 dark:bg-orange-900/20',
      link: '/reports',
    },
  ];

  const recentActivities = [
    { action: 'New employee onboarded', employee: 'Mike Chen', time: '2 hours ago' },
    { action: 'Document verified', employee: 'Alice Johnson', time: '5 hours ago' },
    { action: 'Profile updated', employee: user?.name || 'User', time: '1 day ago' },
    { action: 'Leave approved', employee: 'Emily Brown', time: '2 days ago' },
  ];

  // Get role-specific features
  const roleFeatures = {
    employee: ['View Profile', 'Manage Documents', 'Browse Directory'],
    hr_manager: ['Onboard Employees', 'Track Probation', 'Process Resignations', 'View Reports'],
    admin: ['Manage Departments', 'Configure System', 'Manage Locations', 'All HR Features'],
  };

  const currentRoleFeatures = roleFeatures[user?.role] || [];

  return (
    <div className="p-6 space-y-6 min-h-full">
      <div className="relative">
        <h1 className="text-4xl mb-2 bg-gradient-to-r from-teal-600 to-blue-600 text-transparent bg-clip-text">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400">
          Here's what's happening with your team today.
        </p>
      </div>

      {/* Role Badge */}
      <Card className="bg-gradient-to-r from-teal-500 to-blue-600 border-0 text-white shadow-xl hover:shadow-2xl transition-all duration-300">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-teal-100">Current Role</p>
              <h3 className="text-2xl mt-1 capitalize">
                {user?.role.replace('_', ' ')}
              </h3>
              <p className="text-sm text-teal-100 mt-2">
                Available Features: {currentRoleFeatures.join(', ')}
              </p>
            </div>
            <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl shadow-lg">
              <p className="text-xs text-teal-100">Employee ID</p>
              <p className="text-xl">{user?.employeeId}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.title}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate(stat.link)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <p className="text-2xl mt-2">{stat.value}</p>
                    <p className="text-sm text-teal-600 mt-1 flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      {stat.trend}
                    </p>
                  </div>
                  <div className={`w-12 h-12 rounded-full ${stat.bg} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Department Headcount</CardTitle>
            <CardDescription>Employee distribution across departments</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.headcountByDepartment}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#0d9488" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Attrition Trend</CardTitle>
            <CardDescription>Monthly attrition rate over last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analyticsData.attritionRate}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#0d9488"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates in the system</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 pb-4 border-b last:border-0 dark:border-gray-800"
                >
                  <div className="w-10 h-10 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">{activity.action}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {activity.employee}
                    </p>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {activity.time}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {['hr', 'manager'].includes(user?.role) && (
              <button
                onClick={() => navigate('/hr-management')}
                className="w-full text-left px-4 py-3 rounded-lg border hover:bg-gray-50 dark:hover:bg-gray-800 dark:border-gray-800 transition-colors"
              >
                <p className="text-sm">Add New Employee</p>
                <p className="text-xs text-gray-500">Onboard a new team member</p>
              </button>
            )}
            <button
              onClick={() => navigate('/documents')}
              className="w-full text-left px-4 py-3 rounded-lg border hover:bg-gray-50 dark:hover:bg-gray-800 dark:border-gray-800 transition-colors"
            >
              <p className="text-sm">Upload Document</p>
              <p className="text-xs text-gray-500">Add employee documents</p>
            </button>
            {['manager', 'admin'].includes(user?.role) && (
              <button
                onClick={() => navigate('/reports')}
                className="w-full text-left px-4 py-3 rounded-lg border hover:bg-gray-50 dark:hover:bg-gray-800 dark:border-gray-800 transition-colors"
              >
                <p className="text-sm">Generate Report</p>
                <p className="text-xs text-gray-500">Create analytics report</p>
              </button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
