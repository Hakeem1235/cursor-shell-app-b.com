import React, { useState, useEffect } from 'react';
import { db, auth, storage } from '@/lib/firebase';
import { collection, addDoc, getDocs, Timestamp } from 'firebase/firestore';
import { signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, CheckCircle, XCircle, Database, Shield, HardDrive } from 'lucide-react';

interface TestResult {
  service: string;
  status: 'pending' | 'success' | 'error';
  message: string;
  details?: any;
}

export const FirebaseTest: React.FC = () => {
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });

    return () => unsubscribe();
  }, []);

  const runTests = async () => {
    setIsRunning(true);
    setTestResults([]);

    const results: TestResult[] = [];

    // Test 1: Firestore Connection
    try {
      results.push({
        service: 'Firestore Database',
        status: 'pending',
        message: 'Testing Firestore connection...'
      });
      setTestResults([...results]);

      // Test reading from Firestore
      const testCollection = collection(db, 'test');
      const querySnapshot = await getDocs(testCollection);
      
      results[0] = {
        service: 'Firestore Database',
        status: 'success',
        message: `✅ Firestore connected successfully! Found ${querySnapshot.size} documents in test collection.`,
        details: { documentCount: querySnapshot.size }
      };
      setTestResults([...results]);
    } catch (error: any) {
      results[0] = {
        service: 'Firestore Database',
        status: 'error',
        message: `❌ Firestore connection failed: ${error.message}`,
        details: { error: error.message }
      };
      setTestResults([...results]);
    }

    // Test 2: Authentication
    try {
      results.push({
        service: 'Authentication',
        status: 'pending',
        message: 'Testing Authentication...'
      });
      setTestResults([...results]);

      // Test anonymous sign-in
      const userCredential = await signInAnonymously(auth);
      
      results[1] = {
        service: 'Authentication',
        status: 'success',
        message: `✅ Authentication working! Signed in as: ${userCredential.user.uid}`,
        details: { userId: userCredential.user.uid }
      };
      setTestResults([...results]);
    } catch (error: any) {
      results[1] = {
        service: 'Authentication',
        status: 'error',
        message: `❌ Authentication failed: ${error.message}`,
        details: { error: error.message }
      };
      setTestResults([...results]);
    }

    // Test 3: Storage
    try {
      results.push({
        service: 'Storage',
        status: 'pending',
        message: 'Testing Storage...'
      });
      setTestResults([...results]);

      // Test file upload
      const testData = new Blob(['Hello Firebase Storage!'], { type: 'text/plain' });
      const storageRef = ref(storage, 'test/test-file.txt');
      const uploadResult = await uploadBytes(storageRef, testData);
      const downloadURL = await getDownloadURL(uploadResult.ref);
      
      results[2] = {
        service: 'Storage',
        status: 'success',
        message: `✅ Storage working! File uploaded successfully.`,
        details: { 
          fileName: uploadResult.ref.name,
          downloadURL: downloadURL 
        }
      };
      setTestResults([...results]);
    } catch (error: any) {
      results[2] = {
        service: 'Storage',
        status: 'error',
        message: `❌ Storage failed: ${error.message}`,
        details: { error: error.message }
      };
      setTestResults([...results]);
    }

    // Test 4: Create Test Document
    try {
      results.push({
        service: 'Test Document Creation',
        status: 'pending',
        message: 'Creating test document...'
      });
      setTestResults([...results]);

      const testDoc = {
        name: 'Firebase Test Document',
        timestamp: Timestamp.now(),
        testData: {
          message: 'This is a test document created by the Firebase test component',
          randomNumber: Math.floor(Math.random() * 1000)
        }
      };

      const docRef = await addDoc(collection(db, 'test'), testDoc);
      
      results[3] = {
        service: 'Test Document Creation',
        status: 'success',
        message: `✅ Test document created successfully!`,
        details: { 
          documentId: docRef.id,
          data: testDoc 
        }
      };
      setTestResults([...results]);
    } catch (error: any) {
      results[3] = {
        service: 'Test Document Creation',
        status: 'error',
        message: `❌ Document creation failed: ${error.message}`,
        details: { error: error.message }
      };
      setTestResults([...results]);
    }

    setIsRunning(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'pending':
        return <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
        return <Badge variant="default" className="bg-green-500">Success</Badge>;
      case 'error':
        return <Badge variant="destructive">Error</Badge>;
      case 'pending':
        return <Badge variant="secondary">Pending</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-6 h-6 text-blue-500" />
            Firebase Connection Test
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Firebase Configuration</h3>
                <p className="text-sm text-gray-600">
                  Testing connection to Firestore, Authentication, and Storage
                </p>
              </div>
              <Button 
                onClick={runTests} 
                disabled={isRunning}
                className="flex items-center gap-2"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Running Tests...
                  </>
                ) : (
                  'Run Tests'
                )}
              </Button>
            </div>

            {user && (
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm">
                  <strong>Current User:</strong> {user.uid} 
                  {user.isAnonymous && <Badge variant="outline" className="ml-2">Anonymous</Badge>}
                </p>
              </div>
            )}

            <div className="space-y-3">
              {testResults.map((result, index) => (
                <Card key={index} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(result.status)}
                        <div>
                          <h4 className="font-medium">{result.service}</h4>
                          <p className="text-sm text-gray-600">{result.message}</p>
                          {result.details && (
                            <details className="mt-2">
                              <summary className="text-xs text-gray-500 cursor-pointer">
                                View Details
                              </summary>
                              <pre className="mt-1 text-xs bg-gray-100 dark:bg-gray-800 p-2 rounded overflow-auto">
                                {JSON.stringify(result.details, null, 2)}
                              </pre>
                            </details>
                          )}
                        </div>
                      </div>
                      {getStatusBadge(result.status)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {testResults.length > 0 && !isRunning && (
              <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h4 className="font-semibold mb-2">Test Summary</h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Success: {testResults.filter(r => r.status === 'success').length}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-red-500" />
                    <span>Errors: {testResults.filter(r => r.status === 'error').length}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 text-blue-500" />
                    <span>Pending: {testResults.filter(r => r.status === 'pending').length}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
