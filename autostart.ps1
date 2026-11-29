# Makes the private app server start whenever Jacob logs in to this PC.
Unregister-ScheduledTask "Founder Training server" -Confirm:$false -ErrorAction SilentlyContinue
$w = New-Object -ComObject WScript.Shell
$l = $w.CreateShortcut("$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Startup\Founder Training server.lnk")
$l.TargetPath = "C:\Python314\pythonw.exe"
$l.Arguments = '"C:\Projects\business\serve.py"'
$l.WorkingDirectory = "C:\Projects\business"
$l.Save()
"Done: the Founder Training server will start when you log in."
