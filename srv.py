import http.server,os
class H(http.server.SimpleHTTPRequestHandler):
    def do_POST(s):
        n=int(s.headers['Content-Length']);f=os.path.basename(s.path)
        with open('out/'+f,'wb') as o:
            while n>0:
                b=s.rfile.read(min(n,1<<20));o.write(b);n-=len(b)
        s.send_response(200);s.end_headers()
    def log_message(s,*a):pass
http.server.ThreadingHTTPServer(('127.0.0.1',8124),H).serve_forever()
