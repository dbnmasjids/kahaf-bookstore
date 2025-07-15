
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { X, Send, Download, Wifi, WifiOff, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ApiPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ApiResponse {
  status: number;
  data: any;
  headers: Record<string, string>;
  error?: string;
}

export const AdminApiPanel = ({ isOpen, onClose }: ApiPanelProps) => {
  const { toast } = useToast();
  const [getUrl, setGetUrl] = useState('');
  const [postUrl, setPostUrl] = useState('');
  const [postBody, setPostBody] = useState('');
  const [getResponse, setGetResponse] = useState<ApiResponse | null>(null);
  const [postResponse, setPostResponse] = useState<ApiResponse | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const testConnectivity = async () => {
    setIsConnecting(true);
    setConnectionStatus('idle');

    try {
      const response = await fetch('https://httpbin.org/get');
      if (response.ok) {
        setConnectionStatus('success');
        toast({
          title: "Connection Successful",
          description: "Internet connectivity is working properly.",
        });
      } else {
        throw new Error('Connection failed');
      }
    } catch (error) {
      setConnectionStatus('error');
      toast({
        title: "Connection Failed",
        description: "Unable to establish internet connection. Check your network settings.",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const handleGetRequest = async () => {
    if (!getUrl) {
      toast({
        title: "URL Required",
        description: "Please enter a valid URL for the GET request.",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await fetch(getUrl);
      const data = await response.json();
      
      setGetResponse({
        status: response.status,
        data,
        headers: Object.fromEntries(response.headers.entries())
      });

      toast({
        title: "GET Request Successful",
        description: `Status: ${response.status} ${response.statusText}`,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setGetResponse({
        status: 0,
        data: null,
        headers: {},
        error: errorMessage
      });

      toast({
        title: "GET Request Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handlePostRequest = async () => {
    if (!postUrl) {
      toast({
        title: "URL Required",
        description: "Please enter a valid URL for the POST request.",
        variant: "destructive",
      });
      return;
    }

    try {
      let body;
      try {
        body = postBody ? JSON.parse(postBody) : {};
      } catch (e) {
        toast({
          title: "Invalid JSON",
          description: "Please check your JSON structure in the request body.",
          variant: "destructive",
        });
        return;
      }

      const response = await fetch(postUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body)
      });

      const data = await response.json();
      
      setPostResponse({
        status: response.status,
        data,
        headers: Object.fromEntries(response.headers.entries())
      });

      toast({
        title: "POST Request Successful",
        description: `Status: ${response.status} ${response.statusText}`,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setPostResponse({
        status: 0,
        data: null,
        headers: {},
        error: errorMessage
      });

      toast({
        title: "POST Request Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const formatJson = (obj: any) => {
    try {
      return JSON.stringify(obj, null, 2);
    } catch (e) {
      return 'Invalid JSON';
    }
  };

  const getStatusColor = (status: number) => {
    if (status >= 200 && status < 300) return 'text-green-600';
    if (status >= 400 && status < 500) return 'text-orange-600';
    if (status >= 500) return 'text-red-600';
    return 'text-gray-600';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">API Testing Panel</h2>
            <p className="text-sm text-gray-600">Test and debug API connections</p>
          </div>
          <Button onClick={onClose} variant="ghost" size="sm">
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
          {/* Connectivity Test */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {connectionStatus === 'success' && <Wifi className="w-5 h-5 text-green-600" />}
                {connectionStatus === 'error' && <WifiOff className="w-5 h-5 text-red-600" />}
                {connectionStatus === 'idle' && <Wifi className="w-5 h-5 text-gray-600" />}
                Test Connectivity
              </CardTitle>
              <CardDescription>
                Verify internet connection and API accessibility
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <Button 
                  onClick={testConnectivity} 
                  disabled={isConnecting}
                  className="rounded-xl"
                >
                  {isConnecting ? (
                    <>
                      <AlertCircle className="w-4 h-4 mr-2 animate-spin" />
                      Testing...
                    </>
                  ) : (
                    <>
                      <Wifi className="w-4 h-4 mr-2" />
                      Test Connection
                    </>
                  )}
                </Button>
                
                {connectionStatus === 'success' && (
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Connected
                  </Badge>
                )}
                
                {connectionStatus === 'error' && (
                  <Badge variant="secondary" className="bg-red-100 text-red-800">
                    <XCircle className="w-3 h-3 mr-1" />
                    Connection Failed
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="get" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="get" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                GET (Receive)
              </TabsTrigger>
              <TabsTrigger value="post" className="flex items-center gap-2">
                <Send className="w-4 h-4" />
                POST (Send)
              </TabsTrigger>
            </TabsList>

            {/* GET Request Section */}
            <TabsContent value="get">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>GET Request</CardTitle>
                    <CardDescription>Retrieve data from an API endpoint</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">API URL</label>
                      <Input
                        placeholder="https://api.example.com/data"
                        value={getUrl}
                        onChange={(e) => setGetUrl(e.target.value)}
                        className="rounded-xl"
                      />
                    </div>
                    <Button onClick={handleGetRequest} className="w-full rounded-xl">
                      <Download className="w-4 h-4 mr-2" />
                      Send GET Request
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Response</CardTitle>
                    <CardDescription>
                      {getResponse && (
                        <span className={getStatusColor(getResponse.status)}>
                          Status: {getResponse.status}
                        </span>
                      )}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {getResponse ? (
                      <div className="space-y-4">
                        {getResponse.error ? (
                          <div className="text-red-600 text-sm">
                            <strong>Error:</strong> {getResponse.error}
                          </div>
                        ) : (
                          <Textarea
                            value={formatJson(getResponse.data)}
                            readOnly
                            className="rounded-xl font-mono text-xs"
                            rows={12}
                          />
                        )}
                      </div>
                    ) : (
                      <div className="text-gray-500 text-sm">No response yet</div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* POST Request Section */}
            <TabsContent value="post">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>POST Request</CardTitle>
                    <CardDescription>Send data to an API endpoint</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">API URL</label>
                      <Input
                        placeholder="https://api.example.com/data"
                        value={postUrl}
                        onChange={(e) => setPostUrl(e.target.value)}
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Request Body (JSON)</label>
                      <Textarea
                        placeholder='{"key": "value", "data": "example"}'
                        value={postBody}
                        onChange={(e) => setPostBody(e.target.value)}
                        className="rounded-xl font-mono text-sm"
                        rows={8}
                      />
                    </div>
                    <Button onClick={handlePostRequest} className="w-full rounded-xl">
                      <Send className="w-4 h-4 mr-2" />
                      Send POST Request
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Response</CardTitle>
                    <CardDescription>
                      {postResponse && (
                        <span className={getStatusColor(postResponse.status)}>
                          Status: {postResponse.status}
                        </span>
                      )}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {postResponse ? (
                      <div className="space-y-4">
                        {postResponse.error ? (
                          <div className="text-red-600 text-sm">
                            <strong>Error:</strong> {postResponse.error}
                          </div>
                        ) : (
                          <Textarea
                            value={formatJson(postResponse.data)}
                            readOnly
                            className="rounded-xl font-mono text-xs"
                            rows={12}
                          />
                        )}
                      </div>
                    ) : (
                      <div className="text-gray-500 text-sm">No response yet</div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Debug Information */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Debug Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-gray-600 space-y-2">
                <div><strong>Common Issues & Solutions:</strong></div>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>CORS Errors:</strong> Enable CORS on the target server or use a proxy</li>
                  <li><strong>Network Errors:</strong> Check internet connection and URL validity</li>
                  <li><strong>JSON Parse Errors:</strong> Verify JSON structure in request body</li>
                  <li><strong>Authentication:</strong> Add required headers or API keys to requests</li>
                  <li><strong>Rate Limiting:</strong> Check if API has rate limits or requires authentication</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
