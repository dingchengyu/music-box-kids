#!/usr/bin/env python3
"""
快乐音乐盒 - 本地测试服务器
使用 Python 内置 HTTP 服务器运行应用

使用方法:
    python test-server.py
    或
    python3 test-server.py

然后访问 http://localhost:8000
"""

import http.server
import socketserver
import os
import sys

PORT = 8000

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # 添加必要的 PWA 头
        self.send_header('Service-Worker-Allowed', '/')
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def log_message(self, format, *args):
        # 自定义日志格式
        print(f"[{self.log_date_time_string()}] {args[0]}")

def main():
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        print(f"""
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   🎵 快乐音乐盒 - 本地测试服务器                              ║
║                                                              ║
║   应用已启动！请在浏览器中访问：                              ║
║                                                              ║
║      📱 手机/平板: http://你的IP地址:{PORT}              ║
║      💻 本机:      http://localhost:{PORT}                ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝

提示:
1. 按 Ctrl+C 停止服务器
2. 在同一 WiFi 下的手机可以用 "你的IP地址:{PORT}" 访问
3. 建议使用 Chrome 或 Safari 进行测试
        """)
        
        # 显示本机 IP 地址
        import socket
        try:
            s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
            s.connect(("8.8.8.8", 80))
            ip = s.getsockname()[0]
            s.close()
            print(f"   检测到本机 IP: {ip}")
        except:
            pass
        
        print("\n   等待连接...\n")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n服务器已停止")
            sys.exit(0)

if __name__ == "__main__":
    main()
