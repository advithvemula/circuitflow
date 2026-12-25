// PowerShell scripts that talk to boards on Windows. Nothing here writes to a board's flash.
// Rules for this file: no backticks and no dollar-brace inside the scripts.
const PS = {};

// Every USB / Bluetooth serial device, plus UF2 and micro:bit drives.
PS.scan = String.raw`
$ErrorActionPreference='SilentlyContinue'; $ProgressPreference='SilentlyContinue'
[Console]::OutputEncoding=[Text.Encoding]::UTF8
$all=@(Get-CimInstance Win32_PnPEntity | Where-Object { $_.PNPDeviceID -match '^(USB|FTDIBUS|BTHENUM)\\' })
$pat='VID_([0-9A-F]{4})[&+]PID_([0-9A-F]{4})'; $keys=@{}
foreach($x in $all){ if($x.Name -match '\(COM\d+\)' -and $x.PNPDeviceID -match $pat){ $keys[$Matches[1]+$Matches[2]]=1 } }
$vids='^(__VIDS__)$'
$pick=@($all | Where-Object { $_.Name -match '\(COM\d+\)' -or ($_.PNPDeviceID -match $pat -and ($keys.ContainsKey($Matches[1]+$Matches[2]) -or $Matches[1] -match $vids)) })
$desc=@{}
if($pick.Count){ try{ Get-PnpDeviceProperty -InstanceId @($pick.PNPDeviceID) -KeyName 'DEVPKEY_Device_BusReportedDeviceDesc' | ForEach-Object { if($_.Data){ $desc[$_.InstanceId]=[string]$_.Data } } }catch{} }
$dev=@($pick | ForEach-Object { [pscustomobject]@{ name=[string]$_.Name; id=[string]$_.PNPDeviceID; cls=[string]$_.PNPClass; err=[int]$_.ConfigManagerErrorCode; desc=[string]$desc[[string]$_.PNPDeviceID] } })
$drv=@([IO.DriveInfo]::GetDrives() | Where-Object { $_.DriveType -eq 'Removable' -and $_.IsReady } | ForEach-Object {
  $r=$_.RootDirectory.FullName; $t=''
  foreach($f in 'INFO_UF2.TXT','DETAILS.TXT'){ $p=Join-Path $r $f; if(Test-Path $p){ $t=(Get-Content $p -TotalCount 20) -join '|'; break } }
  if($t){ [pscustomobject]@{ root=$r; label=[string]$_.VolumeLabel; info=$t } } })
ConvertTo-Json -Compress -Depth 4 -InputObject @{ dev=$dev; drv=$drv }
`;

// Asks the chip itself who it is. __PORT__ and __TRY__ are filled in after validation.
PS.probe = String.raw`
$ErrorActionPreference='Stop'; $ProgressPreference='SilentlyContinue'
[Console]::OutputEncoding=[Text.Encoding]::UTF8
$name='__PORT__'; $try='__TRY__'.Split(','); $native=($try -contains 'espusb')
$p=$null
function EmitJson($o){ [Console]::Out.WriteLine((ConvertTo-Json -Compress -InputObject $o)) }
function SetLines($dtr,$rts){ try{ $p.DtrEnable=$dtr; $p.RtsEnable=$rts }catch{} }
function OpenAt($baud){
  if($script:p){ try{$script:p.Close()}catch{} }
  $script:p=New-Object IO.Ports.SerialPort $name,$baud,'None',8,'One'
  $script:p.ReadTimeout=100; $script:p.WriteTimeout=1500
  $script:p.Open()
}
function RB($ms){ $w=[Diagnostics.Stopwatch]::StartNew()
  while($w.ElapsedMilliseconds -lt $ms){ if($p.BytesToRead -gt 0){ return $p.ReadByte() }; Start-Sleep -Milliseconds 2 }; return -1 }
function Drain(){ Start-Sleep -Milliseconds 40; while($p.BytesToRead -gt 0){ [void]$p.ReadExisting(); Start-Sleep -Milliseconds 5 } }
function SendBytes($b){ $a=[byte[]]$b; $p.Write($a,0,$a.Length) }
function L4($v){ $v=[long]$v; [byte]($v -band 255); [byte](($v -shr 8) -band 255); [byte](($v -shr 16) -band 255); [byte](($v -shr 24) -band 255) }
function G4($a,$i){ return [long]$a[$i]+[long]$a[$i+1]*256+[long]$a[$i+2]*65536+[long]$a[$i+3]*16777216 }

# ---- Espressif boot ROM ----
function SlipFrame($ms){ $w=[Diagnostics.Stopwatch]::StartNew(); $in=$false; $o=New-Object Collections.Generic.List[int]
  while($w.ElapsedMilliseconds -lt $ms){ $c=RB 60; if($c -lt 0){ continue }
    if(-not $in){ if($c -eq 192){ $in=$true }; continue }
    if($c -eq 192){ if($o.Count -eq 0){ continue }; return ,$o.ToArray() }
    if($c -eq 219){ $d=RB 60; if($d -eq 220){$c=192}elseif($d -eq 221){$c=219} }
    $o.Add($c) }
  return $null }
function RomCall($op,$data,$ms){
  $data=@($data); $r=@(0,$op,($data.Count -band 255),($data.Count -shr 8),0,0,0,0)+$data
  $f=New-Object Collections.Generic.List[byte]; $f.Add(192)
  foreach($x in $r){ if($x -eq 192){$f.Add(219);$f.Add(220)}elseif($x -eq 219){$f.Add(219);$f.Add(221)}else{$f.Add([byte]$x)} }
  $f.Add(192); SendBytes $f.ToArray()
  $w=[Diagnostics.Stopwatch]::StartNew()
  while($w.ElapsedMilliseconds -lt $ms){ $a=SlipFrame $ms; if($null -eq $a){ return $null }
    if($a.Length -ge 10 -and $a[0] -eq 1 -and $a[1] -eq $op){ return @{ val=(G4 $a 4); data=@($a[8..($a.Length-1)]) } } }
  return $null }
function RegRead($addr){ $r=RomCall 10 @(L4 $addr) 600; if($null -eq $r){ throw 'no register reply' }; return $r.val }
function RegWrite($addr,$v){ [void](RomCall 9 (@(L4 $addr)+@(L4 $v)+@(L4 4294967295)+@(L4 0)) 600) }
function EspReset(){
  if($native){ SetLines $false $false; Start-Sleep -Milliseconds 100; SetLines $true $false; Start-Sleep -Milliseconds 100; SetLines $true $true; SetLines $false $true; Start-Sleep -Milliseconds 100; SetLines $false $false }
  else { SetLines $false $true; Start-Sleep -Milliseconds 100; SetLines $true $false; Start-Sleep -Milliseconds 50; SetLines $false $false } }
function Flash($chip,$base,$old){
  if($old){ $u=28;$u1=32;$u2=36;$w0=64;$md=0 } elseif($chip -eq 'esp32'){ $u=28;$u1=32;$u2=36;$w0=128;$md=44 } else { $u=24;$u1=28;$u2=32;$w0=88;$md=40 }
  if($old){ if($null -eq (RomCall 2 (@(L4 0)+@(L4 0)+@(L4 1024)+@(L4 0)) 1500)){ return '' } } else { [void](RomCall 13 @(0,0,0,0,0,0,0,0) 1500) }
  $s=RegRead ($base+$u); $s2=RegRead ($base+$u2)
  if($old){ RegWrite ($base+$u1) (23*256) } else { RegWrite ($base+$md) 23 }
  RegWrite ($base+$u) 2415919104; RegWrite ($base+$u2) 1879048351; RegWrite ($base+$w0) 0; RegWrite $base 262144
  for($i=0;$i -lt 10;$i++){ if(((RegRead $base) -band 262144) -eq 0){ break } }
  $id=RegRead ($base+$w0); RegWrite ($base+$u) $s; RegWrite ($base+$u2) $s2
  return ('{0:X6}' -f ($id -band 16777215)) }
function Esp(){
  OpenAt 115200; $ok=$false
  for($k=0;$k -lt 2 -and -not $ok;$k++){ EspReset; Start-Sleep -Milliseconds 60; Drain
    for($i=0;$i -lt 4 -and -not $ok;$i++){ $r=RomCall 8 (@(7,7,18,32)+@(85)*32) 160; if($r){ $ok=$true } } }
  if(-not $ok){ return $false }
  Drain; $chip=''; $map=@{}
  $ids=@{ 2='esp32s2';5='esp32c3';9='esp32s3';12='esp32c2';13='esp32c6';16='esp32h2';18='esp32p4';20='esp32c61';23='esp32c5' }
  $s=RomCall 20 @() 500
  if($s -and $s.data.Count -ge 20){ $n=[int](G4 $s.data 12); if($ids.ContainsKey($n)){ $chip=$ids[$n] } }
  if(-not $chip){ Drain; $m='{0:X8}' -f (RegRead 1073745920)
    $chip=@{ 'FFF0C101'='esp8266';'00F01D83'='esp32';'000007C6'='esp32s2';'6921506F'='esp32c3';'1B31506F'='esp32c3';'00000009'='esp32s3' }[$m]
    if(-not $chip){ EmitJson @{ kind='esp'; chip='unknown'; magic=$m }; return $true } }
  $o=@{ kind='esp'; chip=$chip; mac=''; flash=''; w3='' }
  try{
    if($chip -eq 'esp8266'){ $a=RegRead 1072693328; $b=RegRead 1072693332; $c=RegRead 1072693340
      if($c -ne 0){ $oui='{0:X6}' -f ($c -band 16777215) } elseif((($b -shr 16) -band 255) -eq 0){ $oui='18FE34' } else { $oui='ACD074' }
      $o.mac=$oui+('{0:X4}' -f ($b -band 65535))+('{0:X2}' -f (($a -shr 24) -band 255)) }
    elseif($chip -eq 'esp32'){ $a=RegRead 1073061892; $b=RegRead 1073061896; $o.w3='{0:X8}' -f (RegRead 1073061900)
      $o.mac=('{0:X4}' -f ($b -band 65535))+('{0:X8}' -f $a) }
    else { $e=@{ esp32s2=0x3F41A044;esp32c3=0x60008844;esp32s3=0x60007044;esp32c2=0x60008840;esp32c6=0x600B0844;esp32h2=0x600B0844;esp32p4=0x5012D044;esp32c5=0x600B4844 }[$chip]
      if($e){ $a=RegRead $e; $b=RegRead ($e+4); $o.mac=('{0:X4}' -f ($b -band 65535))+('{0:X8}' -f $a) } }
  }catch{}
  try{ $sb=@{ esp8266=0x60000200;esp32=0x3FF42000;esp32s2=0x3F402000;esp32s3=0x60002000;esp32c3=0x60002000;esp32c2=0x60002000;esp32c6=0x60003000;esp32h2=0x60003000 }[$chip]
    if($sb){ $o.flash=[string](Flash $chip $sb ($chip -eq 'esp8266')) } }catch{}
  SetLines $false $true; Start-Sleep -Milliseconds 100; SetLines $false $false
  EmitJson $o; return $true }

# ---- Arduino boot loaders ----
function AvrReset(){ SetLines $false $false; Start-Sleep -Milliseconds 100; SetLines $true $true; Start-Sleep -Milliseconds 80; Drain }
function Stk1($baud){
  OpenAt $baud; AvrReset
  for($i=0;$i -lt 6;$i++){ SendBytes @(48,32); if((RB 180) -eq 20 -and (RB 100) -eq 16){
      Drain; SendBytes @(117,32); $a=@(); for($j=0;$j -lt 5;$j++){ $a+=(RB 200) }
      if($a[0] -eq 20 -and $a[4] -eq 16){ $sig='{0:X2}{1:X2}{2:X2}' -f $a[1],$a[2],$a[3]; SendBytes @(81,32); EmitJson @{ kind='avr'; sig=$sig; baud=$baud; boot='stk500v1' }; return $true } } }
  return $false }
function V2($seq,$body){ $m=@(27,$seq,0,$body.Count,14)+$body; $x=0; foreach($b in $m){ $x=$x -bxor $b }; SendBytes ($m+@($x))
  for($i=0;$i -lt 40;$i++){ $c=RB 250; if($c -lt 0){ return $null }; if($c -eq 27){ break } }
  if($c -ne 27){ return $null }
  $h=@(); for($i=0;$i -lt 4;$i++){ $h+=(RB 150) }; if($h[3] -ne 14){ return $null }
  $n=$h[1]*256+$h[2]; $d=@(); for($i=0;$i -lt $n;$i++){ $d+=(RB 150) }; [void](RB 100); return ,$d }
function Stk2(){
  OpenAt 115200; AvrReset; $ok=$false
  for($i=1;$i -lt 5 -and -not $ok;$i++){ $r=V2 $i @(1); if($r -and $r[0] -eq 1 -and $r[1] -eq 0){ $ok=$true } }
  if(-not $ok){ return $false }
  $sig=''; for($k=0;$k -lt 3;$k++){ $r=V2 (10+$k) @(29,4,4,0,48,0,$k,0); if($r -and $r.Count -ge 6){ $sig+='{0:X2}' -f $r[5] } }
  [void](V2 20 @(17,1,1)); EmitJson @{ kind='avr'; sig=$sig; baud=115200; boot='stk500v2' }; return $true }

# ---- STM32 factory boot loader (BOOT0 on) and AT-command modules ----
function Stm(){
  if($script:p){ try{$script:p.Close()}catch{} }
  $script:p=New-Object IO.Ports.SerialPort $name,115200,'Even',8,'One'; $script:p.WriteTimeout=1500; $script:p.Open()
  SetLines $false $false; Start-Sleep -Milliseconds 60; Drain; $ok=$false
  for($i=0;$i -lt 3 -and -not $ok;$i++){ SendBytes @(127); $c=RB 250; if($c -eq 121 -or $c -eq 31){ $ok=$true } }
  if(-not $ok){ return $false }
  Drain; SendBytes @(2,253); if((RB 300) -ne 121){ return $false }
  $n=RB 200; $h=RB 200; $l=RB 200; [void](RB 200); if($n -ne 1){ return $false }
  $id='{0:X3}' -f ($h*256+$l); $kb=0
  $reg=@{ '410'=0x1FFFF7E0;'412'=0x1FFFF7E0;'414'=0x1FFFF7E0;'418'=0x1FFFF7E0;'420'=0x1FFFF7E0;'440'=0x1FFFF7CC;'444'=0x1FFFF7CC;'422'=0x1FFFF7CC;'413'=0x1FFF7A22;'423'=0x1FFF7A22;'431'=0x1FFF7A22;'433'=0x1FFF7A22 }[$id]
  if($reg){ SendBytes @(17,238); if((RB 300) -eq 121){ $a=@((($reg -shr 24) -band 255),(($reg -shr 16) -band 255),(($reg -shr 8) -band 255),($reg -band 255)); $x=$a[0] -bxor $a[1] -bxor $a[2] -bxor $a[3]
      SendBytes ($a+@($x)); if((RB 300) -eq 121){ SendBytes @(1,254); if((RB 300) -eq 121){ $q=RB 200; $w=RB 200; $kb=$q+$w*256 } } } }
  EmitJson @{ kind='stm'; id=$id; kb=$kb }; return $true }
function AtMod(){ foreach($bd in 115200,9600,38400){ OpenAt $bd; SetLines $true $true; Start-Sleep -Milliseconds 80; [void]$p.ReadExisting(); $p.Write("AT"+[char]13+[char]10); Start-Sleep -Milliseconds 350; $t=$p.ReadExisting()
    if($t -match '(^|\s)OK'){ $v=''; foreach($q in 'AT+GMR','ATI','AT+VERSION'){ $p.Write($q+[char]13+[char]10); Start-Sleep -Milliseconds 400; $z=$p.ReadExisting(); if($z -notmatch 'ERROR' -and $z.Trim().Length -gt 6){ $v=($z -replace '\s+',' ').Trim(); break } }
      if($v.Length -gt 160){ $v=$v.Substring(0,160) }; EmitJson @{ kind='at'; baud=$bd; info=$v }; return $true } }; return $false }

# ---- MicroPython / CircuitPython prompt ----
function Mpy(){ OpenAt 115200; SetLines $true $true; Start-Sleep -Milliseconds 150; SendBytes @(3,3); Start-Sleep -Milliseconds 250; [void]$p.ReadExisting(); SendBytes @(2)
  Start-Sleep -Milliseconds 500; $t=$p.ReadExisting(); SendBytes @(4)
  if($t -match '((Micro|Circuit)Python [^\r\n]+)'){ EmitJson @{ kind='py'; banner=$Matches[1] }; return $true }; return $false }

try{ $hit=$false
  foreach($t in $try){ if($hit){ break }
    [Console]::Out.WriteLine('#'+$t)
    try{ if($t -eq 'esp' -or $t -eq 'espusb'){ $hit=Esp } elseif($t -eq 'avr'){ $hit=Stk1 115200; if(-not $hit){ $hit=Stk1 57600 } } elseif($t -eq 'avr2'){ $hit=Stk2 } elseif($t -eq 'py'){ $hit=Mpy } elseif($t -eq 'stm'){ $hit=Stm } elseif($t -eq 'at'){ $hit=AtMod } }
    catch { if($t -eq $try[0] -and (-not $p -or -not $p.IsOpen)){ throw } } }
  if(-not $hit){ EmitJson @{ kind='none' } }
}catch{ EmitJson @{ kind='error'; msg=[string]$_.Exception.Message } }
finally{ if($p){ try{ $p.Close() }catch{} } }
`;

// Two-way text link to a serial port. Lines typed on stdin go to the board.
PS.monitor = String.raw`
$ErrorActionPreference='Stop'; $ProgressPreference='SilentlyContinue'
[Console]::OutputEncoding=New-Object Text.UTF8Encoding $false
try{
  $p=New-Object IO.Ports.SerialPort '__PORT__',__BAUD__,'None',8,'One'
  $p.Encoding=[Text.Encoding]::UTF8; $p.WriteTimeout=2000; $p.Open()
  try{ $p.DtrEnable=$true; $p.RtsEnable=$true }catch{}
  $in=New-Object IO.StreamReader ([Console]::OpenStandardInput()); $t=$in.ReadLineAsync()
  while($p.IsOpen){
    if($p.BytesToRead -gt 0){ [Console]::Out.Write($p.ReadExisting()); [Console]::Out.Flush() }
    if($t.IsCompleted){ if($null -eq $t.Result){ break }; $p.Write($t.Result+[char]10); $t=$in.ReadLineAsync() }
    Start-Sleep -Milliseconds 15 }
}catch{ [Console]::Error.WriteLine($_.Exception.Message) }
finally{ if($p){ try{ $p.Close() }catch{} } }
`;

// Same link, but each stdin line is base64 so control keys can be sent. Used for Python boards.
PS.bridge = String.raw`
$ErrorActionPreference='Stop'; $ProgressPreference='SilentlyContinue'
[Console]::OutputEncoding=New-Object Text.UTF8Encoding $false
try{
  $p=New-Object IO.Ports.SerialPort '__PORT__',__BAUD__,'None',8,'One'
  $p.Encoding=[Text.Encoding]::UTF8; $p.WriteTimeout=2000; $p.Open()
  try{ $p.DtrEnable=$true; $p.RtsEnable=$true }catch{}
  $in=New-Object IO.StreamReader ([Console]::OpenStandardInput()); $t=$in.ReadLineAsync()
  while($p.IsOpen){
    if($p.BytesToRead -gt 0){ [Console]::Out.Write($p.ReadExisting()); [Console]::Out.Flush() }
    if($t.IsCompleted){ if($null -eq $t.Result){ break }; $z=[Convert]::FromBase64String($t.Result); $p.Write($z,0,$z.Length); $t=$in.ReadLineAsync() }
    Start-Sleep -Milliseconds 15 }
}catch{ [Console]::Error.WriteLine($_.Exception.Message) }
finally{ if($p){ try{ $p.Close() }catch{} } }
`;

// Bluetooth LE: list nearby devices, or read one device's public name plate.
const BLE = String.raw`
$ErrorActionPreference='Stop'; $ProgressPreference='SilentlyContinue'; [Console]::OutputEncoding=[Text.Encoding]::UTF8
try{
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$as=@([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -like 'IAsyncOperation?1' })[0]
function WaitFor($op,$type){ $t=$as.MakeGenericMethod($type).Invoke($null,@($op)); if(-not $t.Wait(45000)){ throw 'Bluetooth took too long' }; return ,$t.Result }
[void][Windows.Devices.Enumeration.DeviceInformation,Windows.Devices.Enumeration,ContentType=WindowsRuntime]
[void][Windows.Devices.Bluetooth.BluetoothLEDevice,Windows.Devices.Bluetooth,ContentType=WindowsRuntime]
`;
PS.ble = BLE + String.raw`
$list=@(); foreach($paired in $true,$false){ $sel=[Windows.Devices.Bluetooth.BluetoothLEDevice]::GetDeviceSelectorFromPairingState($paired)
  foreach($d in (WaitFor ([Windows.Devices.Enumeration.DeviceInformation]::FindAllAsync($sel)) ([Windows.Devices.Enumeration.DeviceInformationCollection]))){ $list+=[pscustomobject]@{ name=[string]$d.Name; id=[string]$d.Id } } }
ConvertTo-Json -Compress -Depth 3 -InputObject @{ list=@($list) }
}catch{ ConvertTo-Json -Compress -InputObject @{ error=[string]$_.Exception.Message } }
`;
PS.bleInfo = BLE + String.raw`
[void][Windows.Devices.Bluetooth.GenericAttributeProfile.GattDeviceServicesResult,Windows.Devices.Bluetooth,ContentType=WindowsRuntime]
[void][Windows.Storage.Streams.DataReader,Windows.Storage.Streams,ContentType=WindowsRuntime]
$dev=WaitFor ([Windows.Devices.Bluetooth.BluetoothLEDevice]::FromIdAsync('__ID__')) ([Windows.Devices.Bluetooth.BluetoothLEDevice])
$o=@{ services=@() }
$all=WaitFor ($dev.GetGattServicesAsync()) ([Windows.Devices.Bluetooth.GenericAttributeProfile.GattDeviceServicesResult])
if([string]$all.Status -ne 'Success'){ throw 'The device did not accept the connection' }
foreach($s in $all.Services){ $o.services+=[string]$s.Uuid
  if([string]$s.Uuid -like '0000180a-*'){ $cs=WaitFor ($s.GetCharacteristicsAsync()) ([Windows.Devices.Bluetooth.GenericAttributeProfile.GattCharacteristicsResult])
    foreach($c in $cs.Characteristics){ $k=([string]$c.Uuid).Substring(4,4); if('2a24','2a26','2a27','2a28','2a29' -contains $k){ $v=WaitFor ($c.ReadValueAsync()) ([Windows.Devices.Bluetooth.GenericAttributeProfile.GattReadResult])
      if($v.Value){ $rd=[Windows.Storage.Streams.DataReader]::FromBuffer($v.Value); $o[$k]=$rd.ReadString($rd.UnconsumedBufferLength) } } } } }
$dev.Dispose(); ConvertTo-Json -Compress -Depth 3 -InputObject $o
}catch{ ConvertTo-Json -Compress -InputObject @{ error=[string]$_.Exception.Message } }
`;

// Pings the home network once, then lists who answered with their hardware address.
PS.wifi = String.raw`
$ErrorActionPreference='SilentlyContinue'; $ProgressPreference='SilentlyContinue'
[Console]::OutputEncoding=[Text.Encoding]::UTF8
$ip=(Get-NetIPConfiguration | Where-Object { $_.IPv4DefaultGateway } | Select-Object -First 1).IPv4Address.IPAddress
if($ip -is [array]){ $ip=$ip[0] }
if(-not $ip){ '{"me":"","list":[]}'; exit }
$b=$ip.Substring(0,$ip.LastIndexOf('.')+1)
$jobs=1..254 | ForEach-Object { (New-Object Net.NetworkInformation.Ping).SendPingAsync($b+$_,900) }
try{ [void][Threading.Tasks.Task]::WaitAll([Threading.Tasks.Task[]]$jobs,6000) }catch{}
$l=@(Get-NetNeighbor -AddressFamily IPv4 | Where-Object { $_.IPAddress.StartsWith($b) -and $_.LinkLayerAddress -and $_.State -ne 'Unreachable' } | ForEach-Object { [pscustomobject]@{ ip=$_.IPAddress; mac=($_.LinkLayerAddress -replace '[-:]','') } })
ConvertTo-Json -Compress -Depth 3 -InputObject @{ me=$ip; list=$l }
`;
if (typeof module !== "undefined") module.exports = PS;
