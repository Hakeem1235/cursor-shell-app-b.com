import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Shield, User, AlertCircle, CheckCircle } from 'lucide-react';

const AdminDebug: React.FC = () => {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const { adminUser, isAdmin, hasPermission, loading: adminLoading } = useAdminAuth();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Admin Access Debug
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Authentication Status */}
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <User className="w-4 h-4" />
                Authentication Status
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Loading:</span>
                  <Badge variant={authLoading ? "destructive" : "default"} className="ml-2">
                    {authLoading ? "Yes" : "No"}
                  </Badge>
                </div>
                <div>
                  <span className="font-medium">Authenticated:</span>
                  <Badge variant={isAuthenticated ? "default" : "destructive"} className="ml-2">
                    {isAuthenticated ? "Yes" : "No"}
                  </Badge>
                </div>
                <div>
                  <span className="font-medium">User ID:</span>
                  <span className="ml-2 font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                    {user?.id || "None"}
                  </span>
                </div>
                <div>
                  <span className="font-medium">Email:</span>
                  <span className="ml-2">{user?.email || "None"}</span>
                </div>
              </div>
            </div>

            {/* Admin Status */}
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Admin Status
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Loading:</span>
                  <Badge variant={adminLoading ? "destructive" : "default"} className="ml-2">
                    {adminLoading ? "Yes" : "No"}
                  </Badge>
                </div>
                <div>
                  <span className="font-medium">Is Admin:</span>
                  <Badge variant={isAdmin ? "default" : "destructive"} className="ml-2">
                    {isAdmin ? "Yes" : "No"}
                  </Badge>
                </div>
                <div>
                  <span className="font-medium">Admin Role:</span>
                  <span className="ml-2">{adminUser?.role || "None"}</span>
                </div>
                <div>
                  <span className="font-medium">Admin Name:</span>
                  <span className="ml-2">{adminUser?.name || "None"}</span>
                </div>
              </div>
              
              {adminUser && (
                <div className="mt-4">
                  <span className="font-medium text-sm">Permissions:</span>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {adminUser.permissions.map((permission) => (
                      <Badge key={permission} variant="outline" className="text-xs">
                        {permission}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Test Permissions */}
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-3">Permission Tests</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {['manage_tutors', 'create_tutors', 'manage_media', 'manage_content'].map((permission) => (
                  <div key={permission} className="flex items-center justify-between">
                    <span>{permission}:</span>
                    <div className="flex items-center gap-2">
                      {hasPermission(permission) ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-red-600" />
                      )}
                      <Badge variant={hasPermission(permission) ? "default" : "destructive"}>
                        {hasPermission(permission) ? "Yes" : "No"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button onClick={() => window.location.href = '/admin'}>
                Try Admin Panel
              </Button>
              <Button variant="outline" onClick={() => window.location.href = '/dashboard'}>
                Go to Dashboard
              </Button>
              <Button variant="outline" onClick={() => window.location.reload()}>
                Refresh Page
              </Button>
            </div>

            {/* Troubleshooting Tips */}
            {!isAdmin && isAuthenticated && (
              <div className="border border-yellow-200 bg-yellow-50 rounded-lg p-4">
                <h4 className="font-semibold text-yellow-800 mb-2">Troubleshooting Tips:</h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Make sure you created an admin document in Firebase with your user UID</li>
                  <li>• Check that the admin document has <code>isActive: true</code></li>
                  <li>• Verify the UID in the admin document matches your user ID above</li>
                  <li>• Ensure the admin document is in the <code>admins</code> collection</li>
                </ul>
              </div>
            )}

          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDebug;
